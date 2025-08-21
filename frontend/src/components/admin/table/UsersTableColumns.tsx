"use client";
import { ColumnDef } from "@tanstack/react-table";
import { UsersListItem } from "@/types/admin.types";
import { TokenUsage } from "@/types/chat-model.types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Building2, AlertCircle } from "lucide-react";

const formatTokenUsage = (usage: TokenUsage | undefined) => {
  if (!usage) return "N/A";
  return `${usage.totalTokens} (P: ${usage.promptTokens}, C: ${usage.completionTokens})`;
};

const TokenUsageCell = ({
  tokenUsage,
}: {
  tokenUsage: UsersListItem["tokenUsage"];
}) => {
  if (!tokenUsage) return <div>No data available</div>;

  return (
    <div className="space-y-1">
      <div className="text-xs">
        <span className="font-semibold">Question Generation:</span>{" "}
        {formatTokenUsage(tokenUsage.questionGeneration)}
      </div>
      <div className="text-xs">
        <span className="font-semibold">Interview:</span>{" "}
        {formatTokenUsage(tokenUsage.interview)}
      </div>
      <div className="text-xs">
        <span className="font-semibold">Report:</span>{" "}
        {formatTokenUsage(tokenUsage.report)}
      </div>
    </div>
  );
};

export const usersTableColumns: ColumnDef<UsersListItem>[] = [
  {
    id: "user",
    header: "User",
    cell: ({ row }) => (
      <div className="flex items-center space-x-3">
        <Avatar className="h-9 w-9">
          <AvatarFallback>{row.original.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <div className="font-medium">{row.original.name}</div>
          <div className="text-sm text-gray-500">{row.original.email}</div>
        </div>
      </div>
    ),
  },
  {
    id: "organization",
    header: "Organization",
    cell: ({ row }) => {
      const org = row.original.organization;

      if (!org) {
        return (
          <div className="flex items-center text-gray-400 text-sm">
            <AlertCircle className="h-4 w-4 mr-2" />
            <span>No organization data</span>
          </div>
        );
      }

      return (
        <div className="flex items-center space-x-3">
          <Building2 className="h-5 w-5 text-gray-500" />
          <div className="text-sm text-gray-900">{org.name}</div>
        </div>
      );
    },
  },
  {
    id: "tokenUsage",
    header: "Token Usage",
    cell: ({ row }) => <TokenUsageCell tokenUsage={row.original.tokenUsage} />,
  },
];
