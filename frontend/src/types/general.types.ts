import { TimelineStatusEnum } from "@/lib/enums";

export type QAPair = {
  question: string;
  answer: string;
};

export type TimelineObject = {
  status: TimelineStatusEnum;
  event: string;
  timestamp: Date;
};

export type PaginatedResult<T> = {
  data: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
};
