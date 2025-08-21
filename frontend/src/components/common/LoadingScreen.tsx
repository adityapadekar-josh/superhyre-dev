"use client";

import Image from "next/image";

import SHIcon from "@/assets/images/sh-icon.svg";

export const LoadingScreen = () => {
  return (
    <div className="fixed w-screen h-screen bg-white z-[111111111] flex flex-col justify-center items-center pointer-events-none">
      <div className="animate-heartbeat">
        <Image src={SHIcon} alt="logo" width={100} height={100} />
      </div>
    </div>
  );
};
