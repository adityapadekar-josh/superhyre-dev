"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useQuery,
  UseQueryResult,
  useQueryClient,
} from "@tanstack/react-query";
import {
  CloudDownload,
  CloudUpload,
  PencilIcon,
  PlusCircle,
  TrashIcon,
  Copy,
} from "lucide-react";
import { AxiosError } from "axios";
import { useDropzone } from "react-dropzone";
import * as XLSX from "xlsx";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

import { Job } from "@/types/job.types";
import * as JobServices from "@/services/job.services";
import { JobList } from "@/components/dashboard/sequences/JobList";
import { JobDetails } from "@/components/dashboard/sequences/JobDetails";
import { JobListSkeleton } from "@/components/skeletons/JobListSkeleton";
import { JobDetailsSkeleton } from "@/components/skeletons/JobDetailsSkeleton";
import { FormError } from "@/components/common/FormError";
import { InviteCandidatesEmailSchema } from "@/schemas/interview.schemas";
import { InterviewEnum } from "@/lib/enums";
import { useRecoilValue } from "recoil";
import { OrganizationAtom } from "@/atoms/organization.atoms";
import { envConfig } from "@/config/env.config";

export const Sequences = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const organization = useRecoilValue(OrganizationAtom);

  const [isPublishJobPending, startPublishJobTransition] = useTransition();
  const [isUnpublishJobPending, startUnpublishJobTransition] = useTransition();

  const [selectedJob, setSelectedJob] = useState<Job>();
  const [jobLink, setJobLink] = useState("");
  const [isInviteCandidatesDialogOpen, setInviteCandidatesDialogOpen] =
    useState(false);
  const [formError, setFormError] = useState("");
  const [fileEmails, setFileEmails] = useState<string[]>([]);
  const [isFileUploaded, setIsFileUploaded] = useState(false);

  const inviteCandidatesForm = useForm<
    z.infer<typeof InviteCandidatesEmailSchema>
  >({
    resolver: zodResolver(InviteCandidatesEmailSchema),
    mode: "onChange",
  });

  const {
    data: jobs = [],
    error,
    isLoading,
  }: UseQueryResult<Job[], Error> = useQuery({
    queryKey: ["jobs"],
    queryFn: async (): Promise<Job[]> => {
      const { data } = await JobServices.fetchJobs();

      return data.result;
    },
    refetchInterval: 24 * 60 * 60 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  if (error) {
    let errorMessage = "Failed to fetch credits";
    if (error instanceof AxiosError && error.response) {
      errorMessage = error.response.data.message;
    }
    toast.error(errorMessage);
  }

  const updateJobStatus = async (jobId: string, updates: Partial<Job>) => {
    const updatedJobs = jobs.map((job) =>
      job._id === jobId ? { ...job, ...updates } : job,
    );

    if (selectedJob && selectedJob._id === jobId) {
      setSelectedJob((prev) => (prev ? { ...prev, ...updates } : prev));
    }

    await queryClient.setQueryData(["jobs"], updatedJobs);
  };

  const publishJob = async (jobId: string) => {
    startPublishJobTransition(async () => {
      try {
        await JobServices.publishJob(jobId);
        updateJobStatus(jobId, { published: true });

        toast.success("Job published successfully");
      } catch (error) {
        let errorMessage = "Failed to publish job";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  };

  const unpublishJob = async (jobId: string) => {
    startUnpublishJobTransition(async () => {
      try {
        await JobServices.unpublishJob(jobId);
        updateJobStatus(jobId, { published: false });

        toast.success("Job unpublished successfully");
      } catch (error) {
        let errorMessage = "Failed to unpublish job";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  };

  const handleInviteCandidates = async (
    values: z.infer<typeof InviteCandidatesEmailSchema>,
  ) => {
    const formEmails = values.emails
      ? values.emails.split(",").map((email) => email.trim())
      : [];
    const emails = isFileUploaded ? fileEmails : formEmails;

    if (emails.length === 0) {
      setFormError("No Email provided");
      setIsFileUploaded(false);
      setFileEmails([]);
      inviteCandidatesForm.reset();

      return;
    }

    try {
      JobServices.sendJobInterviewInvites(
        selectedJob?._id as string,
        emails ?? [],
        InterviewEnum.VIRTUAL,
      );

      setIsFileUploaded(false);
      setFileEmails([]);
      setFormError("");
      inviteCandidatesForm.reset();
      setInviteCandidatesDialogOpen(false);

      toast.success(
        "Interview invitations are being processed and will be sent shortly",
      );

      await queryClient.refetchQueries({ queryKey: ["credits"] });
    } catch (error) {
      let errorMessage = "Failed to send invites";
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data.message;
      }
      setFormError(errorMessage);
    }
  };

  const handleInviteCandidateDialogClose = () => {
    inviteCandidatesForm.reset();
    setInviteCandidatesDialogOpen(false);
    setIsFileUploaded(false);
    setFileEmails([]);
    setFormError("");
  };

  // `The uploaded CSV file is incorrectly formatted. Please ensure it includes an "email" or "e-mail" column with valid email addresses for each entry.`,
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];

    const reader = new FileReader();

    reader.onload = (e: ProgressEvent<FileReader>) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, {
        header: 1,
      }) as string[][];

      if (jsonData.length === 0) {
        setFormError("Please upload a valid CSV file.");
        setFileEmails([]);
        setIsFileUploaded(false);
        return;
      }

      const headers = jsonData[0];

      const emailColumnIndex = headers.findIndex(
        (header) =>
          header.toLowerCase().includes("email") ||
          header.toLowerCase().includes("e-mail"),
      );

      if (emailColumnIndex === -1) {
        setFormError("No email column found in the CSV file.");
        setFileEmails([]);
        setIsFileUploaded(false);
        return;
      }

      const emails = jsonData
        .slice(1) // Skip header row
        .map((row) => row[emailColumnIndex]?.trim())
        .filter(
          (email): email is string =>
            typeof email === "string" &&
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email),
        );

      if (emails.length === 0) {
        setFormError("No valid email addresses found in the file.");
        setFileEmails([]);
        setIsFileUploaded(false);
      } else {
        setFileEmails(emails);
        setIsFileUploaded(true);
        setFormError("");
        inviteCandidatesForm.reset();
      }
    };

    reader.readAsArrayBuffer(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
      "text/csv": [".csv"],
    },
    multiple: false,
  });

  const processJobLink = () => {
    if (selectedJob?.published && organization) {
      const processedOrganization =
        organization?.name.split(" ").join("_") + "_" + organization._id;
      const processedJobRole = selectedJob.role.split(" ").join("_");

      const jobLink = `${envConfig.clientUrl}/job-posting/${processedOrganization}/${processedJobRole}/${selectedJob._id}`;

      setJobLink(jobLink);
    } else {
      setJobLink("");
    }
  };

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Job link copied successfully");
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("Failed to copy job link");
    }
  };

  useEffect(() => {
    processJobLink();
  }, [selectedJob, organization]);

  useEffect(() => {
    if (jobs) {
      setSelectedJob(jobs[0]);
    }
  }, [jobs]);

  return (
    <>
      <div className="flex flex-1 h-full">
        <div className="basis-1/3 min-w-[390px]  border-r p-[25px]">
          <Button
            variant="dark"
            className="flex gap-3 !py-[10px] w-full mt-[5px] mb-[35px]"
            onClick={() => router.push("/sequences/create")}
          >
            <PlusCircle className="h-5 w-5" />
            Create New Interview
          </Button>
          {isLoading ? (
            <JobListSkeleton />
          ) : (
            <JobList
              jobs={jobs}
              selectedJob={selectedJob}
              setSelectedJob={setSelectedJob}
            />
          )}
        </div>
        <div className="basis-full bg-[#F7F9FB] p-[25px]">
          {isLoading && <JobDetailsSkeleton />}
          {selectedJob && (
            <>
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="flex gap-3 !py-[10px] w-full mt-[5px] mb-[35px]"
                  onClick={() =>
                    router.push(`/sequences/edit/${selectedJob._id}`)
                  }
                >
                  <PencilIcon className="h-5 w-5" />
                  Edit Interview
                </Button>
                <Button
                  variant="outline"
                  className="flex gap-3 !py-[10px] w-full mt-[5px] mb-[35px]"
                  onClick={() => setInviteCandidatesDialogOpen(true)}
                >
                  <PencilIcon className="h-5 w-5" />
                  Invite Candidates
                </Button>

                {selectedJob?.published ? (
                  <Button
                    variant="dark"
                    className="flex gap-3 !py-[10px] w-full mt-[5px] mb-[35px]"
                    onClick={() => unpublishJob(selectedJob?._id as string)}
                    disabled={isUnpublishJobPending}
                  >
                    <CloudDownload className="h-5 w-5" />
                    Unpublish
                  </Button>
                ) : (
                  <Button
                    variant="sh2"
                    className="flex gap-3 !py-[10px] w-full mt-[5px] mb-[35px]"
                    onClick={() => publishJob(selectedJob?._id as string)}
                    disabled={isPublishJobPending}
                  >
                    <CloudUpload className="h-5 w-5" />
                    Publish
                  </Button>
                )}
              </div>
              {selectedJob?.published && jobLink && (
                <div className="copyContainerBgGradient flex items-center space-x-2 w-full mx-auto mb-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-2 rounded-lg border border-indigo-100 shadow-sm">
                  <div className="flex-grow overflow-hidden">
                    <input
                      type="text"
                      value={jobLink}
                      readOnly
                      className="w-full px-4 py-2 text-sm text-gray-700 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-300 ease-in-out"
                    />
                  </div>
                  <Button
                    onClick={() => copyToClipboard(jobLink)}
                    variant="default"
                    size="sm"
                    className="min-w-[40px] h-[40px] transition-all duration-300 ease-in-out bg-sh text-white hover:bg-sh"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              )}
              <JobDetails job={selectedJob} />
            </>
          )}
        </div>
      </div>
      <Dialog
        open={isInviteCandidatesDialogOpen}
        onOpenChange={handleInviteCandidateDialogClose}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-center">Invite Candidates</DialogTitle>
          </DialogHeader>
          <Form {...inviteCandidatesForm}>
            <form
              onSubmit={inviteCandidatesForm.handleSubmit(
                handleInviteCandidates,
              )}
              className="space-y-4"
            >
              {!isFileUploaded && (
                <FormField
                  control={inviteCandidatesForm.control}
                  name="emails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Addresses</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Enter comma-separated email addresses"
                          className="resize-none h-[100px] rounded-r-none focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              {!isFileUploaded && (
                <div
                  {...getRootProps()}
                  className="border-2 border-dashed rounded-md p-4 text-center cursor-pointer"
                >
                  <input {...getInputProps()} />
                  {isDragActive ? (
                    <p>Drop the files here ...</p>
                  ) : (
                    <p>
                      Drag &apos;n&apos; drop an Excel or CSV file here, or
                      click to select files
                    </p>
                  )}
                </div>
              )}
              {isFileUploaded && (
                <div className="bg-gray-100 rounded-lg p-4 mt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-base text-gray-700 font-medium">
                      {fileEmails.length} email
                      {fileEmails.length !== 1 ? "s" : ""} found
                    </p>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        setIsFileUploaded(false);
                        setFileEmails([]);
                      }}
                    >
                      <TrashIcon className="w-4 h-4 mr-2" />
                      Remove File
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    File uploaded successfully. Click &apos;Remove File&apos; to
                    upload a different file or enter emails manually.
                  </p>
                </div>
              )}
              <FormError message={formError} />
              <div className="w-full flex gap-5 mt-8 justify-center">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full !mt-6"
                  onClick={() => handleInviteCandidateDialogClose()}
                >
                  Cancel
                </Button>
                <Button className="w-full !mt-6" variant="sh2" type="submit">
                  Send Invites
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
};
