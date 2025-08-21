import { useCallback, useRef, useEffect, useMemo, useState } from "react";
import { InterviewTimelineEventEnum } from "@/lib/enums";
import * as InterviewServices from "@/services/interview.services";
import { useWindowAndTabSwitchProctoring } from "@/hooks/use-proctoring";

interface UseProctoredInterviewTimelineProps {
  interviewId: string;
  maxSwitches?: number;
  warningThreshold?: number;
}

export const useProctoredInterviewTimeline = ({
  interviewId,
  maxSwitches = 3,
  warningThreshold = 1,
}: UseProctoredInterviewTimelineProps) => {
  const [canTerminateInterview, setCanTerminateInterview] = useState(false);

  const lastEventRef = useRef<{
    event: InterviewTimelineEventEnum;
    timestamp: number;
    switchCount: number;
  } | null>(null);

  const { switchCount, isWarning, isFlagged, closeWarning, resetCount } =
    useWindowAndTabSwitchProctoring({
      maxSwitches,
      warningThreshold,
    });

  const updateInterviewTimeline = useCallback(
    async (event: InterviewTimelineEventEnum) => {
      console.log(switchCount, isFlagged, event);
      const now = Date.now();
      if (
        lastEventRef.current &&
        lastEventRef.current.event === event &&
        now - lastEventRef.current.timestamp < 1000
      ) {
        return; // Still keep this check to prevent rapid consecutive calls
      }
      try {
        await InterviewServices.updateInterviewTimeline(
          interviewId,
          event,
          new Date(),
        );
        lastEventRef.current = { event, timestamp: now, switchCount };
      } catch (error) {
        console.error("Error updating interview timeline:", error);
      }
    },
    [interviewId, switchCount],
  );

  const endInterview = useCallback(
    async (terminated: boolean = false) => {
      const event = terminated
        ? InterviewTimelineEventEnum.INTERVIEW_TERMINATED
        : InterviewTimelineEventEnum.INTERVIEW_COMPLETED;

      await updateInterviewTimeline(event);
    },
    [updateInterviewTimeline],
  );

  useEffect(() => {
    if (
      switchCount > 0 &&
      (!lastEventRef.current || switchCount > lastEventRef.current.switchCount)
    ) {
      updateInterviewTimeline(
        InterviewTimelineEventEnum.WINDOW_TAB_SWITCH_DETECTED,
      );
    }
    if (isFlagged) {
      setCanTerminateInterview(true);
    }
  }, [switchCount, updateInterviewTimeline]);

  useEffect(() => {
    if (isFlagged && canTerminateInterview) {
      endInterview(true);
    }
  }, [isFlagged, canTerminateInterview, endInterview]);

  return useMemo(
    () => ({
      updateInterviewTimeline,
      switchCount,
      isWarning,
      isFlagged,
      closeWarning,
      resetCount,
      endInterview,
    }),
    [
      updateInterviewTimeline,
      switchCount,
      isWarning,
      isFlagged,
      closeWarning,
      resetCount,
      endInterview,
    ],
  );
};
