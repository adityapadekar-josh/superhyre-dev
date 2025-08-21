import { InterviewTimelineEventEnum, TimelineStatusEnum } from "@/lib/enums";
import { TimelineObject } from "@/types/general.types";
import { InterviewTimeline } from "@/types/interview.types";

const formatEventName = (eventName: string) => {
  return eventName
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const formatTimelineData = (
  timelineData: InterviewTimeline[],
): TimelineObject[] => {
  const formattedTimelineData = timelineData.map((event) => {
    const getStatus = () => {
      switch (event.event) {
        case InterviewTimelineEventEnum.INTERVIEW_STARTED:
        case InterviewTimelineEventEnum.INTERVIEW_RESTARTED:
          return TimelineStatusEnum.NEUTRAL;
        case InterviewTimelineEventEnum.INTERVIEW_TERMINATED:
          return TimelineStatusEnum.ERROR;
        case InterviewTimelineEventEnum.INTERVIEW_COMPLETED:
          return TimelineStatusEnum.OK;
        case InterviewTimelineEventEnum.WINDOW_TAB_SWITCH_DETECTED:
          return TimelineStatusEnum.WARNING;
        default:
          return TimelineStatusEnum.DEFAULT;
      }
    };

    return {
      status: getStatus(),
      event: formatEventName(event.event),
      timestamp: event.timestamp,
    };
  });

  return formattedTimelineData;
};
