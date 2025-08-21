import { Report } from "@/components/dashboard/reports/Report";

interface Params {
  id: string;
}
const ReportPage = ({ params }: { params: Params }) => {
  return <Report id={params.id} />;
};

export default ReportPage;
