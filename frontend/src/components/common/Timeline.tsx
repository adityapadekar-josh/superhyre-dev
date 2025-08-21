"use client";

import { Card, CardContent } from "@/components/ui/card";
import { TimelineStatusEnum } from "@/lib/enums";
import { TimelineObject } from "@/types/general.types";
import { CheckCircle2, XCircle, Circle, AlertCircle } from "lucide-react";

const TimelineItem = ({ status, event, timestamp }: TimelineObject) => {
  const getIcon = () => {
    switch (status) {
      case TimelineStatusEnum.OK:
        return <CheckCircle2 className="text-green-500" />;
      case TimelineStatusEnum.ERROR:
        return <XCircle className="text-red-500" />;
      case TimelineStatusEnum.WARNING:
        return <AlertCircle className="text-orange-500" />;
      case TimelineStatusEnum.CAUTION:
        return <AlertCircle className="text-yellow-500" />;
      case TimelineStatusEnum.NEUTRAL:
        return <Circle className="text-blue-500" />;
      case TimelineStatusEnum.DEFAULT:
      default:
        return <Circle className="text-gray-500" />;
    }
  };

  return (
    <div className="flex items-start mb-6">
      <div className="flex items-center justify-center w-6 h-6 bg-white border-2 border-gray-200 rounded-full">
        {getIcon()}
      </div>
      <div className="flex-grow ml-4 -mt-1">
        <p className="font-semibold">{event}</p>
        <p className="text-gray-600">{new Date(timestamp).toLocaleString()}</p>
      </div>
    </div>
  );
};

type TimelineProps = {
  items: TimelineObject[];
};

export const Timeline = ({ items }: TimelineProps) => {
  return (
    <Card className="w-full">
      <CardContent className="pt-6 pb-2">
        {items.map((item, index) => (
          <TimelineItem
            key={index}
            status={item.status}
            event={item.event}
            timestamp={item.timestamp}
          />
        ))}
      </CardContent>
    </Card>
  );
};
