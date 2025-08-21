"use client";

import { useQuery } from "@tanstack/react-query";
import { CoinsIcon } from "lucide-react";
import { AxiosError } from "axios";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";

import * as AuthServices from "@/services/auth.services";

export const CreditsBadge = () => {
  const { data: credits = 0, error } = useQuery({
    queryKey: ["credits"],
    queryFn: async () => {
      const { data } = await AuthServices.fetchCredits();
      return data.result;
    },
    refetchInterval: 20 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  if (error) {
    let errorMessage = "Failed to fetch credits";
    if (error instanceof AxiosError && error.response) {
      errorMessage = error.response.data.message;
    }
    toast.error(errorMessage);
  }

  return (
    <TooltipProvider>
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <div className="py-2 bg-[#EFE8FF] px-4 rounded-[50px] border border-[#0a0e2415] w-full flex-1 font-semibold text-[#0A0E24] flex items-center gap-2">
            <CoinsIcon className="h-5 w-5 text-[#000]" />
            {credits}
          </div>
        </TooltipTrigger>
        <TooltipContent>Credits Remaining</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
