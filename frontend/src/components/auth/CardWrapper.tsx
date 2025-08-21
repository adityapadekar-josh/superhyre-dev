"use client";

import Image from "next/image";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { Social } from "@/components/auth/Social";
import { LinkButton } from "@/components/common/LinkButton";
import { cn } from "@/utils/tailwind.utils";
import SHDashLogo from "@/assets/images/sh-dash-logo.svg";

interface CardWrapperProps {
  children: React.ReactNode;
  backButtonLabel: string;
  backButtonHref: string;
  showSocial?: boolean;
  className?: string;
}

export const CardWrapper = ({
  children,
  backButtonLabel,
  backButtonHref,
  showSocial,
  className,
}: CardWrapperProps) => {
  return (
    <Card className={cn("w-[400px]", className)}>
      <CardHeader>
        <div className="w-full flex flex-col gap-y-4 items-center justify-center">
          <div className="logo flex justify-center items-center ">
            <Image
              src={SHDashLogo}
              alt="Acme Inc"
              className="w-[150px] h-auto"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
      {showSocial && (
        <CardContent>
          <Separator className="mb-6" />
          <Social />
        </CardContent>
      )}
      <CardFooter className="justify-center items-center ">
        <LinkButton
          type="link"
          label={backButtonLabel}
          href={backButtonHref}
          className="text-xs"
        />
      </CardFooter>
    </Card>
  );
};
