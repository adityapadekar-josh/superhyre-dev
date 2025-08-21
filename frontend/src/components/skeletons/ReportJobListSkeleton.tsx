import { Skeleton } from "@/components/ui/skeleton";

export const JobStatisticsSectionSkeleton = () => {
  return (
    <div className="flex w-full flex-col space-y-[15px]">
      {Array(5)
        .fill(1)
        .map((_, i) => (
          <div
            key={i}
            className="card bg-white border rounded-lg border-black/10 flex items-center justify-between p-[15px]"
          >
            <div className="basis-[30%] flex gap-[15px]">
              <Skeleton className="w-[50px] h-[50px] rounded-lg" />
              <div>
                <Skeleton className="w-[150px] h-[20px] mb-1" />
                <Skeleton className="w-[100px] h-[16px]" />
              </div>
            </div>

            <div className="flex flex-wrap gap-4 items-start justify-start w-[50%]">
              <Skeleton className="w-[50px] h-[16px]" />
              <Skeleton className="w-[100px] h-[16px]" />
              <Skeleton className="w-[150px] h-[16px]" />
            </div>

            <Skeleton className="w-[100px] h-[36px]" />
          </div>
        ))}
    </div>
  );
};
