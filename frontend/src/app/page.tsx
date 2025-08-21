import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";

import SHLogo from "@/assets/images/sh-logo.svg";
import { Footer } from "@/components/common/Footer";
import LiveInterview from "@/assets/images/home/live-interview.png";
import Reports from "@/assets/images/home/reports.png";
import Roles from "@/assets/images/home/roles.png";
import Signals from "@/assets/images/home/signals.png";

export default function HomePage() {
  return (
    <main className=" min-h-[95vh]  max-w-[1920px] m-auto overflow-hidden w-screen relative bg-[#fff] text-[#0A0E24]">
      <div className="nav flex justify-between items-center px-[7vw] relative z-2">
        <div className="logo pt-[20px]  pb-[20px]  ">
          <Image src={SHLogo} alt="logo" className="w-[180px] md:w-auto" />
        </div>

        <Link href="/auth/login" className="">
          <Button variant={"dark"}>Login</Button>
        </Link>
      </div>

      <div className="boxed flex flex-col  text-[#0A0E24] !mt-[75px]">
        <h1 className="f-satoshi text-[35px] leading-[110%] md:text-[58px] md:leading-[64px] font-medium text-center m-auto">
          Accelerate interviewing, <br /> decision making & hiring with
          SuperHyre
        </h1>
        <p className="max-w-[1078px] m-auto mt-[25px] text-[18px] leading-[25px] text-center text-[#737A9F]">
          You don’t need multiple recruiters or endless months to hire the right
          talent. Build AI-powered pipelines to screen candidates, conduct live
          interviews, and receive insights and recommendations for more informed
          decisions.
        </p>

        <div className="btns boxed flex flex-wrap justify-center gap-[15px] !mt-[27px]">
          <Link href="/auth/login">
            <Button variant={"sh2"}>Try Interview Simulation</Button>
          </Link>
          <Link href="https://cal.com/superhyre/demo" target="_blank">
            <Button variant={"dark"}>Book A Demo</Button>
          </Link>
        </div>
      </div>

      <div className="video-section relative ">
        <div className="boxed">
          <div className="pb-[25px] pt-[40px] max-w-[1090px] m-auto relative z-[2]">
            <div className="w-full rounded-lg">
              <div className="relative pb-[56.25%] height-0">
                <iframe
                  src="https://www.loom.com/embed/3a53ca937a424eb6a5a2cfa1ee3bad2a?sid=3eb49e70-3d5b-4538-89d2-2047324c16ba"
                  frameBorder="0"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="boxed  bg-[#0a0e24] space-y-[3rem] md:space-y-[8rem] py-[60px] md:py-[150px]">
        <div className="flex flex-wrap gap-[24px]">
          <div className="w-full md:w-[calc(58.5%-12px)] p-[25px] bg-[#F7F9FB] rounded-[10px]">
            <Image
              src={LiveInterview}
              alt="roleBased"
              className="w-full"
              quality={100}
            />
            <div className="details mt-[25px]">
              <div className="text-[26px] md:text-[30px] font-satoshi tracking-[-1px] leading-[31px] md:leading-[35px] font-medium text-[#0A0E24] mb-[10px]">
                Live Interviews
              </div>
              <div className="text-[18px] leading-[25px] font-inter text-[#282D45]">
                {`SuperHyre's AI conducts real-time video interviews that are
                conversational and interactive. These interviews cover various
                formats, including technical screens, phone screens, and coding
                assessments.`}
              </div>
            </div>
          </div>
          <div className="w-full md:w-[calc(41.5%-12px)] p-[25px] bg-[#F7F9FB] rounded-[10px]">
            <Image
              src={Roles}
              alt="roleBased"
              className="w-full"
              quality={100}
            />
            <div className="details mt-[25px]">
              <div className="text-[26px] md:text-[30px] font-satoshi tracking-[-1px] leading-[31px] md:leading-[35px] font-medium text-[#0A0E24] mb-[10px]">
                Any Role
              </div>
              <div className="text-[18px] leading-[25px] font-inter text-[#282D45]">
                {`SuperHyre's AI conducts real-time video interviews that are conversational and interactive. These interviews cover various formats, including technical screens.`}
              </div>
            </div>
          </div>
          <div className="w-full md:w-[calc(41.5%-12px)] p-[25px] bg-[#F7F9FB] rounded-[10px]">
            <Image
              src={Signals}
              alt="roleBased"
              className="w-full"
              quality={100}
            />
            <div className="details mt-[25px]">
              <div className="text-[26px] md:text-[30px] font-satoshi tracking-[-1px] leading-[31px] md:leading-[35px] font-medium text-[#0A0E24] mb-[10px]">
                Cheating Signals
              </div>
              <div className="text-[18px] leading-[25px] font-inter text-[#282D45]">
                {`SuperHyre's AI conducts real-time video interviews that are conversational and interactive. These interviews cover various formats, including technical screens.`}
              </div>
            </div>
          </div>
          <div className="w-full md:w-[calc(58.5%-12px)] p-[25px] bg-[#F7F9FB] rounded-[10px]">
            <Image
              src={Reports}
              alt="roleBased"
              className="w-full"
              quality={100}
            />
            <div className="details mt-[25px]">
              <div className="text-[26px] md:text-[30px] font-satoshi tracking-[-1px] leading-[31px] md:leading-[35px] font-medium text-[#0A0E24] mb-[10px]">
                Instant & Detailed Reports
              </div>
              <div className="text-[18px] leading-[25px] font-inter text-[#282D45]">
                {`SuperHyre's AI conducts real-time video interviews that are conversational and interactive. These interviews cover various formats, including technical screens, phone screens, and coding assessments.`}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="boxed flex flex-col py-[60px] md:py-[150px]">
        <h1 className="f-satoshi text-[35px] leading-[110%] md:text-[58px] md:leading-[64px] font-medium text-center max-w-[600px] m-auto text-[#0A0E24]">
          Try Resume Screening & Interview Simulation
        </h1>

        <div className="flex flex-col md:flex-row flex-wrap gap-y-[25px] justify-between mt-[75px]">
          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16.6px)] p-[25px] bg-[#F7F9FB] border border-[#AEBBFF] rounded-[10px]">
            <div className="details">
              <div className="text-[26px] md:text-[30px] font-satoshi tracking-[-1px] leading-[31px] md:leading-[35px] font-medium text-[#0A0E24] mb-[10px]">
                Role Based Interview
              </div>
              <div className="text-[18px] leading-[25px] font-inter text-[#282D45] mb-[25px]">
                {`SuperHyre's AI conducts real-time video interviews that are conversational and interactive. These interviews cover various.`}
              </div>
              <Link href="/auth/login">
                <Button variant={"sh2"}>Try Now</Button>
              </Link>
            </div>
          </div>

          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16.6px)] p-[25px] bg-[#F7F9FB] border border-[#AEBBFF] rounded-[10px]">
            <div className="details">
              <div className="text-[26px] md:text-[30px] font-satoshi tracking-[-1px] leading-[31px] md:leading-[35px] font-medium text-[#0A0E24] mb-[10px]">
                Resume Walkthrough
              </div>
              <div className="text-[18px] leading-[25px] font-inter text-[#282D45] mb-[25px]">
                {`SuperHyre's AI conducts real-time video interviews that are conversational and interactive. These interviews cover various.`}
              </div>
              <Link href="https://cal.com/superhyre/demo" target="_blank">
                <Button variant={"dark"}>Coming Soon</Button>
              </Link>
            </div>
          </div>

          <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16.6px)] p-[25px] bg-[#F7F9FB] border border-[#AEBBFF] rounded-[10px]">
            <div className="details ">
              <div className="text-[26px] md:text-[30px] font-satoshi tracking-[-1px] leading-[31px] md:leading-[35px] font-medium text-[#0A0E24] mb-[10px]">
                Coding Assessment
              </div>
              <div className="text-[18px] leading-[25px] font-inter text-[#282D45] mb-[25px]">
                {`SuperHyre's AI conducts real-time video interviews that are conversational and interactive. These interviews cover various.`}
              </div>
              <Link href="https://cal.com/superhyre/demo" target="_blank">
                <Button variant={"dark"}>Coming Soon</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
