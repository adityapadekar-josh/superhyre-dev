import { Card, CardTitle } from "@/components/ui/card";

type Props = {
  content: string;
};

export const ResultSummary = ({ content }: Props) => {
  return (
    <Card className="w-full mt-4 p-6 bg-muted/40">
      <CardTitle className="flex gap-4 items-center mb-8">Summary</CardTitle>

      <div className="flex mt-10 gap-4">
        <div className="flex-1 bg-white w-1/2 p-4 rounded-md">
          <div className="text-lg">{content}</div>
        </div>
      </div>
    </Card>
  );
};

