import Link from "next/link";
import { MoreHorizontal } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRecoilValue } from "recoil";
import { UserAtom } from "@/atoms/auth.atoms";
import { InterviewDecisionEnum, UserRoleEnum } from "@/lib/enums";
import * as InterviewService from "@/services/interview.services";
import { AxiosError } from "axios";
import { toast } from "sonner";

type JobReportsTableActionsProps = {
  interviewId: string;
  decision: InterviewDecisionEnum;
  reportId: string | undefined;
};

export const JobReportsTableActions = ({
  interviewId,
  decision,
  reportId,
}: JobReportsTableActionsProps) => {
  const user = useRecoilValue(UserAtom);
  const queryClient = useQueryClient();

  const updateInterviewAcceptDecision = async (
    decision: InterviewDecisionEnum,
  ) => {
    try {
      await InterviewService.updateInterviewAcceptDecision(
        interviewId,
        decision,
      );

      await queryClient.refetchQueries({ queryKey: ["jobReportsList"] });
    } catch (error) {
      let errorMessage = `Failed to ${
        decision === InterviewDecisionEnum.SHORTLISTED ? "shortlist" : "reject"
      } interview`;
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data.message;
      }
      toast.error(errorMessage);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal color="#000" className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {reportId ? (
          <>
            <Link href={`/reports/${reportId}`}>
              <DropdownMenuItem className="cursor-pointer">
                View Results
              </DropdownMenuItem>
            </Link>
            {user?.role !== UserRoleEnum.SIMULATION_USER &&
              decision !== InterviewDecisionEnum.SHORTLISTED && (
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() =>
                    updateInterviewAcceptDecision(
                      InterviewDecisionEnum.SHORTLISTED,
                    )
                  }
                >
                  Shortlist
                </DropdownMenuItem>
              )}
            {user?.role !== UserRoleEnum.SIMULATION_USER &&
              decision !== InterviewDecisionEnum.REJECTED && (
                <DropdownMenuItem
                  className="cursor-pointer text-red-500"
                  onClick={() =>
                    updateInterviewAcceptDecision(
                      InterviewDecisionEnum.REJECTED,
                    )
                  }
                >
                  Reject
                </DropdownMenuItem>
              )}
          </>
        ) : (
          <DropdownMenuItem className="cursor-pointer">
            No actions available
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
