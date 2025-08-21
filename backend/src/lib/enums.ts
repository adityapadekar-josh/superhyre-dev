export enum UserRoleEnum {
  SIMULATION_USER = "SIMULATION_USER",
  USER = "USER",
  ADMIN = "ADMIN",
}

export enum AccountStatusEnum {
  PENDING = "PENDING",
  ACTIVE = "ACTIVE",
  DISABLED = "DISABLED",
}

export enum ReferralCodeStatusEnum {
  ACTIVE = "ACTIVE",
  DISABLED = "DISABLED",
}

export enum AuthTokenEnum {
  ACCESS = "ACCESS",
  REFRESH = "REFRESH",
}

export enum VerificationTokenEnum {
  EMAIL_VERIFICATION = "EMAIL_VERIFICATION",
  PASSWORD_RESET = "PASSWORD_RESET",
}

export enum JobStatusEnum {
  OPEN = "OPEN",
  CLOSED = "CLOSED",
  ARCHIVED = "ARCHIVED",
}

export enum InterviewEnum {
  SIMULATION_VIRTUAL = "SIMULATION_VIRTUAL",
  VIRTUAL = "VIRTUAL",
  TECHNICAL = "TECHNICAL",
}

export enum InterviewStatusEnum {
  CREATED = "CREATED",
  INITIATED = "INITIATED",
  STARTED = "STARTED",
  TERMINATED = "TERMINATED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum InterviewDecisionEnum {
  PENDING = "PENDING",
  SHORTLISTED = "SHORTLISTED",
  REJECTED = "REJECTED",
}

export enum ReportEnum {
  VIRTUAL = "VIRTUAL",
}

export enum InterviewTimelineEventEnum {
  INTERVIEW_STARTED = "INTERVIEW_STARTED",
  INTERVIEW_RESTARTED = "INTERVIEW_RESTARTED",
  INTERVIEW_TERMINATED = "INTERVIEW_TERMINATED",
  INTERVIEW_COMPLETED = "INTERVIEW_COMPLETED",
  WINDOW_TAB_SWITCH_DETECTED = "WINDOW_TAB_SWITCH_DETECTED",
}

export enum AIServiceEnum {
  QUESTION_GENERATION = "questionGeneration",
  INTERVIEW = "interview",
  REPORT = "report",
}

export enum LogStatusEnum {
  INFO = "INFO",
  SUCCESS = "SUCCESS",
  WARNING = "WARNING",
  ERROR = "ERROR",
}

export enum LogEventLocationEnum {
  AUTH = "AUTH",
  SEQUENCE = "SEQUENCE",
  INTERVIEW = "INTERVIEW",
  DASHBOARD = "DASHBOARD",
  REPORT = "REPORT",
  APPLICATION = "APPLICATION",
  LOGGER = "LOGGER",
  SCHEDULER = "SCHEDULER",
}
