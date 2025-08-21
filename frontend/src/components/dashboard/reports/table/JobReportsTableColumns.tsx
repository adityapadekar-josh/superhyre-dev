"use client";
import { ColumnDef } from "@tanstack/react-table";
import { JobReportsList } from "@/types/report.types";
import { JobReportsTableActions } from "@/components/dashboard/reports/table/JobReportsTableActions";
import { InterviewDecisionEnum } from "@/lib/enums";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { FileText, Calendar } from "lucide-react";

export const JobReportsTableColumns: ColumnDef<JobReportsList>[] = [
  {
    id: "candidate",
    header: "Candidate",
    cell: ({ row }) => {
      const { candidateName, candidateEmail } = row.original.interview;
      return (
        <div className="flex items-center space-x-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback>{candidateName?.charAt(0) ?? "C"}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{candidateName ?? "Candidate"}</div>
            <div className="text-sm text-gray-500">
              {candidateEmail ?? "Email"}
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: "score",
    header: "Score",
    cell: ({ row }) => {
      const { overallScore } = row.original;
      if (overallScore === undefined) {
        return <div className="text-gray-500">Report not generated</div>;
      }
      const getScoreColor = () => {
        if (overallScore > 75) return "bg-green-100 text-green-800";
        else if (overallScore > 40) return "bg-yellow-100 text-yellow-800";
        else return "bg-red-100 text-red-800";
      };
      return (
        <Badge className={`font-medium ${getScoreColor()}`}>
          {overallScore.toFixed(1)}%
        </Badge>
      );
    },
  },
  {
    id: "reportType",
    header: "Report Type",
    accessorKey: "type",
    cell: ({ row }) => (
      <div className="flex items-center space-x-2">
        <FileText size={16} className="text-gray-400" />
        <span>{row.original.type}</span>
      </div>
    ),
  },
  {
    id: "createdAt",
    header: "Created At",
    accessorKey: "createdAt",
    cell: ({ row }) => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <div className="flex items-center space-x-2">
              <Calendar size={16} className="text-gray-400" />
              <span>
                {new Date(row.original.createdAt).toLocaleDateString()}
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{new Date(row.original.createdAt).toLocaleString()}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const { _id: reportId, interview } = row.original;
      return (
        <JobReportsTableActions
          interviewId={interview._id}
          decision={interview.decision as InterviewDecisionEnum}
          reportId={reportId}
        />
      );
    },
  },
];
