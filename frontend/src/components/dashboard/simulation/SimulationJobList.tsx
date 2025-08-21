import { Dispatch, SetStateAction } from "react";

import { SimulationJob } from "@/types/job.types";
import { FileX } from "lucide-react";

type JobListProps = {
  jobs: SimulationJob[];
  selectedJob: SimulationJob | undefined;
  setSelectedJob: Dispatch<SetStateAction<SimulationJob | undefined>>;
};

export const SimulationJobList = ({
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
          <div className="bg-black text-white text-[20px]  w-[50px] h-[50px] rounded-lg px-2 py-3 flex justify-center items-center">
            {job.companyShortCode}
          </div>
          <div>
            <div className="text-[20px] leading-[25px]">{job.role}</div>
            <div className="text-[16px] text-[#737A9F] leading-[20px]">
              {job.company}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
