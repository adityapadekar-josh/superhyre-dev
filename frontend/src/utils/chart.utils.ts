import { MONTHS } from "@/lib/chart-options";

export const formatXAxisMonths = (tickItem: number) => {
  return MONTHS[tickItem - 1] || "";
};
