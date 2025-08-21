import {
  Briefcase,
  CheckCircle2,
  CircleDollarSign,
  MapPin,
  Trophy,
  User,
} from "lucide-react";

import { SimulationJob } from "@/types/job.types";
import { Separator } from "@/components/ui/separator";

type JobDetailsProps = {
  job: SimulationJob;
};

export const SimulationJobDetails = ({ job }: JobDetailsProps) => {
  return (
    <>
      <div className="card bg-white font-satoshi border border-black/10 rounded-xl px-[20px] py-[20px]">
        <div className="font-bold">Job Description</div>
        <div>{job.jobDescription}</div>

        <div className="mt-[30px]">
          <div className="font-bold">Company Description</div>
          <div>{job.companyDescription}</div>
        </div>
        <Separator className="my-[30px]" />
        <div>
          <div className="font-bold">Additional Information</div>
          <div className="flex gap-x-[20px] gap-y-3 max-w-[880px] flex-wrap mt-2">
            <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
              <span className="font-bold inline-flex gap-x-1 items-center">
                <CircleDollarSign className="text-[#651efdcb] w-5" />
                Salary:
              </span>
              {job?.salary.currency} {job?.salary.value} {job?.salary.duration}
            </div>
            <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
              <span className="font-bold inline-flex gap-x-1 items-center">
                <MapPin className="text-[#651efdcb] w-5" />
                Location:
              </span>{" "}
              {job.location}
            </div>

            <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
              <span className="font-bold inline-flex gap-x-1 items-center">
                <User className="text-[#651efdcb] w-5" />
                Role Type:
              </span>{" "}
              {job.employmentType}
            </div>

            <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
              <span className="font-bold inline-flex gap-x-1 items-center">
                <Briefcase className="text-[#651efdcb] w-5" />
                Work Site:
              </span>{" "}
              {job.workSite}
            </div>
            <div className="basis-full xl:basis-[45%] flex items-center gap-x-1">
              <span className="font-bold inline-flex gap-x-1 items-center">
                <Trophy className="text-[#651efdcb] w-5" />
                Experience Required:
              </span>{" "}
              {job.requiredExperience}
            </div>
          </div>
        </div>
      </div>
      <div className="card mt-[28px] bg-white font-satoshi border border-black/10 rounded-xl px-[20px] py-[20px]">
        <div className="font-bold">Benefits</div>
        <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4 max-w-[90%] mt-[10px]">
          {job.benefits?.map((benefit) => (
            <div key={benefit} className="flex gap-1 ">
              <CheckCircle2 className="mt-[2px] h-5 min-w-5 text-green-500" />
              {benefit}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
