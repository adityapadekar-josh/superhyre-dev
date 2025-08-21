import { Separator } from "@/components/ui/separator";
import { Card, CardTitle } from "@/components/ui/card";

import { DataPointCard } from "@/components/dashboard/reports/DataPointCard";
import { DataPointReport } from "@/types/report.types";

type Props = {
  dataPoints: DataPointReport[] | undefined;
};

export const DataPointsReport = ({ dataPoints }: Props) => {
  return (
    <Card className="mt-4 w-full">
      <div className="p-6">
        <CardTitle className="flex gap-4 items-center mb-8">
          Data Points
        </CardTitle>
        <div className="space-y-4 ">
          {dataPoints?.map((point: DataPointReport, index: number) => (
            <>
              <DataPointCard point={point} key={index} />
              {dataPoints?.length !== index + 1 && (
                <Separator className="bg-[#b9b8b8] opacity-[0.6] " />
              )}
            </>
          ))}
        </div>
      </div>
    </Card>
  );
};
