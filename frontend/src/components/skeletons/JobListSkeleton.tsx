import { Skeleton } from "@/components/ui/skeleton";

export const JobListSkeleton = () => {
  return (
    <div className="flex flex-col space-y-4">
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          className="border rounded-lg border-black/10 flex gap-4 p-4"
        >
          <Skeleton className="h-10 w-3/4" />
        </div>
      ))}
    </div>
  );
};
