import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { LogEventLocationEnum, LogStatusEnum } from "@/lib/enums";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getStatusColor = (status: LogStatusEnum) => {
  switch (status) {
    case LogStatusEnum.INFO:
      return "bg-blue-100 text-blue-800";
    case LogStatusEnum.SUCCESS:
      return "bg-green-100 text-green-800";
    case LogStatusEnum.WARNING:
      return "bg-yellow-100 text-yellow-800";
    case LogStatusEnum.ERROR:
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const getLocationColor = (location: LogEventLocationEnum) => {
  switch (location) {
    case LogEventLocationEnum.AUTH:
      return "bg-purple-100 text-purple-800";
    case LogEventLocationEnum.SEQUENCE:
      return "bg-indigo-100 text-indigo-800";
    case LogEventLocationEnum.INTERVIEW:
      return "bg-pink-100 text-pink-800";
    case LogEventLocationEnum.DASHBOARD:
      return "bg-cyan-100 text-cyan-800";
    case LogEventLocationEnum.REPORT:
      return "bg-teal-100 text-teal-800";
    case LogEventLocationEnum.APPLICATION:
      return "bg-orange-100 text-orange-800";
    case LogEventLocationEnum.LOGGER:
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};