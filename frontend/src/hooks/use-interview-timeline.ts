import { useCallback, useRef, useState } from "react";
import { InterviewTimelineEventEnum } from "@/lib/enums";
import * as InterviewServices from "@/services/interview.services";

export const useInterviewTimeline = (interviewId: string) => {
  const [switchCount, setSwitchCount] = useState(0);
  const lastEventRef = useRef<{
    event: InterviewTimelineEventEnum;
    timestamp: number;
  } | null>(null);
  const isTerminatedRef = useRef(false);

  const updateInterviewTimeline = useCallback(
    async (event: InterviewTimelineEventEnum) => {
      const now = Date.now();

      if (
        lastEventRef.current &&
        lastEventRef.current.event === event &&
        now - lastEventRef.current.timestamp < 1000
      ) {
        return;
      }

      if (
        isTerminatedRef.current &&
        event !== InterviewTimelineEventEnum.INTERVIEW_TERMINATED
      ) {
        return;
      }

      try {
        await InterviewServices.updateInterviewTimeline(
          interviewId,
          event,
          new Date(),
        );

        lastEventRef.current = { event, timestamp: now };

        if (event === InterviewTimelineEventEnum.WINDOW_TAB_SWITCH_DETECTED) {
          setSwitchCount((prevCount) => Math.min(prevCount + 1, 3));
        } else if (event === InterviewTimelineEventEnum.INTERVIEW_TERMINATED) {
          isTerminatedRef.current = true;
        }
      } catch (error) {
        console.error("Error updating interview timeline:", error);
      }
    },
    [interviewId],
  );

  const resetSwitchCount = useCallback(() => {
    setSwitchCount(0);
  }, []);

  return {
    updateInterviewTimeline,
    switchCount,
    resetSwitchCount,
  };
};
