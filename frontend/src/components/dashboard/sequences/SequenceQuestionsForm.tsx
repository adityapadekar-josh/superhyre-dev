"use client";

import { Dispatch, SetStateAction, useTransition } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { MinusCircle, PlusCircle, Sparkles } from "lucide-react";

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
import { toast } from "sonner";

import {
  SequenceDetailsFormSchema,
  SequenceQuestionsSchema,
} from "@/schemas/job.schemas";
import * as JobServices from "@/services/job.services";
import { AxiosError } from "axios";

interface Props {
  isEdit?: boolean;
  jobDetails: z.infer<typeof SequenceDetailsFormSchema> | undefined;
  jobQuestions: z.infer<typeof SequenceQuestionsSchema> | undefined;
  setStep: Dispatch<SetStateAction<string>>;
  setJobQuestions: Dispatch<
    SetStateAction<z.infer<typeof SequenceQuestionsSchema> | undefined>
  >;
}

export const SequenceQuestionsForm = ({
  isEdit,
  jobDetails,
  jobQuestions,
  setStep,
  setJobQuestions,
}: Props) => {
  const [isGenerateQuestionPending, startGenerateQuestionTransition] =
    useTransition();

  const questionsForm = useForm<z.infer<typeof SequenceQuestionsSchema>>({
    resolver: zodResolver(SequenceQuestionsSchema),
    defaultValues: {
      questions:
        jobQuestions?.questions || jobQuestions?.questions?.length === 0
          ? jobQuestions?.questions
          : [{ value: "" }],
    },
    mode: "onChange",
  });

  const questionsFormFieldArray = useFieldArray({
    name: "questions",
    control: questionsForm.control,
  });

  const questions = questionsForm.watch("questions", []);

  const addQuestion = () => {
    questionsFormFieldArray.append({ value: "" });
  };

  const generateQuestionWithAi = async (index: number) => {
    startGenerateQuestionTransition(async () => {
      try {
        const { data } = await JobServices.generateQuestionWithAi(
          jobDetails?.role as string,
          jobDetails?.jobDescription as string,
          jobDetails?.requiredExperience as string
        );

        questionsForm.setValue(`questions.${index}.value`, data.result);
      } catch (error) {
        let errorMessage = "Error generating question";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  };

  const nextStep = (values: z.infer<typeof SequenceQuestionsSchema>) => {
    setJobQuestions(values);
    setStep("step3");
  };

  const goBack = () => {
    setJobQuestions(questionsForm.getValues());
    setStep("step1");
  };

  return (
    <div className="basis-full p-[25px]">
      <div className="flex w-full h-full justify-center  pb-[80px] ">
        <div className="content pl-[7vw] pr-[80px] pt-[7vh] w-[630px] max-w-full">
          <div className="text-3xl text-center f-satoshi font-[500]  mb-6">
            {isEdit ? "Edit" : "Add"} Questions
          </div>

          <Form {...questionsForm}>
            <form
              onSubmit={questionsForm.handleSubmit(nextStep)}
              className="space-y-4"
            >
              {questionsFormFieldArray.fields.map((field, index) => (
                <FormField
                  control={questionsForm.control}
                  key={field.id}
                  name={`questions.${index}.value`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        Question {index + 1}
                        <Button
                          type="button"
                          variant="link"
                          className="p-0"
                          onClick={() => questionsFormFieldArray.remove(index)}
                        >
                          <MinusCircle color="#e8414f" size={18} />
                        </Button>
                      </FormLabel>
                      <div className="flex w-full">
                        <FormControl>
                          <div className="w-full">
                            <Textarea
                              {...field}
                              placeholder={`Enter question ${
                                index + 1
                              } here...`}
                              className="resize-none h-[100px] rounded-r-none focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                            />
                          </div>
                        </FormControl>
                        <Button
                          variant="outline"
                          type="button"
                          onClick={() => generateQuestionWithAi(index)}
                          className="w-[100px] h-[100px] rounded-l-none border border-l-0 bg-gray-50 focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                          disabled={isGenerateQuestionPending}
                        >
                          <Sparkles size={18} className="mr-2 text-sh" />
                          AI
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

              {(questions?.length ?? 0) < 50 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={addQuestion}
                  disabled={isGenerateQuestionPending}
                >
                  <PlusCircle size={18} className="mr-1" />
                  Add Question
                </Button>
              )}
              <div className="flex gap-5 mt-8 justify-center max-w-[550px]">
                <Button
                  onClick={goBack}
                  className="w-full !mt-6"
                  disabled={isGenerateQuestionPending}
                >
                  Go Back
                </Button>
                <Button
                  type="submit"
                  className="w-full !mt-6 bg-sh"
                  disabled={isGenerateQuestionPending}
                >
                  Next
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};
