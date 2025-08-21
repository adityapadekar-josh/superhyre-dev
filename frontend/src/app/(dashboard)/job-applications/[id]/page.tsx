import { JobApplications } from "@/components/dashboard/job-applications/JobApplications";

interface Params {
  id: string;
}

const JobApplicationsPage = ({ params }: { params: Params }) => {
  return <JobApplications id={params.id} />;
};

export default JobApplicationsPage;
