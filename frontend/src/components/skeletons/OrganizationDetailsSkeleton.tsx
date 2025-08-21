import { Skeleton } from "@/components/ui/skeleton";

export const OrganizationDetailsSkeleton = () => {
  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="card bg-white rounded-lg border flex items-center justify-between p-[15px] !font-bold font-satoshi flex-col">
        <div className="flex flex-col space-y-1.5 p-6 w-full">
          <div className="flex items-center text-2xl font-semibold leading-none tracking-tight">
            <Skeleton className="w-6 h-6 mr-2 text-gray-600" />
            <Skeleton className="w-48 h-7" /> {/* Skeleton for "Organization Details" */}
          </div>
          <Skeleton className="w-64 h-4 mt-2" /> {/* Skeleton for "Manage your organization information" */}
        </div>
        <div className="p-6 pt-0 w-full space-y-4">
          <div className="space-y-2">
            <Skeleton className="w-20 h-4" />
            <Skeleton className="w-full h-10" />
          </div>
          <div className="space-y-2">
            <Skeleton className="w-24 h-4" />
            <Skeleton className="w-full h-10" />
          </div>
          <div className="space-y-2">
            <Skeleton className="w-28 h-4" />
            <Skeleton className="w-full h-24" />
          </div>
          <div className="flex justify-end items-center pt-4">
            <Skeleton className="w-32 h-10" />
          </div>
        </div>
      </div>
    </div>
  );
};
