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
import { Badge } from "@/components/ui/badge";

export type Candidate = {
  id: string;
  title: string;
  type: "Full time" | "Fresher";
  status: "Published" | "Draft" | "Archives";
  invited: number;
  applied: number;
  completed: number;
  lastUpdated: string;
};

const getStatusColor = (status: Candidate["status"]) => {
  switch (status) {
    case "Published":
      return "bg-[#E3FFF4] text-[#00CF75] hover:bg-[#E3FFF4]";

    case "Draft":
      return "bg-[#FFF9E9] text-[#FFBB00] hover:bg-[#FFF9E9]";
    case "Archives":
      return "bg-[#EAF5FF] text-[#0084FF] hover:bg-[#EAF5FF]";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const columns: ColumnDef<Candidate>[] = [
  {
    accessorKey: "title",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Title
      </div>
    ),
    cell: ({ row }) => {
      return (
        <div>
          <div className="text-base font-medium">{row.getValue("title")}</div>
          <div className="text-sm text-muted-foreground">
            {row.original.type}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Status
      </div>
    ),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge
          className={`${getStatusColor(
            status as Candidate["status"]
          )} border-none font-[500] text-sm`}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "invited",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Invited
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-base">{row.getValue("invited")}</div>
    ),
  },
  {
    accessorKey: "applied",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Applied
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-base">{row.getValue("applied")}</div>
    ),
  },
  {
    accessorKey: "completed",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Completed
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-base">{row.getValue("completed")}</div>
    ),
  },
  {
    accessorKey: "lastUpdated",
    header: () => (
      <div className="text-base text-[#0A0E24] font-[400] opacity-60">
        Last Updated
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-base">{row.getValue("lastUpdated")}</div>
    ),
  },
  {
    id: "actions",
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
