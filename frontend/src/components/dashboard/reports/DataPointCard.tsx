import { DataPointReport } from "@/types/report.types";
import { CircleDotDashed } from "lucide-react";
import { SlGraph } from "react-icons/sl";

interface Props {
  point: DataPointReport;
}

export const DataPointCard = ({ point }: Props) => {
  return (
    <div className={"flex gap-4 pl-4 items-center"}>
      <div className="flex-1 space-y-4">
        <h3 className="text-xl font-bold mb-3">{point.question}</h3>

        <div className="flex gap-3">
          <CircleDotDashed size={"18"} className="mt-[2px] min-w-[18px]" />
          <div className="w-[calc(100%-18px)]">
            <h4 className="text-md font-bold flex gap-2">Answer</h4>
            <p className="text-base/relaxed text-gray-500 dark:text-gray-400">
              {point.result}
            </p>
          </div>
          {point.preferredAnswer && (
            <div className="w-[calc(100%-18px)]">
              <h4 className="text-md font-bold flex gap-2">Expected Answer</h4>
              <p className="text-base/relaxed text-gray-500 dark:text-gray-400">
                {point.preferredAnswer}
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <SlGraph className="mt-2" size={18} />
          <div className="w-[calc(100%-18px)]">
            <h4 className="text-md font-bold flex gap-2">Feedback</h4>
            <p className="text-base/relaxed text-gray-500 dark:text-gray-400">
              {point.feedback}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
