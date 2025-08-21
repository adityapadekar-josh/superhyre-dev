import { VirtualInterviewQuestionReport } from "@/types/report.types";
import { CircleDotDashed } from "lucide-react";
import { SlGraph } from "react-icons/sl";

interface Props {
  question: VirtualInterviewQuestionReport;
}

const QuestionCard = ({ question }: Props) => {
  const getScoreColor = (score: number) => {
    if (score > 75) return "text-green-900";
    else if (score > 40) return "text-yellow-500";
    else return "text-red-600";
  };

  const getBorderColor = (score: number) => {
    if (score > 75) return "border-green-500";
    else if (score > 40) return "border-yellow-400";
    else return "border-red-400";
  };

  const scoreColor = getScoreColor(question.totalScore);
  const borderColor = getBorderColor(question.totalScore);

  return (
    <div className={`flex gap-4 pl-4 border-l-4 items-center ${borderColor}`}>
      <div className="flex-1 space-y-4">
        <h3 className="text-xl font-bold mb-3">
          Question : {question.question}
        </h3>

        <div className="flex gap-3">
          <CircleDotDashed size={"18"} className="mt-[2px] min-w-[18px]" />
          <div className="w-[calc(100%-18px)]">
            <h4 className="text-md font-bold flex gap-2">Feedback</h4>
            <p className="text-base/relaxed text-gray-500 dark:text-gray-400">
              {question.feedback}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <SlGraph className="mt-2" size={18} />
          <div className="w-[calc(100%-18px)]">
            <h4 className="text-md font-bold flex gap-2">Improvement</h4>
            <p className="text-base/relaxed text-gray-500 dark:text-gray-400">
              {question.improvements}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col border items-center justify-center p-5 rounded-md width-[140px] height-full">
        <div className=" text-md font-bold ">AI Score </div>
        <div className={`text-2xl font-bold ${scoreColor}`}>
          {question.totalScore}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
