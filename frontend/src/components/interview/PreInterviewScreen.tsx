"use client";
import {
  FC,
  Dispatch,
  SetStateAction,
  useState,
  useEffect,
  useCallback,
} from "react";
import Image from "next/image";
import { Info, RefreshCcwIcon } from "lucide-react";
import Webcam from "react-webcam";
import { useRecoilValue } from "recoil";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

import * as InterviewServices from "@/services/interview.services";
import AiAvatar from "@/assets/images/ai-avatar.png";
import { Interview } from "@/types/interview.types";
import { envConfig } from "@/config/env.config";
import { UserAtom } from "@/atoms/auth.atoms";
import { AxiosError } from "axios";
import { InterviewStatusEnum } from "@/lib/enums";

interface Props {
  interview: Interview;
  setInterview: Dispatch<SetStateAction<Interview | undefined>>;
  setIsInterviewStarted: Dispatch<SetStateAction<boolean>>;
  setError: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
}

interface MediaDevice {
  deviceId: string;
  kind: string;
  label: string;
}

export const PreInterviewScreen: FC<Props> = ({
  interview,
  setIsInterviewStarted,
  setError,
  setErrorMessage,
  setInterview,
}) => {
  const user = useRecoilValue(UserAtom);

  const [name, setName] = useState(user?.name || "");
  const [devices, setDevices] = useState<MediaDevice[]>([]);
  const [selectedCamera, setSelectedCamera] = useState<string>("");
  const [selectedMicrophone, setSelectedMicrophone] = useState<string>("");
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>("");

  const [cameraError, setCameraError] = useState<string | null>(null);
  const [microphoneError, setMicrophoneError] = useState<string | null>(null);
  const [permissionsError, setPermissionsError] = useState<string | null>(null);

  const handleStartInterview = async () => {
    if (name.trim() === "") {
      toast.error("Please provide name");
      return;
    }

    if (cameraError || microphoneError || permissionsError) {
      toast.error("No access to the microphone and camera");
      return;
    }

    try {
      await InterviewServices.initiateInterview(interview._id as string, name);

      setInterview((interview) =>
        interview
          ? {
              ...interview,
              status: InterviewStatusEnum.INITIATED,
              candidateName: name,
            }
          : interview,
      );
      setIsInterviewStarted(true);
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Unable to start interview..");
      }
      setError(true);
    }
  };

  const fetchDevices = useCallback(async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const validDevices = devices.filter((device) => device.deviceId !== "");
      setDevices(validDevices);

      // Select default devices
      const defaultCamera = validDevices.find(
        (device) => device.kind === "videoinput",
      );
      const defaultMicrophone = validDevices.find(
        (device) => device.kind === "audioinput",
      );
      const defaultSpeaker = validDevices.find(
        (device) => device.kind === "audiooutput",
      );

      if (defaultCamera) setSelectedCamera(defaultCamera.deviceId);
      if (defaultMicrophone) setSelectedMicrophone(defaultMicrophone.deviceId);
      if (defaultSpeaker) setSelectedSpeaker(defaultSpeaker.deviceId);

      setCameraError(null);
      setMicrophoneError(null);
      setPermissionsError(null);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setPermissionsError(
        "Failed to fetch media devices. Please check your browser permissions.",
      );
    }
  }, []);

  const requestVideoPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true });
      setCameraError(null);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setCameraError(
        "Check if your webcam is connected and permissions are granted.",
      );
    }
  };

  const requestAudioPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicrophoneError(null);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setMicrophoneError(
        "Check if your Audio Device is connected and permissions are granted.",
      );
    }
  };

  const handleCameraChange = (value: string) => setSelectedCamera(value);
  const handleMicrophoneChange = (value: string) =>
    setSelectedMicrophone(value);
  const handleSpeakerChange = (value: string) => setSelectedSpeaker(value);

  const cameras = devices.filter((device) => device.kind === "videoinput");
  const microphones = devices.filter((device) => device.kind === "audioinput");
  const speakers = devices.filter((device) => device.kind === "audiooutput");

  useEffect(() => {
    fetchDevices();
    requestVideoPermission();
    requestAudioPermission();
  }, [fetchDevices]);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-6 p-4 w-[1200px] m-auto">
        <div className="w-full md:w-2/3">
          <Card>
            <CardContent className="p-4">
              <h2 className="font-semibold mb-3 text-md md:text-xl">
                Product Manager
              </h2>
              <div className="aspect-video bg-gray-200 rounded-lg mb-4">
                {selectedCamera && (
                  <Webcam
                    audio={false}
                    videoConstraints={{ deviceId: { exact: selectedCamera } }}
                    className="w-full h-full object-cover"
                    onError={(err) => toast.error("Webcam error: " + err)}
                  />
                )}
              </div>
              <div className="flex items-center gap-2">
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className={`w-1/3 ${
                    name.trim() === "" ? "border-red-500" : "border-green-500"
                  } focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0`}
                  required
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full md:w-1/3 space-y-4">
          {permissionsError && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{permissionsError}</AlertDescription>
            </Alert>
          )}

          <div className="notice p-4 px-4 bg-blue-100 text-blue-600 gap-2 items-center rounded-lg inline-flex m-auto">
            <Info className="w-4 h-4 text-blue-600" />
            We do not record or store your voice & video
          </div>

          <Card>
            <CardContent className="p-4">
              <h2 className="text-lg font-semibold mb-2">Ready to join?</h2>
              <p className="text-sm text-gray-500 mb-4 flex gap-3 items-center">
                <Image
                  src={AiAvatar}
                  alt="AI Avatar"
                  className="w-[45px] h-[45px]"
                />
                <div>
                  <span className="font-semibold">{envConfig.aiName}</span> is
                  in the call
                </div>
              </p>
              <Button className="w-full" onClick={handleStartInterview}>
                Start Interview
              </Button>
            </CardContent>
          </Card>

          <Button
            className="w-full mt-4"
            variant={"outline"}
            onClick={fetchDevices}
            size={"default"}
          >
            <RefreshCcwIcon className="w-4 h-4" />
            Refresh Devices
          </Button>

          <div>
            <Label className="font-semibold">Camera</Label>
            <Select onValueChange={handleCameraChange} value={selectedCamera}>
              <SelectTrigger className="mt-0">
                <SelectValue placeholder="Select Camera" />
              </SelectTrigger>
              <SelectContent>
                {cameras.map((camera) => (
                  <SelectItem key={camera.deviceId} value={camera.deviceId}>
                    {camera.label ||
                      `Camera (${camera.deviceId.substring(0, 5)})`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {cameraError && (
              <p className="text-red-500 text-sm">{cameraError}</p>
            )}
          </div>

          <div>
            <Label className="font-semibold">Microphone</Label>
            <Select
              onValueChange={handleMicrophoneChange}
              value={selectedMicrophone}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Microphone" />
              </SelectTrigger>
              <SelectContent>
                {microphones.map((mic) => (
                  <SelectItem key={mic.deviceId} value={mic.deviceId}>
                    {mic.label ||
                      `Microphone (${mic.deviceId.substring(0, 5)})`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {microphoneError && (
              <p className="text-red-500 text-sm mt-1">{microphoneError}</p>
            )}
          </div>

          <div>
            <Label className="font-semibold">Speaker</Label>
            <Select onValueChange={handleSpeakerChange} value={selectedSpeaker}>
              <SelectTrigger>
                <SelectValue placeholder="Select Speaker" />
              </SelectTrigger>
              <SelectContent>
                {speakers.map((speaker) => (
                  <SelectItem key={speaker.deviceId} value={speaker.deviceId}>
                    {speaker.label ||
                      `Speaker (${speaker.deviceId.substring(0, 5)})`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
};
