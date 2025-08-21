import type { Metadata } from "next";

import { cn } from "@/utils/tailwind.utils";

import { SideBar } from "@/components/common/SideBar";
import { Header } from "@/components/common/Header";
// import { NavbarList } from "@/components/common/NavbarList";

export const metadata: Metadata = {
  title:
    " SuperHyre : Accelerate Interviewing, Decision Making & Hiring With SuperHyre",
  description:
    "Build AI-powered pipelines to screen candidates, conduct live interviews, and receive insights and recommendations for more informed decisions.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[300px_1fr] !font-inter antialiased"
      )}
    >
      <SideBar />
      <div className="flex flex-col h-full">
        <div className="sticky top-0 bg-white z-[1]">
          <Header />
          {/* <NavbarList /> */}
        </div>
        {children}
      </div>
    </div>
  );
}
