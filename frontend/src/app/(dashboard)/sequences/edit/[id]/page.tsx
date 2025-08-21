import { EditSequence } from "@/components/dashboard/sequences/EditSequence";

interface Params {
  id: string;
}

const EditSequencePage = ({ params }: { params: Params }) => {
  return <EditSequence id={params.id} />;
};

export default EditSequencePage;
