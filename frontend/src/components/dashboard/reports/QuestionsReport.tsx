import { Separator } from "@/components/ui/separator";
import { Card, CardTitle } from "@/components/ui/card";

import QuestionCard from "@/components/dashboard/reports/QuestionCard";
import { VirtualInterviewQuestionReport } from "@/types/report.types";

type Props = {
  questions: VirtualInterviewQuestionReport[] | undefined;
};

export const QuestionsReport = ({ questions }: Props) => {
  return (
    <Card className="mt-4 w-full">
      <div className="p-6">
        <CardTitle className="flex gap-4 items-center mb-8">Report</CardTitle>
        <div className="space-y-4 ">
          {questions?.map(
            (question: VirtualInterviewQuestionReport, index: number) => (
              <>
                <QuestionCard question={question} key={index} />
                {questions?.length !== index + 1 && (
                  <Separator className="bg-[#b9b8b8] opacity-[0.6] " />
                )}
              </>
            ),
          )}
        </div>
      </div>
    </Card>
  );
};
