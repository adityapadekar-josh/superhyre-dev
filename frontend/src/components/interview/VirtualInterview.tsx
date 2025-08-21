"use client";
import "regenerator-runtime/runtime";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Webcam from "react-webcam";
import { useRecoilValue } from "recoil";
import { Audio as AudioAnim } from "react-loader-spinner";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { envConfig } from "@/config/env.config";
import { Job } from "@/types/job.types";
import { Interview } from "@/types/interview.types";
import { prompts } from "@/lib/prompts";
import { UserAtom } from "@/atoms/auth.atoms";
import { ChatBox } from "@/components/interview/ChatBox";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { ProctorWarningModal } from "@/components/interview/ProctorWarningModel";
import { useProctoredInterviewTimeline } from "@/hooks/use-proctored-interview-timeline";
import * as InterviewServices from "@/services/interview.services";
import * as MediaServices from "@/services/media.services";
import * as ReportServices from "@/services/report.services";
import { base64ToUint8Array } from "@/utils/audio.utils";
import AiAvatar from "@/assets/images/ai-avatar.png";
import SpaceBar from "@/assets/images/spacebar.svg";
import { InterviewTimelineEventEnum } from "@/lib/enums";

const videoConstraints = { facingMode: "user" };

type Props = {
  interview: Interview;
  job: Job;
  setIsInterviewCompleted: Dispatch<SetStateAction<boolean>>;
  setError: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
};

