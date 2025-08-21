import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, InputProps } from "@/components/ui/input";
import { XIcon } from "lucide-react";

type InputTagsProps = Omit<InputProps, "value" | "onChange"> & {
  value: string[];
  onChange: (data: string[]) => void;
  onError?: (error: string) => void;
  validator?: (value: string) => boolean;
};

// eslint-disable-next-line react/display-name
export const InputTags = React.forwardRef<HTMLInputElement, InputTagsProps>(
  ({ value, onChange, onError, validator = () => true, ...props }, ref) => {
    const [pendingDataPoint, setPendingDataPoint] = React.useState("");
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current!);

    const addPendingDataPoint = () => {
      if (pendingDataPoint && validator(pendingDataPoint)) {
        const newDataPoints = new Set([...value, pendingDataPoint]);
        onChange(Array.from(newDataPoints));
        setPendingDataPoint("");
        if (onError) onError(""); // Clear any previous error
      } else if (!validator(pendingDataPoint)) {
        if (onError) onError("Invalid input: " + pendingDataPoint);
      }
    };

    return (
      <div className="flex flex-col gap-2">
        <div className="flex h-10">
          <Input
            value={pendingDataPoint}
            onChange={(e) => setPendingDataPoint(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" ||
                e.key === "," ||
                e.key === " " ||
                e.key === "Tab"
              ) {
                e.preventDefault();
                addPendingDataPoint();
              }
            }}
            className="rounded-r-none focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
            {...props}
            ref={inputRef}
          />
          <Button
            type="button"
            variant="secondary"
            className="rounded-l-none border border-input"
            onClick={addPendingDataPoint}
          >
            Add
          </Button>
        </div>
        <div className="bg-white border rounded-md min-h-[2.5rem] overflow-y-auto p-2 flex gap-2 flex-wrap items-center">
          {value.map((item, idx) => (
            <Badge key={idx} variant="secondary" className="rounded-sm">
              {item}
              <button
                type="button"
                className="w-3 ml-2"
                onClick={() => {
                  onChange(value.filter((i) => i !== item));
                }}
              >
                <XIcon className="w-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>
    );
  }
);
