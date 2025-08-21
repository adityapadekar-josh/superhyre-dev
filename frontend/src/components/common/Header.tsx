"use client";

import Link from "next/link";
import {
  ActivitySquare,
  Building2,
  ChevronDownIcon,
  CircleUser,
  FileBarChart,
  FileText,
  LayoutDashboard,
  ListPlus,
  LucideIcon,
  Menu,
  PlayCircle,
  Settings,
  UserRoundPlus,
  Users,
} from "lucide-react";
import { useRecoilValue } from "recoil";
import { ExitIcon } from "@radix-ui/react-icons";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

import { CreditsBadge } from "@/components/common/CreditsBadge";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { UserAtom } from "@/atoms/auth.atoms";
import { UserRoleEnum } from "@/lib/enums";
import { ReactNode, useState } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface SidebarItemProps {
  href: string;
  icon: LucideIcon;
  children: ReactNode;
  disabled?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  href,
  icon: Icon,
  children,
  disabled = false,
}) => (
  <Link
    href={href}
    className={`flex items-center gap-4 rounded-xl px-3 py-2 transition-all mx-[-0.65rem] ${
      disabled
        ? "cursor-pointer text-muted-foreground hover:text-muted-foreground"
        : "text-black hover:bg-muted"
    }`}
  >
    <Icon className="h-4 w-4" />
    <span>{children}</span>
  </Link>
);

export const Header = () => {
  const user = useRecoilValue(UserAtom);

  const [open, setOpen] = useState(true);

  const isSimulationUser = user?.role === UserRoleEnum.SIMULATION_USER;

  return (
    <>
      <header className="flex h-14 items-center gap-4  bg-white px-4 lg:h-[85px] lg:px-6">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          {user?.role !== UserRoleEnum.ADMIN ? (
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium mt-6">
                {user?.role === UserRoleEnum.SIMULATION_USER && (
                  <Collapsible
                    open={open}
                    onOpenChange={setOpen}
                    className="group mx-[-0.65rem]"
                  >
                    <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-medium transition-colors hover:bg-muted group-data-[state=open]:bg-muted">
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
                      >
                        Role Based Interview
                      </SidebarItem>
                      <SidebarItem
                        href="https://cal.com/superhyre/demo"
                        icon={PlayCircle}
                        disabled
                      >
                        Resume Walkthrough
                      </SidebarItem>
                      <SidebarItem
                        href="https://cal.com/superhyre/demo"
                        icon={PlayCircle}
                        disabled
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
              <div className="mt-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Upgrade to Pro</CardTitle>
                    <CardDescription>
                      Unlock all features and get unlimited access to our
                      support team.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" className="w-full" variant="dark">
                      Upgrade
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </SheetContent>
          ) : (
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium mt-6">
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
            </SheetContent>
          )}
        </Sheet>

        <div className="flex items-center gap-4 justify-end ml-auto">
          {user?.role !== UserRoleEnum.ADMIN && <CreditsBadge />}
          {/* <div className="f-satoshi font-bold">
          Hello, {user?.name?.split(" ")[0]}
        </div> */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <CircleUser className="h-5 w-5" />
                <span className="sr-only">Toggle user menu</span>
              </Button>
              {/* <ChevronDownIcon /> */}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {/*
            <DropdownMenuItem className="cursor-pointer">
              Support
            </DropdownMenuItem>
            <DropdownMenuSeparator /> */}
              <DropdownMenuItem className="cursor-pointer">
                <LogoutButton>
                  <ExitIcon className="h-4 w-4 mr-2" />
                  Logout
                </LogoutButton>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <div className="w-full px-6 py-2 border-b">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Jobs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Job overview</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Add stage</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </>
  );
};
