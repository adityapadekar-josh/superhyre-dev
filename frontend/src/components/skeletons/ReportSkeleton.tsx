import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export const ReportSkeleton = () => {
  return (
    <div className="p-[25px] h-full">
      <div className="flex gap-4">
        <div className="w-[70%]">
          <div className="w-full rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-6">
              <div className="flex justify-between">
                <div className="left">
                  <Skeleton className="h-8 w-48 mb-2" />
                  <Skeleton className="h-4 w-40" />
                </div>
              </div>
              <Separator className="my-5" />
              <div className="flex gap-[15px] items-center">
                <Skeleton className="h-6 w-40 mb-1" />
                <Skeleton className="h-6 w-12" />
              </div>
              <Skeleton className="h-4 w-full mt-3" />
              <Skeleton className="h-4 w-full mt-2" />
              <Skeleton className="h-4 w-3/4 mt-2" />
            </div>
          </div>
        </div>

        <div className="w-[30%] h-auto">
          <div className="w-full h-full rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-6 text-center flex flex-col items-center justify-center h-full">
              <Skeleton className="h-32 w-32 rounded-full mt-3" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="w-[70%]">
          <div className="mt-8">
            <div className="grid grid-cols-4 gap-3 w-full h-10 items-center justify-center rounded-md border p-1">
              <Skeleton className="h-6 ml-3" />
              <Skeleton className="h-6" />
              <Skeleton className="h-6" />
              <Skeleton className="h-6 mr-3" />
            </div>
            <div className="mt-2 ring-offset-background ">
              <div className="mt-4 w-full p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                <Skeleton className="h-8 w-full mt-2" />
                <Skeleton className="h-8 w-full mt-2" />
                <Skeleton className="h-8 w-full mt-2" />
                <Skeleton className="h-8 w-full mt-2" />
                <Skeleton className="h-8 w-3/4 mt-2" />
              </div>
            </div>
          </div>
        </div>
        <div className="w-[30%] h-auto mt-8">
          <div className="w-full rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="pt-6 pb-2 px-6">
              {Array.from({ length: 5 }).map(() => (
                <div className="flex items-start mb-6" key={Math.random()}>
                  <div className="flex items-center justify-center w-6 h-6 bg-white border-2 border-gray-200 rounded-full"></div>
                  <div className="flex-grow ml-4 -mt-1">
                    <Skeleton className="h-4 w-full mt-2" />
                    <Skeleton className="h-4 w-full mt-2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
