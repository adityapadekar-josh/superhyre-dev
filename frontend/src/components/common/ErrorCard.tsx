"use client";
import React from "react";
import Lottie from "react-lottie";
import somethingWentWrongAnimationData from "@/components/common/lib/something-went-wrong.json";

type Props = {
  title: string;
  description: string;
};

export const ErrorCard = ({ title, description }: Props) => {
  const defaultOptions = {
    loop: false,
    autoplay: true,
    animationData: somethingWentWrongAnimationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <div className="flex items-center justify-center h-[calc(100vh_-_200px)]">
      <div className="flex flex-col items-center justify-center h-full">
        <Lottie options={defaultOptions} height={300} width={300} />
        <h1 className="text-3xl font-bold mt-5">{title}</h1>
        <h2 className="mt-3">{description}</h2>
      </div>
    </div>
  );
};
