"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AlertCircle, BarChart2, LucideIcon } from "lucide-react";
import { BasicChartDataPoint } from "@/types/chart.types";
import { MONTHS } from "@/lib/chart-options";
import { formatXAxisMonths } from "@/utils/chart.utils";

type BarGraphProps = {
  title: string;
  icon?: LucideIcon;
  data?: BasicChartDataPoint[];
  error?: boolean | null;
  xAxisDataKey?: string;
  yAxisDataKey?: string;
  barDataKey?: string;
  barFillColor?: string;
};

export const BarGraph = ({
  title,
  icon: Icon = BarChart2,
  data,
  error,
  xAxisDataKey = "month",
  yAxisDataKey = "count",
  barDataKey = "count",
  barFillColor = "#8884d8",
}: BarGraphProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Icon className="mr-2" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {error ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>Failed to fetch data</AlertDescription>
          </Alert>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey={xAxisDataKey} tickFormatter={formatXAxisMonths} />
              <YAxis dataKey={yAxisDataKey} />
              <Tooltip
                labelFormatter={(label) =>
                  `Month: ${MONTHS[Number(label) - 1] || ""}`
                }
              />
              <Bar dataKey={barDataKey} fill={barFillColor} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};
