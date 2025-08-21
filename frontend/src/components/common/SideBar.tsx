"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDownIcon,
  FileBarChart,
  LayoutDashboard,
  ListPlus,
  PlayCircle,
  Settings,
  Users,
  LucideIcon,
  Building2,
  UserRoundPlus,
  ActivitySquare,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import SHDashLogo from "@/assets/images/sh-dash-logo.svg";
import { useRecoilValue } from "recoil";
import { UserAtom } from "@/atoms/auth.atoms";
import { UserRoleEnum } from "@/lib/enums";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TooltipWrapperProps {
  children: ReactNode;
  content?: string;
  disabled?: boolean;
  showTooltip?: boolean;
}

const TooltipWrapper: React.FC<TooltipWrapperProps> = ({
  children,
  showTooltip = true,
}) => {
  if (!showTooltip) {
    return <>{children}</>;
  }

  return (
    <Link href="https://cal.com/superhyre/demo" className="relative">
      {children}
    </Link>
  );
};

interface SidebarItemProps {
  href: string;
  icon: LucideIcon;
  children: ReactNode;
  disabled?: boolean;
  tooltip?: string;
  showTooltip?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  href,
  icon: Icon,
  children,
  disabled = false,
}) => (
  <TooltipWrapper>
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all  ${
        disabled
          ? "cursor-pointer text-muted-foreground hover:text-muted-foreground"
          : "text-black hover:bg-muted"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{children}</span>
    </Link>
  </TooltipWrapper>
);

export const SideBar = () => {
  const user = useRecoilValue(UserAtom);

  const [open, setOpen] = useState(true);

  const isSimulationUser = user?.role === UserRoleEnum.SIMULATION_USER;

  return (
    <div className="hidden min-h-screen max-h-screen sticky left-0 top-0 border-r md:block ">
      <ScrollArea className="h-screen">
        <div className="flex bg-white h-full max-h-screen flex-col gap-2">
          <div className="flex items-center  px-4 lg:min-h-[85px] lg:px-6">
            <Link href="#" className="flex items-center gap-2 font-semibold">
              <Image src={SHDashLogo} alt="logo" className="w-[150px]" />
            </Link>
          </div>
          {user?.role !== UserRoleEnum.ADMIN ? (
            <>
              <div className="flex-1 !font-inter ">
                <nav className="grid items-start px-2 !text-base font-medium lg:px-4">
                  {user?.role === UserRoleEnum.SIMULATION_USER && (
                    <Collapsible
                      open={open}
                      onOpenChange={setOpen}
                      className="group"
                    >
                      <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md px-3 py-2 font-medium transition-colors hover:bg-muted group-data-[state=open]:bg-muted">
                        <div className="flex items-center gap-3">
                          <PlayCircle className="h-4 w-4" />
                          <span>Simulation</span>
                        </div>
                        <ChevronDownIcon className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="pl-8 pt-2 text-base">
                        <SidebarItem
                          href="/simulation/role-based-interview"
                          icon={PlayCircle}
                          tooltip="Start a role-based interview"
                          showTooltip={false}
                        >
                          Role Based Interview
                        </SidebarItem>
                        <SidebarItem
                          href="https://cal.com/superhyre/demo"
                          icon={PlayCircle}
                          disabled
                          tooltip="Resume walkthrough (coming soon)"
                        >
                          Resume Walkthrough
                        </SidebarItem>
                        <SidebarItem
                          href="https://cal.com/superhyre/demo"
                          icon={PlayCircle}
                          disabled
                          tooltip="Coding assignment (coming soon)"
                        >
                          Coding Assignment
                        </SidebarItem>
                      </CollapsibleContent>
                    </Collapsible>
                  )}

                  <SidebarItem
                    href={
                      !isSimulationUser
                        ? "/dashboard"
                        : "https://cal.com/superhyre/demo"
                    }
                    icon={LayoutDashboard}
                    disabled={isSimulationUser}
                  >
                    Dashboard
                  </SidebarItem>

                  <SidebarItem
                    href={
                      !isSimulationUser
                        ? "/sequences"
                        : "https://cal.com/superhyre/demo"
                    }
                    icon={ListPlus}
                    disabled={isSimulationUser}
                  >
                    Interviews
                  </SidebarItem>

                  <SidebarItem
                    href={
                      !isSimulationUser
                        ? "/job-applications"
                        : "https://cal.com/superhyre/demo"
                    }
                    icon={Users}
                    disabled={isSimulationUser}
                  >
                    Job Applications
                  </SidebarItem>

                  <SidebarItem href="/reports" icon={FileBarChart}>
                    Reports
                  </SidebarItem>

                  <SidebarItem
                    href={
                      !isSimulationUser
                        ? "/organization"
                        : "https://cal.com/superhyre/demo"
                    }
                    icon={Building2}
                    disabled={isSimulationUser}
                  >
                    Organization
                  </SidebarItem>

                  <SidebarItem
                    href="https://cal.com/superhyre/demo"
                    icon={Settings}
                    disabled
                  >
                    Settings
                  </SidebarItem>
                </nav>
              </div>
              <div className="mt-auto p-4">
                <Card className="bg-purple-grad">
                  <CardHeader className="!font-satoshi">
                    <CardTitle className="font-[500] text-[30px] leading-[35px] mb-[50px]">
                      Make informed decisions & hire 8x faster.
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                    <Link href="https://cal.com/superhyre/demo" target="_blank">
                      <Button
                        size="default"
                        className="bg-white text-black text-left w-auto inline-block font-medium"
                      >
                        Get Early Access
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <div className="flex-1 !font-inter ">
              <nav className="grid items-start px-2 !text-base font-medium lg:px-4">
                <SidebarItem href="/admin/dashboard" icon={LayoutDashboard}>
                  Dashboard
                </SidebarItem>
                <SidebarItem href="/admin/users" icon={Users}>
                  Users
                </SidebarItem>
                <SidebarItem href="/admin/register-user" icon={UserRoundPlus}>
                  Register User
                </SidebarItem>
                <SidebarItem href="/admin/activity-logs" icon={ActivitySquare}>
                  Activity Logs
                </SidebarItem>
                <SidebarItem href="/admin/event-logs" icon={FileText}>
                  Event Logs
                </SidebarItem>
              </nav>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
