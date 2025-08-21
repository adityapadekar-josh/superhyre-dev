"use client";

import { Dispatch, SetStateAction } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

import { SequenceDetailsFormSchema } from "@/schemas/job.schemas";
import { Input } from "@/components/ui/input";
import { InputTags } from "@/components/ui/custom/multi-input";

interface Props {
  isEdit?: boolean;
  jobDetails: z.infer<typeof SequenceDetailsFormSchema> | undefined;
  setStep: Dispatch<SetStateAction<string>>;
  setJobDetails: Dispatch<
    SetStateAction<z.infer<typeof SequenceDetailsFormSchema> | undefined>
  >;
}

import {
  currencyOptions,
  durationOptions,
  employmentType,
  workSite,
} from "@/lib/sequence-options";

export const SequenceDetailsForm = ({
  setStep,
  setJobDetails,
  jobDetails,
  isEdit,
}: Props) => {
  const sequenceDetailsForm = useForm<
    z.infer<typeof SequenceDetailsFormSchema>
  >({
    resolver: zodResolver(SequenceDetailsFormSchema),
    defaultValues: {
      ...jobDetails,
      employmentType: jobDetails?.employmentType,
      salary: {
        currency: jobDetails?.salary?.currency ?? "USD",
        value: jobDetails?.salary?.value ?? "",
        duration: jobDetails?.salary?.duration ?? "Per annum",
      },
      workSite: jobDetails?.workSite,
      benefits: jobDetails?.benefits ?? [],
    },
  });

  const nextStep = (values: z.infer<typeof SequenceDetailsFormSchema>) => {
    setJobDetails(values);
    setStep("step2");
  };

  return (
    <div className="basis-full p-[25px]">
      <div className="flex w-full h-full justify-center pb-[80px] ">
        <div className="content pl-[7vw] pr-[80px] pt-[7vh] w-[630px] max-w-full">
          <>
            <div className="text-3xl text-center f-satoshi font-[500] mb-6">
              {isEdit ? "Edit" : "Create"} Interview
            </div>

            <Form {...sequenceDetailsForm}>
              <form
                onSubmit={sequenceDetailsForm.handleSubmit(nextStep)}
                className="space-y-3"
              >
                <FormField
                  control={sequenceDetailsForm.control}
                  name="jobDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Description</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Provide a detailed description of the job responsibilities and requirements..."
                          className="resize-none focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={sequenceDetailsForm.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role</FormLabel>
                      <Input
                        {...field}
                        placeholder="e.g., Full-Stack Developer"
                        className="w-full focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={sequenceDetailsForm.control}
                  name="requiredExperience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Required experience</FormLabel>
                      <Input
                        {...field}
                        placeholder="e.g., 3-5 years"
                        className="w-full focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={sequenceDetailsForm.control}
                  name="salary"
                  render={() => (
                    <FormItem>
                      <FormLabel>Salary</FormLabel>
                      <FormControl>
                        <div className="flex w-full gap-2">
                          <Controller
                            name="salary.currency"
                            control={sequenceDetailsForm.control}
                            render={({ field }) => (
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                              >
                                <SelectTrigger className="w-1/6 focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0">
                                  <SelectValue placeholder="USD" />
                                </SelectTrigger>
                                <SelectContent>
                                  {currencyOptions.map((currency) => (
                                    <SelectItem key={currency} value={currency}>
                                      {currency}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                          <Controller
                            name="salary.value"
                            control={sequenceDetailsForm.control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                placeholder="e.g., 5000k"
                                className="w-3/4 focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                              />
                            )}
                          />
                          <Controller
                            name="salary.duration"
                            control={sequenceDetailsForm.control}
                            render={({ field }) => (
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                              >
                                <SelectTrigger className="w-2/6 focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0">
                                  <SelectValue placeholder="Per year" />
                                </SelectTrigger>
                                <SelectContent>
                                  {durationOptions.map((duration) => (
                                    <SelectItem key={duration} value={duration}>
                                      {duration}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={sequenceDetailsForm.control}
                  name="employmentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Employment type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0">
                            <SelectValue placeholder="Select employment type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {employmentType.map((type, index) => (
                            <SelectItem key={index} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={sequenceDetailsForm.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <Input
                        {...field}
                        placeholder="e.g., New York, NY or Remote"
                        className="w-full focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={sequenceDetailsForm.control}
                  name="workSite"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Work site</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0">
                            <SelectValue placeholder="Select work site" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {workSite.map((site, index) => (
                            <SelectItem key={index} value={site}>
                              {site}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={sequenceDetailsForm.control}
                  name="benefits"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Benefits</FormLabel>
                      <FormControl>
                        <InputTags
                          {...field}
                          placeholder="e.g., Health Insurance, 401k"
                          value={
                            field.value
                              ? field.value.map((item) => item.value)
                              : []
                          }
                          onChange={(newValue) =>
                            field.onChange(newValue.map((value) => ({ value })))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button className="w-full !mt-6 bg-sh" type="submit">
                  Next
                </Button>
              </form>
            </Form>
          </>
        </div>
      </div>
    </div>
  );
};
