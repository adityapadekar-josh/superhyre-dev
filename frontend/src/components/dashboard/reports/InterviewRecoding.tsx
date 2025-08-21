import { Card, CardTitle } from "@/components/ui/card";

import { ChatBox } from "@/components/interview/ChatBox";
import { TranscriptMessage } from "@/types/media.types";

type Props = {
  transcript: TranscriptMessage[] | undefined;
};

export const InterviewRecoding = ({ transcript }: Props) => {
  return (
    <Card className="mt-4 w-full">
      <div className="p-6">
        <CardTitle className="flex gap-4 items-center mb-8">
          Transcript
        </CardTitle>
        <div className="space-y-4">
          <ChatBox transcript={transcript} inReport={true} />
        </div>
      </div>
    </Card>
  );
};
