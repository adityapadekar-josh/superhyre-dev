"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Lottie from "react-lottie";
import { AxiosError } from "axios";

import { CardWrapper } from "@/components/auth/CardWrapper";
import { FormError } from "@/components/common/FormError";
import { FormSuccess } from "@/components/common/FormSuccess";
import * as AuthServices from "@/services/auth.services";
import emailVerificationAnimationData from "@/components/common/lib/email-verification.json";

const emailVerificationDefaultOptions = {
  loop: true,
  autoplay: true,
  animationData: emailVerificationAnimationData,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
};

export const VerifyEmail = () => {
  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleVerifyEmail = async () => {
    try {
      await AuthServices.verifyEmail(token as string);

      await new Promise((resolve) => {
        setTimeout(() => {
          resolve("5 seconds have passed");
        }, 5000);
      });

      setSuccess("Your email has been successfully verified");
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong");
      }
    }
  };

  useEffect(() => {
    handleVerifyEmail();
  }, []);

  return (
    <CardWrapper backButtonLabel="Back to login" backButtonHref="/auth/login">
      <div className="flex items-center w-full justify-center">
        {!success && !error && (
          <Lottie
            options={emailVerificationDefaultOptions}
            height={250}
            width={250}
          />
        )}
        <FormSuccess message={success} />
        {!success && error && <FormError message={error} />}
      </div>
    </CardWrapper>
  );
};
