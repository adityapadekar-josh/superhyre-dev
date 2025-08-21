"use client";

import { useRef, useEffect } from "react";

import { TypewriterCustom } from "@/components/common/Typewriter";
import { ThreeDots } from "react-loader-spinner";
import { envConfig } from "@/config/env.config";
import { TranscriptMessage } from "@/types/media.types";

interface MessageProps {
  sender: string;
  content: string;
  stream?: boolean;
  inReport?: boolean;
}

const Message = ({ sender, content, stream, inReport }: MessageProps) => {
  const isUser = sender === "user" || sender === "Candidate";
  const alignClass = isUser ? "text-right" : "text-left";

  return (
    <div className={`flex flex-col p-5 w-[80%] ${isUser ? "ml-auto" : ""}`}>
      {inReport ? (
        <h2 className={`text-lg font-semibold ${alignClass}`}>{sender}</h2>
      ) : (
        <h2 className={`text-lg font-semibold ${alignClass}`}>
          {isUser ? "You" : envConfig.aiName}
        </h2>
      )}

      <div
        className={`bg-${
          isUser ? "black/90" : "slate-100"
        } p-4 rounded-2xl mt-1 w-full rounded-${isUser ? "tr" : "tl"}-none ${
          isUser ? "text-white" : ""
        }`}
      >
        {!stream && <div className="text-lg">{content}</div>}
        {stream && <TypewriterCustom text={content} speed={50} />}
      </div>
    </div>
  );
};

const ChatBubble = () => {
  return (
    <div className="flex flex-col p-5 w-[80%] ml-auto">
      <h2 className="text-lg font-semibold text-right">You</h2>

      <div className="mt-1 flex justify-end">
        <ThreeDots visible={true} height="40" width="50" />
      </div>
    </div>
  );
};

interface ChatBoxProps {
  messages?: [string, string][];
  transcript?: TranscriptMessage[] | undefined;
  listening?: boolean;
  isEnded?: boolean;
  inReport?: boolean;
}

export const ChatBox = ({
  messages,
  transcript,
  listening,
  isEnded,
  inReport,
}: ChatBoxProps) => {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      className={`transcript bg-white rounded-xl relative ${
        inReport ? "w-full" : "w-[25%]"
      } border  overflow-hidden`}
    >
      <div className="absolute w-full  top-0 border-b bg-white text-center py-5 text-lg font-bold">
        Live Transcript
      </div>
      <div
        className="h-full w-full overflow-y-auto pt-[69px] scrollbar"
        ref={scrollAreaRef}
      >
        <div className="flex flex-col">
          {inReport ? (
            <>
              {transcript?.map((chat: TranscriptMessage, index) => (
                <Message
                  key={index}
                  sender={chat?.author}
                  content={chat.message}
                  inReport={true}
                />
              ))}
            </>
          ) : (
            <>
              {messages?.map((chat: [string, string], index) => (
                <Message key={index} sender={chat[0]} content={chat[1]} />
              ))}
            </>
          )}
          {listening && !isEnded && <ChatBubble />}
        </div>
      </div>
    </div>
  );
};
