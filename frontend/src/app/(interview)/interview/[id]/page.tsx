import { InterviewLayout } from "@/components/interview/InterviewLayout";

interface Params {
  id: string;
}

const InterviewPage = ({ params }: { params: Params }) => (
  <div className="flex justify-center items-center w-full h-full">
    <InterviewLayout id={params.id} />
  </div>
);

export default InterviewPage;
