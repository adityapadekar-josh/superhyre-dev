import { Button } from "@/components/ui/button";
import { ChevronsDown, Pencil, Plus, Trash } from "lucide-react";
import React from "react";

const InterviewPipeline = () => {
  return (
    <div className="h-full p-[25px] border rounded-[10px] bg-background">
      <div className="flex justify-between items-center">
        <h2 className="text-[20px] font-bold mb-3">Interview Pipeline</h2>
        <Button variant="dark" className="size-10 p-0 rounded-full">
          <Plus className=" h-5 w-5" />
        </Button>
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

        <div className="flex flex-col gap-3 h-full w-full">
          <div className="w-full p-3 bg-white rounded-[10px] border border-black/12 border-dashed">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-muted-foreground font-thin">
                  Stage 1
                </div>
                <div className="font-medium">Application Review</div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="size-[40px] p-0 rounded-[6px] bg-white hover:bg-background"
                >
                  <Pencil className=" h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  className="size-[40px] p-0 rounded-[6px] bg-white hover:bg-background opacity-80"
                >
                  <Trash className=" h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <ChevronsDown className="h-4 w-4 mx-auto" />

          <div className="w-full p-3 bg-white rounded-[10px] border border-black/12 border-dashed">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-muted-foreground font-thin">
                  Stage 1
                </div>
                <div className="font-medium">Phone Screen</div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="size-[40px] p-0 rounded-[6px] bg-white hover:bg-background"
                >
                  <Pencil className=" h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  className="size-[40px] p-0 rounded-[6px] bg-white hover:bg-background opacity-80"
                >
                  <Trash className=" h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <ChevronsDown className="h-4 w-4 mx-auto" />

          <div className="w-full p-3 bg-white rounded-[10px] border border-black/12 border-dashed">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-muted-foreground font-thin">
                  Stage 3
                </div>
                <div className="font-medium">Technical Interview</div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="size-[40px] p-0 rounded-[6px] bg-white hover:bg-background"
                >
                  <Pencil className=" h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  className="size-[40px] p-0 rounded-[6px] bg-white hover:bg-background opacity-80"
                >
                  <Trash className=" h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPipeline;
