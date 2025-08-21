"use client";
import {
  Copy,
  Plus,
  MapPin,
  CircleDollarSign,
  BriefcaseBusiness,
  Trophy,
  User,
  MailPlus,
  // CalendarPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import InterviewPipeline from "./InterviewPipeline";
import { toast } from "sonner";
import InviteCandidatesModal, {
  InviteCandidatesFormValues,
} from "./InviteCandidatesModal";
import CandidatesTable from "../candidates/CandidatesTable";

const JobOverview = () => {
  const jobDetails = [
    { key: "Salary", value: "USD 500 Per Month", icon: CircleDollarSign },
    { key: "Work Site", value: "On-site", icon: BriefcaseBusiness },
    { key: "Required Experience", value: "0-1 Years", icon: Trophy },
    { key: "Role Type", value: "Intern", icon: User },
    { key: "Work Location", value: "Hyderabad", icon: MapPin },
  ];

  const benefits = [{ name: "Health Insurance", value: "40%" }];
  const skills = ["User experience", "Wireframe", "Prototyping", "UI design"];

  const handleCopyLink = () => {
    const link = "https://wwwcom/design/nQN0idhlPt7T3o5g0W5DfN/HyperHire0W5DfN";
    navigator.clipboard
      .writeText(link)
      .then(() => {
        toast.success("Link copied to clipboard!");
      })
      .catch((err) => {
        toast.error("Failed to copy the link.");
        console.error("Failed to copy: ", err);
      });
  };

  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (data: InviteCandidatesFormValues) => {
    // Handle the submitted emails array
    console.log(data.emails);
  };

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="card bg-white rounded-lg border p-4 md:p-[30px] font-satoshi">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-3 items-start w-full mb-6">
          <div>
            <div>
              <h1 className="text-3xl leading-none mb-1 font-bold">
                UI/UX Designer
              </h1>
              <p className="text-lg font-[400] text-muted-foreground">Intern</p>
            </div>
          </div>

          <Button
            variant="dark"
            size="mid"
            onClick={() => setIsOpen(true)}
            className="w-full justify-center max-w-[110px]"
          >
            <MailPlus className="mr-2 h-4 w-4" /> Invite
          </Button>

          <InviteCandidatesModal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            onSubmit={handleSubmit}
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="bg-background border border-[#0a0e2420] rounded-[8px] overflow-hidden border-b w-full justify-start h-12  p-0 mb-6">
            <TabsTrigger
              value="overview"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="candidates"
              className="w-1/2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-6"
            >
              Candidates
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid md:grid-cols-12 gap-6">
              <div className="col-span-12 md:col-span-7">
                {/* Job Brief */}
                <div className="mb-8">
                  <h2 className="text-lg font-bold mb-3">Job Brief</h2>
                  <p className="text-muted-foreground">
                    We are seeking a UI/UX Designer to transform our software
                    into user-friendly products for our clients. As a UI/UX
                    Designer, your tasks will involve understanding user
                    requirements, creating graphic elements, and constructing
                    navigation components
                  </p>
                </div>

                {/* Link and Publish */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                  {/* <div className="flex-1 relative">
                    <input
                      type="text"
                      value="https://www.com/design/nQNOzlnPT3o5g0WSDfN/HyperHire.DWSDFN"
                      className="w-full px-4 py-2 border rounded-md pr-12 bg-[#F7F9FB]"
                      readOnly
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1 "
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div> */}

                  <div className="hidden md:flex h-[44px] p-1 rounded-[6px] bg-[#F4EFFF] w-full gap-2 max-w-full md:max-w-[calc(100%-8.05rem)]">
                    <div className="bg-white  rounded-[6px] w-full px-[10px] flex items-center whitespace-nowrap overflow-hidden text-ellipsis">
                      https://wwwcom/design/nQN0idhlPt7T3o5g0W5DfN/HyperHire
                      0W5DfN
                    </div>
                    <Button
                      variant="dark"
                      size="mid"
                      onClick={handleCopyLink}
                      className="w-[36px] h-[36px] p-0 rounded-[6px]"
                    >
                      <Copy className=" h-4 w-4" />
                    </Button>
                  </div>

                  <Button variant="dark" size="mid">
                    <Plus className="h-5 w-5" /> Publish
                  </Button>
                </div>

                {/* Job Details Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {jobDetails.map(({ key, value, icon: Icon }) => (
                    <div
                      key={key}
                      className="p-4 border rounded-lg bg-[#F7F9FB]"
                    >
                      <Icon className="size-[24px] mb-2" />
                      <p className="text-[14px] text-muted-foreground mb-2 flex items-center gap-2">
                        {key}
                      </p>
                      <p className="font-medium text-[16px]">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="mb-8">
                  <h2 className="text-lg font-bold mb-3">Benefits</h2>
                  <div className="flex gap-2">
                    {benefits.map((benefit) => (
                      <Badge
                        key={benefit.name}
                        variant="secondary"
                        className="px-3 py-1.5 bg-[#F7F9FB] hover:bg-[#F7F9FB] border-0"
                      >
                        {benefit.name}
                        <span className="ml-2 text-primary">
                          {benefit.value}
                        </span>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Skills Required */}
                <div>
                  <h2 className="text-lg font-bold mb-3">Skills Required</h2>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="px-3 py-1.5 bg-[#F7F9FB] hover:bg-[#F7F9FB] border-0 text-primary"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-12 md:col-span-5 h-full">
                <InterviewPipeline />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="candidates">
            {/* <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="max-w-md w-full mx-auto">
                <p className="text-lg text-muted-foreground mb-6 max-w-[250px] mx-auto text-center">
                  Invite candidates or schedule interviews to get started
                </p>

                <div className="flex gap-2">
                  <Button
                    variant="dark"
                    size="mid"
                    onClick={() => setIsOpen(true)}
                    className="w-full justify-center max-w-[170px]"
                  >
                    <MailPlus className="mr-2 h-4 w-4" /> Invite
                  </Button>
                  <InviteCandidatesModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    onSubmit={handleSubmit}
                  />
                  <Button
                    variant="dark"
                    size="mid"
                    className="w-full justify-center max-w-[170px]"
                  >
                    <CalendarPlus className="mr-2 h-4 w-4" /> Schedule
                  </Button>
                </div>
              </div>
            </div> */}

            <CandidatesTable />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default JobOverview;
