import { JobReports } from "@/components/dashboard/reports/JobReports";

interface Params {
  id: string;
}
const JobReportsPage = ({ params }: { params: Params }) => {
  return <JobReports id={params.id} />;
};

export default JobReportsPage;
