import { JobPostingDetails } from "@/components/posting/JobPostingDetails";

interface Params {
  company: string;
  role: string;
  id: string;
}

const JobPostingPage = ({ params }: { params: Params }) => (
  <JobPostingDetails
    company={params.company}
    role={params.role}
    id={params.id}
  />
);

export default JobPostingPage;
