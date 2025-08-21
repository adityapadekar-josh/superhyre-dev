import { Skeleton } from "@/components/ui/skeleton";

export const SimulationJobListSkeleton = () => {
  return (
    <div className="flex flex-col space-y-4">
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          className="border rounded-lg border-black/10 flex gap-4 p-4"
        >
          <Skeleton className="w-[50px] h-[50px] rounded-lg" />
          <div className="flex-1">
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-5 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
};
