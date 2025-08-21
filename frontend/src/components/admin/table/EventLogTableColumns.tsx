"use client";
import { ColumnDef } from "@tanstack/react-table";
import { EventLog } from "@/types/admin.types";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getLocationColor, getStatusColor } from "@/utils/tailwind.utils";

export const eventLogTableColumns: ColumnDef<EventLog>[] = [
  {
    id: "location",
    header: "Location",
    accessorKey: "location",
    cell: ({ row }) => (
      <Badge
        className={`font-semibold ${getLocationColor(row.original.location)}`}
      >
        {row.original.location}
      </Badge>
    ),
  },
  {
    id: "logStatement",
    header: "Log",
    accessorKey: "logStatement",
    cell: ({ row }) => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <div className="max-w-md truncate">{row.original.logStatement}</div>
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-lg whitespace-normal">
              {row.original.logStatement}
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  },
  {
    id: "status",
    header: "Status",
    accessorKey: "status",
    cell: ({ row }) => (
      <Badge className={`font-semibold ${getStatusColor(row.original.status)}`}>
        {row.original.status}
      </Badge>
    ),
  },
  {
    id: "timestamp",
    header: "Timestamp",
    accessorKey: "timestamp",
    cell: ({ row }) => (
      <div className="text-sm text-gray-600">
        {new Date(row.original.timestamp).toLocaleString()}
      </div>
    ),
  },
];
