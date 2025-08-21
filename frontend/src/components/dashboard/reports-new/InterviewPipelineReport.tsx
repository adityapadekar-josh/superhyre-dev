import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronsDown,
  Pencil,
  Plus,
  Trash,
  TriangleAlert,
  Clock,
  Timer,
  RotateCw,
  Hourglass,
  RefreshCw,
} from "lucide-react";
import React from "react";

const InterviewPipelineReport = () => {
  return (
    <div className="h-full p-[25px] border rounded-[10px] bg-background">
      <div className="flex justify-between items-center">
        <h2 className="text-[20px] font-bold mb-3">Interview Pipeline</h2>
        {/* <Button variant="dark" className="size-10 p-0 rounded-full">
          <Plus className=" h-5 w-5" />
        </Button> */}
      </div>

      <div className="flex flex-col gap-3 h-full mt-5">
        {/* <div className="flex flex-col gap-2 h-full items-center justify-center">
          <p className="text-muted-foreground font-thin mb-2 max-w-[200px] text-center">
            Add stages to build your interview pipeline
          </p>
          <Button variant="dark" size="mid">
            <Plus className="mr-1 h-5 w-5" /> Add Stage
          </Button>
        </div> */}

        <div className="flex flex-col h-full w-full ">
          <div className="w-full p-4 bg-white rounded-[10px] border border-black">
            <div className="flex items-center gap-2">
              <div className="size-[24px] bg-black rounded-full text-white flex items-center justify-center text-sm font-medium">
                1
              </div>
              <div className="font-semibold">Application Review</div>
            </div>

            <hr className="my-3" />

            <div className="flex justify-between items-center">
              <Badge className="!bg-success-foreground text-success">
                Completed
              </Badge>

              <Button variant="dark" size="sm" className="text-sm h-[1.85rem]">
                View Report
              </Button>
            </div>
          </div>
          <div className="w-[2px] h-5 bg-black inline-block mx-auto relative">
            <span className="absolute bottom-0 left-1/2 translate-x-[-50%] w-[6px] h-[6px] bg-black rounded-full"></span>
          </div>

          <div className="w-full p-4 bg-white rounded-[10px] border ">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 opacity-30">
                <div className="size-[24px] bg-black rounded-full text-white flex items-center justify-center text-sm font-medium">
                  2
                </div>
                <div className="font-semibold">Phone Screen</div>
              </div>

              <Badge variant="purple">Ongoing</Badge>
            </div>
          </div>

          <div className="w-[2px] h-5 bg-black inline-block mx-auto relative">
            <span className="absolute bottom-0 left-1/2 translate-x-[-50%] w-[6px] h-[6px] bg-black rounded-full"></span>
          </div>

          <div className="w-full p-4 bg-white rounded-[10px] border ">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 opacity-30">
                <div className="size-[24px] bg-black rounded-full text-white flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <div className="font-semibold">Technical Interview</div>
              </div>

              <Badge variant="warning">Pending</Badge>
            </div>
          </div>
          <div className="w-[2px] h-5 bg-black inline-block mx-auto relative">
            <span className="absolute bottom-0 left-1/2 translate-x-[-50%] w-[6px] h-[6px] bg-black rounded-full"></span>
          </div>

          <div className="w-full p-4 bg-white rounded-[10px] border ">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 opacity-30">
                <div className="size-[24px] bg-black rounded-full text-white flex items-center justify-center text-sm font-medium">
                  4
                </div>
                <div className="font-semibold">Final Round</div>
              </div>

              <Badge variant="warning">Pending</Badge>
            </div>
          </div>

          <h2 className="text-[20px] font-bold mb-3 mt-6">Window Tab Switch</h2>

          <div className="w-full p-4 bg-white rounded-[10px] border border-black">
            <div className="flex items-center gap-2">
              <TriangleAlert className="size-5 text-error" />
              <div className="font-semibold">Windows Tab switch Detected</div>
            </div>

            <hr className="my-3" />

            <div className="flex justify-between items-center">
              {/* ----- time ----- */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    11:20 AM
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Hourglass className="size-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">45 Sec</span>
                </div>

                <div className="flex items-center gap-2">
                  <RefreshCw className="size-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">2 Time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPipelineReport;
