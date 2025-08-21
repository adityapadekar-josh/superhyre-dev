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

export type CandidateScore = {
  id: string;
  name: string;
  email: string;
  score: number;
  applicationDate: string;
};

export const scoreColumns: ColumnDef<CandidateScore>[] = [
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
    accessorKey: "score",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Score
      </div>
    ),
    cell: ({ row }) => {
      const score = row.getValue("score") as number;
      return (
        <div
          className={`text-sm font-medium px-3 py-1 rounded-full inline-block
          ${
            score >= 80
              ? "bg-[#E2FFF3] text-[#00CF75]"
              : score >= 20
              ? "bg-[#FFF2E0] text-[#EC8A00]"
              : "bg-[#FFE0E0] text-[#FF2121]"
          }`}
        >
          {score}%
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
      <div className="text-base px-2">{row.getValue("applicationDate")}</div>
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
