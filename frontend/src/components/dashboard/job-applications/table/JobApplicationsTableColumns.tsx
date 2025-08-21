// "use client";

// import { ColumnDef } from "@tanstack/react-table";

// import { Job, JobApplication } from "@/types/job.types";
// import Link from "next/link";

// export const jobApplicationsTableColumns: ColumnDef<JobApplication>[] = [
//   {
//     id: "name",
//     header: "Name",
//     accessorKey: "candidateName",
//   },
//   {
//     id: "email",
//     header: "Email",
//     accessorKey: "candidateEmail",
//   },
//   {
//     id: "phoneNumber",
//     header: "Phone Number",
//     accessorKey: "phoneNumber",
//   },
//   {
//     id: "resumeLink",
//     header: "Resume Link",
//     cell: ({ row }) => {
//       const resumeLink = row.original.resumeLink;
//       return (
//         <Link
//           href={resumeLink}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-blue-600 hover:underline"
//         >
//           {resumeLink.slice(0, 15) + "..."}
//         </Link>
//       );
//     },
//   },
//   {
//     id: "jobRole",
//     header: "Job Role",
//     cell: ({ row }) => {
//       const job = row.original.job as Job;
//       return <div>{job.role ?? "Job Role"}</div>;
//     },
//   },
// ];
"use client";
import { ColumnDef } from "@tanstack/react-table";
import { JobApplication } from "@/types/job.types";
import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { FileText, Phone, Calendar } from "lucide-react";

export const jobApplicationsTableColumns: ColumnDef<JobApplication>[] = [
  {
    id: "candidate",
    header: "Candidate",
    cell: ({ row }) => {
      const { candidateName, candidateEmail } = row.original;
      return (
        <div className="flex items-center space-x-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback>{candidateName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{candidateName}</div>
            <div className="text-sm text-gray-500">{candidateEmail}</div>
          </div>
        </div>
      );
    },
  },
  {
    id: "phoneNumber",
    header: "Phone",
    accessorKey: "phoneNumber",
    cell: ({ row }) => (
      <div className="flex items-center space-x-2">
        <Phone size={16} className="text-gray-400" />
        <span>{row.original.phoneNumber}</span>
      </div>
    ),
  },
  {
    id: "resumeLink",
    header: "Resume",
    cell: ({ row }) => {
      const resumeLink = row.original.resumeLink;
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Link
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-blue-600 hover:underline"
              >
                <FileText size={16} />
                <span>View Resume</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p>{resumeLink}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    id: "appliedDate",
    header: "Applied On",
    accessorKey: "createdAt",
    cell: ({ row }) => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <div className="flex items-center space-x-2">
              <Calendar size={16} className="text-gray-400" />
              <span>
                {new Date(row.original.createdAt).toLocaleDateString()}
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{new Date(row.original.createdAt).toLocaleString()}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  },
];
/**


 */