export const VirtualInterview = ({
  interview,
  job,
  setIsInterviewCompleted,
  setError,
  setErrorMessage,
}: Props) => {
  const audioElementRef = useRef<HTMLAudioElement>(new Audio());

  const {
    updateInterviewTimeline,
    switchCount,
    isWarning: isProctorWarning,
    isFlagged: isProctorFlagged,
    closeWarning,
    endInterview: endInterviewTimeline,
  } = useProctoredInterviewTimeline({
    interviewId: interview._id,
    maxSwitches: 3,
    warningThreshold: 1,
  });

  const user = useRecoilValue(UserAtom);

  const [startingInterview, setStartingInterview] = useState(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState(true);
  const [isEnded, setIsEnded] = useState(false);

  const { transcript, listening, resetTranscript } = useSpeechRecognition();

  const [messages, setMessages] = useState<[string, string][]>([
    ["system", prompts.interviewer.messages[0][1]],
    ["assistant", `Hello ${interview?.candidateName}!`],
  ]);

  const callGetResponse = async () => {
    if (transcript === "") return;

    stopListening();
    const temp = messages;

    temp.push(["user", transcript]);
    resetTranscript();
    setMessages(temp);

    try {
      const { data } = await InterviewServices.virtualInterviewAI(
        temp,
        job._id,
        interview?._id as string,
      );

      handleAudioResponse(data.result);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setErrorMessage("Error occurred while generating response");
      setError(true);
    }
  };

  const handleAudioResponse = async (text: string) => {
    try {
      const { data } = await MediaServices.textToSpeech(text);
      const audioData = base64ToUint8Array(data.result);

      const audioElement = audioElementRef.current;
      audioElement.src = URL.createObjectURL(
        new Blob([audioData.buffer], { type: "audio/mpeg" }),
      );
      audioElement.addEventListener("ended", () => {
        setIsAudioPlaying(false);
      });
      audioElement.play();
      setIsAudioPlaying(true);

      if (text !== messages[1][1]) {
        setMessages((prevMessages) => [...prevMessages, ["assistant", text]]);
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("No audio");
    }
  };

  const stopAudio = () => {
    const audioElement = audioElementRef.current;
    if (isAudioPlaying) {
      audioElement.pause();
      setIsAudioPlaying(false);
    }
  };

  const endInterview = async (terminated?: boolean) => {
    setIsEnded(true);
    stopListening();
    stopAudio();

    try {
      ReportServices.generateReportForVirtualInterview(
        interview._id,
        job.questions ?? [],
        messages.slice(1),
      );

      endInterviewTimeline(terminated);

      setIsInterviewCompleted(true);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setErrorMessage("Error while generating result");
      setError(true);
    }
  };

  const startListening = () => {
    resetTranscript();
    SpeechRecognition.startListening({
      continuous: true,
      language: "en-IN",
    });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };

  useEffect(() => {
    if (isProctorFlagged) {
      endInterview(true);
    }
  }, [isProctorFlagged]);

  useEffect(() => {
    if (interview) {
      const changeInterviewStatusToStarted = async () => {
        try {
          await InterviewServices.startInterview(interview._id);

          if (interview?.timeline?.length === 0) {
            await updateInterviewTimeline(
              InterviewTimelineEventEnum.INTERVIEW_STARTED,
            );
          } else {
            await updateInterviewTimeline(
              InterviewTimelineEventEnum.INTERVIEW_RESTARTED,
            );
          }

          await new Promise((resolve) => setTimeout(resolve, 3000));
          setStartingInterview(false);

          handleAudioResponse(messages[1][1]);
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
          setErrorMessage("Error while starting interview");
          setError(true);
        }
      };
      changeInterviewStatusToStarted();
    } else {
      setErrorMessage("No interview available");
      setError(true);
    }
  }, []);

  useEffect(() => {
    if (isAudioPlaying) {
      stopListening();
    } else {
      startListening();
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        callGetResponse();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [transcript]);

  return (
    <>
      {startingInterview ? (
        <LoadingScreen />
      ) : (
        <div className="h-full w-full space-y-5">
          <div className="h-screen bg-black/90">
            <div className="flex h-[calc(100%-62px)] p-6">
              <div className="video space-y-2 w-[75%]   h-auto pr-5 relative ">
                <Webcam
                  audio={false}
                  videoConstraints={videoConstraints}
                  className="w-full h-full object-cover rounded-xl overflow-hidden  border-[4px] border-white"
                ></Webcam>

                <div className="ai w-[160px] h-[160px] space-y-2 bg-[#1f1f1f] rounded-[30px] flex flex-col items-center justify-center absolute bottom-[50px] right-[50px] p-4 ">
                  <Image src={AiAvatar} alt="AI" width={85} height={"85"} />
                  <div className="flex justify-between gap-2 text-white">
                    <div>{envConfig.aiName}</div>
                    <AudioAnim
                      height="18"
                      width="18"
                      color="#fff"
                      ariaLabel="audio-loading"
                      wrapperStyle={{}}
                      wrapperClass="wrapper-class"
                      visible={isAudioPlaying && !isEnded}
                    />
                  </div>
                </div>
              </div>

              <ChatBox
                messages={messages.slice(1)}
                listening={listening}
                isEnded={isEnded}
              />
            </div>
            <div className="details px-6 pb-3 text-white flex items-center">
              <div className="name text-xl flex gap-2 flex-1">
                {user?.name}

                {/* <AudioAnim
              height="22"
              width="22"
              color="#fff"
              // color="#641EFD"
              ariaLabel="audio-loading"
              wrapperStyle={{}}
              wrapperClass="wrapper-class"
              // visible={listening && !isEnded}
            /> */}
              </div>

              <div className="flex-1 flex justify-center">
                <div className="bg-[#414141] w-[160px] rounded-xl flex text-sm gap-2 px-4 py-3">
                  End Response
                  <Image src={SpaceBar} alt="Space" />
                </div>
              </div>

              <div className="flex flex-1 justify-end">
                <Button
                  size="sm"
                  variant={"destructive"}
                  onClick={() => endInterview()}
                  isLoading={isEnded}
                >
                  End Interview
                </Button>
              </div>
            </div>
          </div>

          <ProctorWarningModal
            isOpen={isProctorWarning}
            onClose={closeWarning}
            count={switchCount}
            maxWarnings={3}
          />
        </div>
      )}
    </>
  );
};
