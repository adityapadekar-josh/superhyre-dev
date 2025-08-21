// import { Button } from "@/components/ui/button";
// import { MailPlus } from "lucide-react";
"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PlusCircle, Trash2, Sparkles } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
// import {
//   customInterviewSchema,
//   CustomInterviewValues,
//   pipelineFormSchema,
// } from "./CreatePipeline";
import React from "react";

const pipelineFormSchema = z.object({
  // Step 1
  stageName: z.string().min(1, "Stage name is required"),
  interviewType: z.string({
    required_error: "Please select an interview type",
  }),
  // Step 2
  questions: z.array(
    z.object({
      question: z.string().min(1, "Question is required"),
      score: z.coerce
        .number()
        .min(0, "Score must be at least 0")
        .max(100, "Score cannot exceed 100"),
    })
  ),
  //   // Step 3
  dataPoints: z.array(
    z.object({
      question: z.string().min(1, "Question is required"),
      answer: z.string().min(1, "Answer is required"),
      useStar: z.boolean().default(false),
    })
  ),
  extraDataPoints: z.array(
    z.object({
      label: z.string().min(1, "Label is required"),
      checked: z.boolean().default(false),
    })
  ),
});

export type PipelineFormValues = z.infer<typeof pipelineFormSchema>;

const CreatePipeline = () => {
  // State Management
  const [currentStep, setCurrentStep] = useState(1);

  const form = useForm<PipelineFormValues>({
    resolver: zodResolver(pipelineFormSchema),
    defaultValues: {
      interviewType: "role-based",
      stageName: "",
      questions: [{ question: "", score: 0 }],
      dataPoints: [{ question: "", answer: "", useStar: false }],
      extraDataPoints: [{ label: "STAR Answers", checked: false }],
    },
    mode: "onChange",
  });

  const handleNext = () => {
    // Define which fields to validate based on current step
    const fieldsToValidate = {
      1: ["stageName", "interviewType"],
      2: ["questions"],
      3: ["dataPoints", "extraDataPoints"],
    }[currentStep];

    // Trigger validation only for the current step's fields
    // Skip eslint validation
    // eslint-disable-next-line
    form.trigger(fieldsToValidate as any).then((isValid) => {
      if (isValid) {
        if (currentStep < 3) {
          setCurrentStep((prevStep) => prevStep + 1);
        } else {
          form.handleSubmit((data) => {
            console.log("Form submitted with data:", data);
            // Add form submission logic here
          })();
        }
      } else {
        toast.error("Please fill out all required fields.");
      }
    });
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prevStep) => prevStep - 1);
    }
  };

  // Field Array Handlers
  const {
    fields: questionFields,
    append: appendQuestion,
    remove: removeQuestion,
  } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  const {
    fields: dataFields,
    append: appendDataPoint,
    remove: removeDataPoint,
  } = useFieldArray({
    control: form.control,
    name: "dataPoints",
  });

  function onSubmit(values: z.infer<typeof pipelineFormSchema>) {
    // Do something with the form values.
    console.log(values);
  }

  // Header Text Generator
  const getHeaderText = () => {
    switch (currentStep) {
      case 1:
        return {
          title: "Select Interview Type",
          subtitle:
            "Choose and customize pipeline for a seamless interview process",
        };
      case 2:
        return {
          title: "Interview Questions",
          subtitle:
            "Add as many questions as you need to tailor your interview process",
        };
      case 3:
        return {
          title: "Data Collection Points",
          subtitle: "Add data collection points to gather relevant information",
        };
      default:
        return { title: "", subtitle: "" };
    }
  };

  const { title, subtitle } = getHeaderText();
  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="card bg-white rounded-lg border p-4 md:p-[30px] font-satoshi min-h-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-3 items-start w-full mb-6">
          <div>
            <h1 className="text-3xl leading-none mb-1 font-bold">{title}</h1>
            <p className="text-lg font-[400] text-muted-foreground">
              {subtitle}
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`w-2.5 h-2.5 rounded-full ${
                  currentStep >= step ? "bg-primary" : "bg-gray-200"
                }`}
              />
            ))}
            <span className="text-sm text-muted-foreground ml-2">
              {currentStep} of 3 steps
            </span>
          </div>
        </div>

        {/* Form */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 h-full flex flex-col justify-between min-h-[calc(100vh-324px)]"
          >
            <div>
              {/* Step 1 */}
              {currentStep == 1 && (
                <>
                  <FormField
                    control={form.control}
                    name="stageName"
                    render={({ field }) => (
                      <FormItem className="mb-6 max-w-[400px]">
                        <FormLabel>Stage Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter stage name" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="interviewType"
                    render={({ field }) => (
                      <FormItem className="space-y-4">
                        <FormControl>
                          <RadioGroup
                            onValueChange={(value) => {
                              field.onChange(value);
                              console.log("Selected value:", value);
                            }}
                            defaultValue={field.value}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                          >
                            <div className="relative">
                              <RadioGroupItem
                                value="role-based"
                                id="role-based"
                                className="peer sr-only"
                              />
                              <label
                                htmlFor="role-based"
                                className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-[#F7F9FB] p-4 hover:bg-[#F7F9FB] hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer min-h-[200px]"
                              >
                                <h3 className="text-xl font-semibold text-center">
                                  Role-Based Interview
                                </h3>
                              </label>
                            </div>

                            <div className="relative">
                              <RadioGroupItem
                                value="coding"
                                id="coding"
                                className="peer sr-only"
                              />
                              <label
                                htmlFor="coding"
                                className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-[#F7F9FB] p-4 hover:bg-[#F7F9FB] hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer min-h-[200px]"
                              >
                                <h3 className="text-xl font-semibold text-center">
                                  Coding Assessment
                                </h3>
                              </label>
                            </div>

                            <div className="relative">
                              <RadioGroupItem
                                value="behavioural"
                                id="behavioural"
                                className="peer sr-only"
                              />
                              <label
                                htmlFor="behavioural"
                                className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-[#F7F9FB] p-4 hover:bg-[#F7F9FB] hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer min-h-[200px]"
                              >
                                <h3 className="text-xl font-semibold text-center">
                                  Behavioural Interview
                                </h3>
                              </label>
                            </div>

                            <div className="relative">
                              <RadioGroupItem
                                value="resume"
                                id="resume"
                                className="peer sr-only"
                              />
                              <label
                                htmlFor="resume"
                                className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-[#F7F9FB] p-4 hover:bg-[#F7F9FB] hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer min-h-[200px]"
                              >
                                <h3 className="text-xl font-semibold text-center">
                                  Resume Walkthrough
                                </h3>
                              </label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              {/* Step 2 */}
              {currentStep == 2 && (
                <>
                  {questionFields.map((field, index) => (
                    <>
                      <div className="mb-2">Question {index + 1}</div>
                      <div
                        key={field.id}
                        className="flex items-start gap-4 mb-4"
                      >
                        <div className="flex-1">
                          <FormField
                            control={form.control}
                            name={`questions.${index}.question`}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <div className="relative">
                                    <Input
                                      placeholder={`Question ${index + 1}`}
                                      {...field}
                                      className="pr-24 !overflow-hidden"
                                    />
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      className="absolute text-white bg-[#0A0E24] flex items-center gap-1 h-full right-0 top-0 !rounded-none px-5 !rounded-r-[10px]"
                                    >
                                      <Sparkles className="h-4 w-4" />
                                      <span>AI</span>
                                    </Button>
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="w-24">
                          <FormField
                            control={form.control}
                            name={`questions.${index}.score`}
                            render={({ field: { onChange, ...field } }) => (
                              <FormItem>
                                <FormControl>
                                  <div className="relative">
                                    <Input
                                      {...field}
                                      onChange={(e) =>
                                        onChange(e.target.valueAsNumber)
                                      }
                                      type="number"
                                      min="0"
                                      max="100"
                                      className="pr-8"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                      %
                                    </span>
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        {questionFields.length > 1 &&
                        index !== questionFields.length - 1 ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => removeQuestion(index)}
                            className=" size-[50px]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        ) : index === questionFields.length - 1 ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              appendQuestion({ question: "", score: 0 })
                            }
                            className=" size-[50px]"
                          >
                            <PlusCircle className="h-4 w-4" />
                          </Button>
                        ) : null}
                      </div>
                    </>
                  ))}
                </>
              )}

              {currentStep == 3 && (
                <>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="card space-y-4 bg-white rounded-lg border p-4 md:p-[30px] font-satoshi">
                      {dataFields.map((field, index) => (
                        <div key={field.id} className="flex items-start gap-4">
                          <div className="w-full space-y-2">
                            <div className="flex-1 w-full">
                              <FormField
                                control={form.control}
                                name={`dataPoints.${index}.question`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input
                                        placeholder="Enter question"
                                        {...field}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                            <div className="flex-1 w-full">
                              <FormField
                                control={form.control}
                                name={`dataPoints.${index}.answer`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input
                                        placeholder="Enter answer"
                                        {...field}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                          </div>

                          {dataFields.length > 1 &&
                          index !== dataFields.length - 1 ? (
                            <Button
                              type="button"
                              size="icon"
                              className="h-[108px] min-w-[70px]  bg-[#F7F9FB] border"
                              onClick={() => removeDataPoint(index)}
                            >
                              <Trash2 className="h-4 w-4 !text-black" />
                            </Button>
                          ) : index === dataFields.length - 1 ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                appendDataPoint({
                                  question: "",
                                  answer: "",
                                  useStar: false,
                                })
                              }
                              className="h-[108px] min-w-[70px]  bg-[#F7F9FB] border"
                            >
                              <PlusCircle className="h-4 w-4" />
                            </Button>
                          ) : null}
                        </div>
                      ))}
                    </div>
                    <div className="card bg-white rounded-lg border p-4 md:p-[30px] font-satoshi">
                      <h2 className="text-xl font-bold mb-4">
                        More Data Points
                      </h2>
                      {form.watch("extraDataPoints").map((field, index) => (
                        <FormField
                          key={index}
                          control={form.control}
                          name={`extraDataPoints.${index}.checked`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <div className="inline-flex items-center space-x-2 bg-background border rounded-[10px] p-3">
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    id={`extra-${index}`}
                                  />
                                  <label
                                    htmlFor={`extra-${index}`}
                                    className="text-sm font-medium leading-none"
                                  >
                                    {form.watch(
                                      `extraDataPoints.${index}.label`
                                    )}
                                  </label>
                                </div>
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end gap-4">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  className="lg:w-[180px]"
                  onClick={handleBack}
                >
                  Back
                </Button>
              )}
              <Button
                type="button"
                onClick={handleNext}
                className="lg:w-[180px]"
              >
                {currentStep == 3 ? "Submit" : "Next"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CreatePipeline;
