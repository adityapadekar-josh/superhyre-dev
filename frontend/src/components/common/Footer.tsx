import React from "react";
import Image from "next/image";
import Link from "next/link";

import SHLogoWhite from "@/assets/images/sh-logo-white.svg";
import Twitter from "@/assets/images/twitter.svg";
import Linkedin from "@/assets/images/linkedin.svg";
import Instagram from "@/assets/images/instagram.svg";

export const Footer = () => {
  return (
    <footer className="bg-[#060B27]">
      <div className="boxed">
        <div className="logo flex justify-center items-center py-[3rem]">
          <Image src={SHLogoWhite} alt="logo" className="w-[180px] md:w-auto" />
        </div>
        <div className="flex flex-col items-center gap-6 md:flex-row justify-between py-[35px] border-t border-[#282D45]">
          <div className="copyrt text-[#8F9BB7]">
            Copyright © 2024 SuperHyre
          </div>

          <div className="socials flex  gap-[20px]">
            <Link href="https://x.com/superhyre" target="_blank">
              <Image
                src={Twitter}
                alt="twitter"
                className="w-[34px] h-[34px] "
              />
            </Link>

            <Link
              href="https://www.Linkedin.com/company/superhyreio/"
              target="_blank"
            >
              <Image
                src={Linkedin}
                alt="twitter"
                className="w-[34px] h-[34px] "
              />
            </Link>

            <Link
              href="https://www.Instagramgram.com/superhyre.io/"
              target="_blank"
            >
              <Image
                src={Instagram}
                alt="twitter"
                className="w-[34px] h-[34px] "
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
