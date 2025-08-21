"use client";

import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Briefcase,
  CheckCircle2,
  CircleDollarSign,
  Frown,
  MapPin,
  RefreshCw,
  Trophy,
  User,
} from "lucide-react";
// import PhoneInput from "react-phone-number-input";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { Separator } from "@/components/ui/separator";
import { JobApplicationSchema } from "@/schemas/job.schemas";
import * as JobServices from "@/services/job.services";
import { Organization } from "@/types/organization.types";
import { Job } from "@/types/job.types";
import { AxiosError } from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JobPostingDetailsSkeleton } from "@/components/skeletons/JobPostingDetailsSkeleton";
import { FormError } from "@/components/common/FormError";
import { toast } from "sonner";

type JobPostingDetailsProps = {
  company: string;
  role: string;
  id: string;
};

export const JobPostingDetails = ({
  company,
  role,
  id,
}: JobPostingDetailsProps) => {
  const [isJobApplicationPending, startJobApplicationTransition] =
    useTransition();

  const [isApplyForm, setApplyForm] = useState(false);
  const [organization, setOrganization] = useState<Organization>();
  const [job, setJob] = useState<Job>();
  const [isJobLoading, setJobLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const jobApplicationForm = useForm<z.infer<typeof JobApplicationSchema>>({
    resolver: zodResolver(JobApplicationSchema),
    defaultValues: {
      candidateName: "",
      candidateEmail: "",
      phoneNumber: "",
      resumeLink: "",
      coverLetter: "",
    },
  });

  const fetchJob = async () => {
    try {
      const { data } = await JobServices.fetchPublishedJob(company, role, id);

      setOrganization(data.result.organization);
      setJob(data.result.job);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
    } finally {
      setJobLoading(false);
    }
  };

  const handleApplyForJob = async (
    values: z.infer<typeof JobApplicationSchema>,
  ) => {
    startJobApplicationTransition(async () => {
      try {
        console.log(values);
        // await JobServices.applyForJob(
        //   id,
        //   values.candidateName,
        //   values.candidateEmail,
        //   values.phoneNumber,
        //   values.resumeLink,
        //   values.coverLetter,
        // );

        // jobApplicationForm.reset();
        setApplyForm(false);
        toast.success("Your application has been submitted successfully");
      } catch (error) {
        let errorMessage = "Something went wrong. Please try again";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        setErrorMessage(errorMessage);
      }
    });
  };

  useEffect(() => {
    fetchJob();
  }, []);

  if (isJobLoading) {
    return <JobPostingDetailsSkeleton />;
  }

  if (!isJobLoading && (!job || !organization)) {
    return (
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-6 md:p-10 min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto bg-red-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-4">
              <Frown className="h-8 w-8 text-red-500" />
            </div>
            <CardTitle className="text-2xl font-bold">
              Oops! Something went wrong
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <div className="flex">
                <div className="flex-shrink-0">
                  <RefreshCw className="h-5 w-5 text-blue-500" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    Try refreshing the page or check back later.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-6 md:p-10 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="bg-black text-white text-3xl h-20 w-20 rounded-xl flex justify-center items-center mr-6 font-bold">
              {organization?.shortCode}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                {job?.role}
              </h1>
              <p className="text-xl text-gray-600">{organization?.name}</p>
            </div>
          </div>
          {!isApplyForm && (
            <Button
              variant="dark"
              onClick={() => setApplyForm(true)}
              className="w-full md:w-auto"
            >
              Apply Now
            </Button>
          )}
        </div>

        {!isApplyForm ? (
          <>
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">Job Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {job?.jobDescription}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Company Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {organization?.description}
                </p>
              </section>

              <Separator className="my-8" />

              <section>
                <h2 className="text-2xl font-bold mb-6">
                  Additional Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: CircleDollarSign,
                      label: "Salary",
                      value: `${job?.salary.currency} ${job?.salary.value} ${job?.salary.duration}`,
                    },
                    { icon: MapPin, label: "Location", value: job?.location },
                    {
                      icon: User,
                      label: "Role Type",
                      value: job?.employmentType,
                    },
                    {
                      icon: Briefcase,
                      label: "Work Site",
                      value: job?.workSite,
                    },
                    {
                      icon: Trophy,
                      label: "Experience Required",
                      value: job?.requiredExperience,
                    },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center space-x-3">
                      <Icon className="text-purple-600 w-6 h-6" />
                      <div>
                        <span className="font-semibold text-gray-700">
                          {label}:
                        </span>
                        <span className="ml-2 text-gray-600">{value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Benefits</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {job?.benefits?.map((benefit) => (
                  <div key={benefit} className="flex items-center space-x-3">
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Apply for this Position</h2>
            <Form {...jobApplicationForm}>
              <form
                onSubmit={jobApplicationForm.handleSubmit(handleApplyForJob)}
                className="space-y-6"
              >
                <FormField
                  control={jobApplicationForm.control}
                  name="candidateName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          placeholder="John Doe"
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={jobApplicationForm.control}
                  name="candidateEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Email</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="john@example.com"
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* <FormField
                  name="phoneNumber"
                  control={jobApplicationForm.control}
                  rules={{
                    validate: (value) => {
                      const digitsOnly = value?.replace(/\D/g, "");
                      return (
                        digitsOnly.length <= 10 ||
                        "Please enter a valid phone number"
                      );
                    },
                  }}
                  render={({
                    field: { onChange, value },
                    fieldState: { error },
                  }) => (
                    <>
                      <PhoneInput
                        value={value}
                        onChange={onChange}
                        defaultCountry="US"
                        id="phone-input"
              
                      />
                      {error && (
                        <p className="text-sm font-medium text-destructive">
                          {error.message}
                        </p>
                      )}
                    </>
                  )}
                /> */}
                <FormField
                  control={jobApplicationForm.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={jobApplicationForm.control}
                  name="resumeLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">
                        Resume Link
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="url"
                          placeholder="https://example.com/my-resume.pdf"
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={jobApplicationForm.control}
                  name="coverLetter"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">
                        Cover Letter
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={6}
                          placeholder="Tell us why you're interested in this position..."
                          className="w-full p-3 border border-gray-300 rounded-md focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormError message={errorMessage} />
                <div className="flex justify-end space-x-4 pt-6">
                  <Button
                    type="button"
                    onClick={() => setApplyForm(false)}
                    variant="dark"
                    disabled={isJobApplicationPending}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="sh2"
                    isLoading={isJobApplicationPending}
                  >
                    Submit Application
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        )}
      </div>
    </div>
  );
};
