"use client";
import React from "react";
import Lottie from "react-lottie";
import animationData from "@/components/common/lib/success.json";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

type Props = {
  title: string;
  description?: string;
  redirectButtonText?: string;
  redirectTo?: string;
};

export const ThankYou = ({
  title,
  description,
  redirectButtonText,
  redirectTo,
}: Props) => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className="flex items-center justify-center h-[calc(100vh_-_200px)]">
      <div className="flex flex-col items-center justify-center h-full">
        <Lottie options={defaultOptions} height={300} width={300} />
        <h1 className="text-5xl font-bold mt-5">{title}</h1>
        <h2 className="mt-3">{description}</h2>
        {redirectButtonText && redirectTo && (
          <Link href={redirectTo ? redirectTo : "/"}>
            <Button variant={"sh2"} className="!mt-6" type="submit">
              <ChevronLeft />
              {redirectButtonText ? redirectButtonText : "Back to Dashboard"}
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};
