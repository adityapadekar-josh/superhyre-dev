"use client";

import { useEffect, useState } from "react";
import { TbStarsFilled } from "react-icons/tb";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { ResultSummary } from "@/components/dashboard/reports/ResultSummary";
import { QuestionsReport } from "@/components/dashboard/reports/QuestionsReport";
import { InterviewRecoding } from "@/components/dashboard/reports/InterviewRecoding";
import { DataPointsReport } from "@/components/dashboard/reports/DataPointsReport";

import * as ReportService from "@/services/report.services";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { DetailedReport } from "@/types/report.types";
import { ReportSkeleton } from "@/components/skeletons/ReportSkeleton";
import { Timeline } from "@/components/common/Timeline";
import { formatTimelineData } from "@/utils/timeline.utils";
import { CalendarX2 } from "lucide-react";

type Props = {
  id: string;
};

export const Report = ({ id }: Props) => {
  const [report, setReport] = useState<DetailedReport>();
  const [isLoading, setIsLoading] = useState(true);

  const getReport = async () => {
    try {
      const response = await ReportService.fetchDetailedReport(id);

      setReport(response.data.result);
      setIsLoading(false);
    } catch (error) {
      let errorMessage = "Failed to fetch report";
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data.message;
      }
      toast.error(errorMessage);
    }
  };

  const overallScore = report?.overallScore ?? 0;

  const getScoreColor = () => {
    if (overallScore > 75) return "text-green-900";
    else if (overallScore > 40) return "text-yellow-500";
    else return "text-red-600";
  };

  const scoreColor = getScoreColor();

  useEffect(() => {
    getReport();
  }, []);

  return (
    <>
      {isLoading ? (
        <ReportSkeleton />
      ) : (
        <div className="p-[25px]  h-full">
          <div className="flex gap-4">
            <div className="w-[70%]">
              <Card className="w-full ">
                <div className="p-6">
                  <div className="flex justify-between">
                    <div className="left">
                      <div className="flex gap-3 items-center mb-2 text-2xl font-bold">
                        {report?.interview.candidateName ?? "Applicant"}
                      </div>

                      <div className="flex gap-2 items-center ">
                        {report?.interview.candidateEmail ??
                          "example@gmail.com"}
                      </div>
                    </div>
                  </div>
                  <Separator className="my-5" />
                  <div className="basis-[30%] flex gap-[15px] items-center justify-start !font-bold cursor-pointer font-satoshi">
                    <div className="text-[20px] leading-[25px]">
                      {report?.job.role}
                    </div>
                    <div>
                      <Badge variant={"outline"} className="gap-1">
                        <TbStarsFilled className="text-xs" />{" "}
                        {report?.job.requiredExperience}
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-3 text-sm">
                    {report?.job.jobDescription}
                  </div>
                </div>
              </Card>
            </div>

            <div className="w-[30%] h-auto">
              <Card className="w-full  h-full">
                <div className="p-6 text-center flex flex-col items-center justify-center h-full">
                  <CardTitle className="">Total AI Score</CardTitle>
                  <CardDescription
                    className={`!mt-3 text-[95px] font-bold ${scoreColor} leading-none`}
                  >
                    {overallScore}%
                  </CardDescription>
                </div>
              </Card>
            </div>
          </div>
          <div className="flex gap-4">
            <Tabs defaultValue="summary" className="mt-8 w-[70%]">
              <TabsList className="grid grid-cols-4 w-full">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="report">Detailed Report</TabsTrigger>
                <TabsTrigger value="dataPoints">Data Points</TabsTrigger>
                <TabsTrigger value="recording">
                  Interview Transcript
                </TabsTrigger>
              </TabsList>
              <TabsContent value="summary">
                <ResultSummary content={report?.overview ?? "N/A"} />
              </TabsContent>
              <TabsContent value="report">
                <QuestionsReport questions={report?.questions} />
              </TabsContent>
              <TabsContent value="dataPoints">
                <DataPointsReport dataPoints={report?.dataPoints} />
              </TabsContent>
              <TabsContent value="recording">
                <InterviewRecoding transcript={report?.interview.transcript} />
              </TabsContent>
            </Tabs>
            {
              <div className="mt-8 w-[30%] h-auto">
                {report?.interview.timeline ? (
                  <Timeline
                    items={formatTimelineData(report?.interview.timeline)}
                  />
                ) : (
                  <Card className="w-full">
                    <CardHeader className="flex flex-col items-center">
                      <CalendarX2 className="w-12 h-12 text-gray-400 mb-2" />
                      <CardTitle className="text-lg font-semibold text-center">
                        No Timeline Available
                      </CardTitle>
                    </CardHeader>
                  </Card>
                )}
              </div>
            }
          </div>
        </div>
      )}
    </>
  );
};
