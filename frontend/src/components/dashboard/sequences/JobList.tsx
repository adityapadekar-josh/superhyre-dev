import { Dispatch, SetStateAction } from "react";

import { Job } from "@/types/job.types";
import { FileX } from "lucide-react";

type JobListProps = {
  jobs: Job[];
  selectedJob: Job | undefined;
  setSelectedJob: Dispatch<SetStateAction<Job | undefined>>;
};

export const JobList = ({
  jobs,
  selectedJob,
  setSelectedJob,
}: JobListProps) => {
  if (jobs.length === 0) {
    return (
      <div className="flex items-center justify-center border rounded-lg border-black/10  p-[15px]">
        <div className="text-center">
          <FileX size={64} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            No Jobs Available
          </h2>
          <p className="text-gray-500 max-w-md mx-auto">
            There are currently no job listings available.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-[15px]">
      {jobs.map((job, index) => (
        <div
          key={index}
          onClick={() => setSelectedJob(job)}
          className={`border rounded-lg border-black/10 hover:border-black flex gap-[15px] p-[15px] !font-bold cursor-pointer font-satoshi ${
            selectedJob?._id === job._id ? "border-black/100" : ""
          }`}
        >
          <div className="text-[20px] leading-[25px]">{job.role}</div>
        </div>
      ))}
    </div>
  );
};
