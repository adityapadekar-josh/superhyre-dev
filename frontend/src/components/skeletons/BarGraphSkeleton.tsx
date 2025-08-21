import { Card, CardContent, CardHeader, CardTitle, } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const BarGraphSkeleton = () => (
  <Card className="w-full h-[400px]">
    <CardHeader>
      <CardTitle className="flex items-center space-x-2">
        <Skeleton className="h-6 w-6 rounded-full" />
        <Skeleton className="h-6 w-1/3" />
      </CardTitle>
    </CardHeader>
    <CardContent className="flex flex-col justify-end h-[300px] pt-4">
      <div className="flex justify-between items-end h-full space-x-2">
        {[...Array(6)].map((_, index) => (
          <Skeleton
            key={index}
            className="w-1/12"
            style={{ height: `${Math.random() * 80 + 20}%` }}
          />
        ))}
      </div>
      <Skeleton className="h-6 mt-4 w-full" />
    </CardContent>
  </Card>
);