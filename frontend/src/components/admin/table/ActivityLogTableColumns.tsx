"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ActivityLog } from "@/types/admin.types";
import { User } from "@/types/auth.types";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getStatusColor } from "@/utils/tailwind.utils";

export const activityLogTableColumns: ColumnDef<ActivityLog>[] = [
  {
    id: "user",
    header: "User",
    accessorKey: "user",
    cell: ({ row }) => {
      const user = row.original.user as User;
      return (
        <div className="flex items-center space-x-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{user.name}</div>
            <div className="text-sm text-gray-500">{user._id}</div>
          </div>
        </div>
      );
    },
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
