import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export const SimulationJobDetailsSkeleton = () => {
  return (
    <>
      <div className="card bg-white font-satoshi border border-black/10 rounded-xl px-5 py-5">
        <Skeleton className="h-6 w-40 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />

        <div className="mt-[30px]">
          <Skeleton className="h-6 w-48 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        <Separator className="my-[30px]" />

        <div>
          <Skeleton className="h-6 w-56 mb-4" />
          <div className="flex gap-x-5 gap-y-3 max-w-[880px] flex-wrap mt-2">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1"
              >
                <Skeleton className="h-5 w-5 rounded-full" />
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-20 ml-1" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-[28px] bg-white font-satoshi border border-black/10 rounded-xl px-5 py-5">
        <Skeleton className="h-6 w-24 mb-4" />
        <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4 max-w-[90%] mt-[10px]">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="flex gap-1">
              <Skeleton className="h-5 w-5 rounded-full" />
              <Skeleton className="h-5 w-32" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
