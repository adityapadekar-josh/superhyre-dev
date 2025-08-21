import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export const JobDetailCardSkeleton = () => {
  return (
    <>
      <div className="bg-white font-satoshi border border-black/10 rounded-xl px-[20px] py-[20px]">
        <div className="basis-[30%] flex gap-[15px] items-center justify-start">
          <Skeleton className="w-[150px] h-[20px] mb-1" />
        </div>

        <Skeleton className="w-[120px] h-6 mt-4" />
        <Skeleton className="w-full h-4 mt-2" />

        <Separator className="my-[30px]" />
        <Skeleton className="w-[200px] h-6" />
        <div className="flex gap-x-[20px] gap-y-3 max-w-[880px] flex-wrap mt-2">
          {Array(5)
            .fill(1)
            .map((_, i) => (
              <Skeleton
                key={i}
                className="basis-full xl:basis-[45%] 2xl:basis-[30%] h-4"
              />
            ))}
        </div>
      </div>
    </>
  );
};
