"use client";

import { Dispatch, SetStateAction,  useTransition } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { MinusCircle, PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  SequenceDetailsFormSchema,
  SequenceQuestionsSchema,
  SequenceDataPointsFormSchema,
} from "@/schemas/job.schemas";

import { Job } from "@/types/job.types";
import * as JobServices from "@/services/job.services";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { MultiSelect } from "@/components/ui/custom/multi-select";
import { Separator } from "@/components/ui/separator";
import { reportGenerationDataPoints } from "@/lib/sequence-options";



interface Props {
  id?: string;
  isEdit?: boolean;
  jobDetails: z.infer<typeof SequenceDetailsFormSchema> | undefined;
  jobQuestions: z.infer<typeof SequenceQuestionsSchema> | undefined;
  jobDataPoints: z.infer<typeof SequenceDataPointsFormSchema> | undefined;
  setStep: Dispatch<SetStateAction<string>>;
  setJobDataPoints: Dispatch<
    SetStateAction<z.infer<typeof SequenceDataPointsFormSchema> | undefined>
  >;
}

export const SequenceDataPointsForm = ({
  id,
  isEdit,
  jobDetails,
  jobQuestions,
  jobDataPoints,
  setStep,
  setJobDataPoints,
}: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isCreateSequencePending, startCreateSequenceTransition] =
    useTransition();

    console.log(jobDataPoints);
  const dataPointsForm = useForm({
    resolver: zodResolver(SequenceDataPointsFormSchema),
    defaultValues: {
      reportGenerationDataPoints:
        jobDataPoints?.reportGenerationDataPoints &&
        jobDataPoints.reportGenerationDataPoints.length !== 0
          ? jobDataPoints.reportGenerationDataPoints
          : [],

      dataCollectionPoints:
        jobDataPoints?.dataCollectionPoints &&
        jobDataPoints.dataCollectionPoints?.length !== 0
          ? jobDataPoints.dataCollectionPoints
          : [],
    },

    mode: "onChange",
  });

  const dataCollectionQuestions = dataPointsForm.watch(
    "dataCollectionPoints",
    [],
  );

  const dataCollectionPointsFormFieldArray = useFieldArray({
    control: dataPointsForm.control,
    name: "dataCollectionPoints",
  });

  const addQuestion = () => {
    if ((dataCollectionQuestions?.length ?? 0) < 5) {
      dataCollectionPointsFormFieldArray.append({ question: "", answer: "" });
    }
  };

  async function onSubmit(
    values: z.infer<typeof SequenceDataPointsFormSchema>,
  ) {
    startCreateSequenceTransition(async () => {
      try {
        const sequencePayload: Partial<Job> = {
          jobDescription: jobDetails?.jobDescription || "",
          role: jobDetails?.role || "",
          requiredExperience: jobDetails?.requiredExperience || "",
          salary: jobDetails?.salary || {
            currency: "USD",
            value: "",
            duration: "Per annum",
          },
          employmentType: jobDetails?.employmentType || "",
          location: jobDetails?.location || "",
          workSite: jobDetails?.workSite || "",
          benefits: jobDetails?.benefits?.map((benefit) => benefit.value) || [],
          questions:
            jobQuestions?.questions?.map((question) => question.value) || [],
          reportGenerationDataPoints: values.reportGenerationDataPoints.map(
            (dataPoint) => dataPoint.value,
          ),
          dataCollectionPoints: values.dataCollectionPoints,
        };


        if (isEdit) {
          await JobServices.updateJob(id as string, sequencePayload);
        } else {
          await JobServices.createJob(sequencePayload);
        }

        await queryClient.invalidateQueries({ queryKey: ["jobs"] });
        router.push("/sequences");
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        let errorMessage = "Failed to create sequence";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  }

  const goBack = () => {
    setJobDataPoints(dataPointsForm.getValues());
    setStep("step2");
  };

  return (
    <div className="basis-full p-[25px]">
      <div className="flex w-full h-full justify-center  pb-[80px] ">
        <div className="content pl-[7vw] pr-[80px] pt-[7vh] w-[630px] max-w-full">
          <div className="text-3xl text-center f-satoshi font-[500] mb-6">
            Data Points Form
          </div>

          <Form {...dataPointsForm}>
            <form
              onSubmit={dataPointsForm.handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <h2 className="text-xl font-semibold mt-4">
                Data Collection Points
              </h2>
              {dataCollectionPointsFormFieldArray.fields.map((item, index) => (
                <div key={item.id} className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <FormLabel className="flex items-center gap-2 text-base">
                      Point {index + 1}
                    </FormLabel>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        dataCollectionPointsFormFieldArray.remove(index)
                      }
                    >
                      <MinusCircle color="#e8414f" size={18} />
                    </Button>
                  </div>
                  <div className="space-y-3">
                    <FormField
                      control={dataPointsForm.control}
                      name={`dataCollectionPoints.${index}.question`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter the question"
                              className="w-full p-2 border border-gray-300 rounded-md focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={dataPointsForm.control}
                      name={`dataCollectionPoints.${index}.answer`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter the preferred answer"
                              className="w-full p-2 border border-gray-300 rounded-md focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              ))}
              {(dataCollectionQuestions?.length ?? 0) < 10 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full"
                  onClick={addQuestion}
                >
                  <PlusCircle size={18} className="mr-2" />
                  Add data point
                </Button>
              )}
              <Separator />
              <h2 className="text-xl font-semibold mt-4 mb-2">
                Report Generation Data Points
              </h2>
              <FormField
                name="reportGenerationDataPoints"
                control={dataPointsForm.control}
                render={({ field }) => (
                  <MultiSelect
                    options={reportGenerationDataPoints}
                    onValueChange={(selectedValues) => {
                      const formattedValues = selectedValues.map((value) => ({
                        label: value,
                        value: value,
                      }));
                      field.onChange(formattedValues);
                    }}
                    defaultValue={field.value.map((item) => item.value)}
                    placeholder="Select Data Points"
                    variant="inverted"
                    animation={2}
                    maxCount={4}
                    className="!bg-white rounded-md !h-10 p-2"
                  />
                )}
              />
              <div className="flex gap-4 mt-8 justify-center max-w-[550px]">
                <Button
                  onClick={goBack}
                  className="w-full !mt-6"
                  disabled={isCreateSequencePending}
                >
                  Go Back
                </Button>
                <Button
                  type="submit"
                  className="w-full bg-sh !mt-6"
                  disabled={isCreateSequencePending}
                >
                  {isEdit ? "Update" : "Create"} Interview
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};
