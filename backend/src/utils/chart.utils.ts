import { IBasicChartDataPoint } from "../types/chart.types";

export const sortChartData = <T extends IBasicChartDataPoint>(
  data: Record<string, T>,
): T[] => {
  return Object.values(data).sort((a, b) => {
    if (a.year === b.year) {
      return a.month - b.month;
    }
    return a.year - b.year;
  });
};

export const getStartDate = (month: number, year: number):Date => {
  const startDate = new Date(year, month, 1);
  startDate.setMonth(startDate.getMonth() - 5);
  return startDate;
};

export const initializeChartData = <T extends IBasicChartDataPoint>(
  startDate: Date,
  defaultValue: T["count"] = 0,
): Record<string, T> => {
  const chartData: Record<string, T> = {};
  const endDate = new Date();
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    const key = `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}`;
    chartData[key] = {
      month: currentDate.getMonth() + 1,
      year: currentDate.getFullYear(),
      count: defaultValue,
    } as T;
    currentDate.setMonth(currentDate.getMonth() + 1);
  }

  return chartData;
};
