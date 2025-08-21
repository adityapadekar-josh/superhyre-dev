"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";

export type Candidate = {
  id: string;
  name: string;
  email: string;
  pipelineStage: {
    stage: number;
    status: "completed" | "current" | "pending";
  }[];
  applicationDate: string;
};

const getStageColor = (status: "completed" | "current" | "pending") => {
  switch (status) {
    case "completed":
      return "bg-[#00CF75] text-white hover:bg-[#00CF75]"; // Green
    case "current":
      return "bg-sh text-white hover:bg-sh"; // Purple
    case "pending":
      return "bg-[#D7D8DD] text-white hover:bg-[#D7D8DD]"; // Gray
  }
};

export const columns: ColumnDef<Candidate>[] = [
  {
    accessorKey: "name",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">Name</div>
    ),
    cell: ({ row }) => {
      return (
        <div className="px-2 text-base font-regular">
          {row.getValue("name")}
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Email
      </div>
    ),
    cell: ({ row }) => (
      <div className="px-2 text-base">{row.getValue("email")}</div>
    ),
  },
  {
    accessorKey: "pipelineStage",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Pipeline Stage
      </div>
    ),
    cell: ({ row }) => {
      const stages = [1, 2, 3, 4];
      const pipelineStages = row.getValue(
        "pipelineStage"
      ) as Candidate["pipelineStage"];

      return (
        <div className="flex gap-2">
          {stages.map((stageNum) => {
            const stageInfo = pipelineStages.find((s) => s.stage === stageNum);
            const status = stageInfo ? stageInfo.status : "pending";

            return (
              <Button
                key={stageNum}
                variant="ghost"
                className={`h-8 w-8 p-0 rounded-md font-medium ${getStageColor(
                  status
                )}`}
              >
                {stageNum}
              </Button>
            );
          })}
        </div>
      );
    },
  },
  {
    accessorKey: "applicationDate",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Application Date
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-base !px-2">{row.getValue("applicationDate")}</div>
    ),
  },
  {
    id: "actions",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Action
      </div>
    ),
    cell: () => {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="text-base">Edit</DropdownMenuItem>
            <DropdownMenuItem className="text-base">Delete</DropdownMenuItem>
            <DropdownMenuItem className="text-base">
              View Details
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
