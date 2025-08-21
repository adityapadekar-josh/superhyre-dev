import { Model, Document, ObjectId } from "mongoose";

import { IActivityLog, IEventLog } from "../types/logger.types";
import { LogStatusEnum, LogEventLocationEnum } from "../lib/enums";
import { UserModel } from "../models/user.model";
import { ActivityLogModel } from "../models/activity-log.model";
import { EventLogModel } from "../models/event-log.model";
import { attemptWithRetry } from "./retry.services";

class BaseLogger {
  protected async saveLog<T extends Document>(
    logModel: Model<T>,
    logData: Partial<T>,
  ): Promise<void> {
    try {
      await logModel.create(logData);
    } catch (error) {
      this.fallbackLog(logData);
    }
  }

  private fallbackLog<T>(logData: Partial<T>): void {
    const logType = (logData as any).user ? "Activity Log" : "Event Log";
    const commonFields = `Timestamp:${(logData as any).timestamp}, Log Statement:"${(logData as any).logStatement}", Status:${(logData as any).status}`;

    let specificFields = "";
    if (logType === "Activity Log") {
      specificFields = `User ID:${(logData as any).user}`;
    } else {
      specificFields = `Location:${(logData as any).location}`;
    }

    Log.Event.logger.error(
      `${logType} creation failed - ${commonFields}, ${specificFields}.`,
    );
  }
}

class ActivityLogger extends BaseLogger {
  private async log(
    userId: ObjectId,
    logStatement: string,
    status: LogStatusEnum,
  ): Promise<void> {
    await attemptWithRetry(async () => {
      const user = await UserModel.findById(userId);
      if (!user) {
        Log.Event.logger.error(
          `Invalid user ID for activity log - Used ID:${userId}, Log Statement:"${logStatement}", Status:${status}`,
        );
        return;
      }
      await this.saveLog<IActivityLog>(ActivityLogModel, {
        user: userId,
        logStatement,
        status,
        timestamp: new Date(),
      });
    });
  }

  info(userId: ObjectId, logStatement: string): Promise<void> {
    return this.log(userId, logStatement, LogStatusEnum.INFO);
  }

  warning(userId: ObjectId, logStatement: string): Promise<void> {
    return this.log(userId, logStatement, LogStatusEnum.WARNING);
  }

  error(userId: ObjectId, logStatement: string): Promise<void> {
    return this.log(userId, logStatement, LogStatusEnum.ERROR);
  }

  success(userId: ObjectId, logStatement: string): Promise<void> {
    return this.log(userId, logStatement, LogStatusEnum.SUCCESS);
  }
}

class EventLoggerCategory extends BaseLogger {
  constructor(private location: LogEventLocationEnum) {
    super();
  }

  private async log(
    logStatement: string,
    status: LogStatusEnum,
  ): Promise<void> {
    await attemptWithRetry(() =>
      this.saveLog<IEventLog>(EventLogModel, {
        location: this.location,
        logStatement,
        status,
        timestamp: new Date(),
      }),
    );
  }

  info(logStatement: string): Promise<void> {
    return this.log(logStatement, LogStatusEnum.INFO);
  }

  warning(logStatement: string): Promise<void> {
    return this.log(logStatement, LogStatusEnum.WARNING);
  }

  error(logStatement: string): Promise<void> {
    return this.log(logStatement, LogStatusEnum.ERROR);
  }

  success(logStatement: string): Promise<void> {
    return this.log(logStatement, LogStatusEnum.SUCCESS);
  }
}

class EventLogger {
  auth = new EventLoggerCategory(LogEventLocationEnum.AUTH);
  sequence = new EventLoggerCategory(LogEventLocationEnum.SEQUENCE);
  interview = new EventLoggerCategory(LogEventLocationEnum.INTERVIEW);
  dashboard = new EventLoggerCategory(LogEventLocationEnum.DASHBOARD);
  report = new EventLoggerCategory(LogEventLocationEnum.REPORT);
  application = new EventLoggerCategory(LogEventLocationEnum.APPLICATION);
  logger = new EventLoggerCategory(LogEventLocationEnum.LOGGER);
  scheduler = new EventLoggerCategory(LogEventLocationEnum.SCHEDULER)
}

class Logger {
  private static instance: Logger;
  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  Activity = new ActivityLogger();
  Event = new EventLogger();
}

export const Log = Logger.getInstance();
