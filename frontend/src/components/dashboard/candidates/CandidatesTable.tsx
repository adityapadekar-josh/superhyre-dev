"use client";

import { DataTable } from "@/components/ui/data-table/data-table";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { columns } from "./columns";
import { Candidate } from "./columns";
import { scoreColumns } from "./score-columns";
import { CandidateScore } from "./score-columns";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const data: Candidate[] = [
  {
    id: "1",
    name: "Shivam Patel",
    email: "shivampatel@gmail.com",
    pipelineStage: [
      { stage: 1, status: "completed" },
      { stage: 2, status: "current" },
      { stage: 3, status: "pending" },
      { stage: 4, status: "pending" },
    ],
    applicationDate: "Nov 22, 2024",
  },
  {
    id: "2",
    name: "Emily Johnson",
    email: "emily@gmail.com",
    pipelineStage: [
      { stage: 1, status: "completed" },
      { stage: 2, status: "completed" },
      { stage: 3, status: "current" },
      { stage: 4, status: "pending" },
    ],
    applicationDate: "Nov 20, 2024",
  },
  {
    id: "3",
    name: "Mrudul Chavan",
    email: "mrudulc@gmail.com",
    pipelineStage: [
      { stage: 1, status: "current" },
      { stage: 2, status: "pending" },
      { stage: 3, status: "pending" },
      { stage: 4, status: "pending" },
    ],
    applicationDate: "Nov 10, 2024",
  },
  {
    id: "4",
    name: "Shivam Patel",
    email: "shivampatel@gmail.com",
    pipelineStage: [
      { stage: 1, status: "completed" },
      { stage: 2, status: "completed" },
      { stage: 3, status: "completed" },
      { stage: 4, status: "completed" },
    ],
    applicationDate: "Oct 22, 2024",
  },
  {
    id: "5",
    name: "Shivam Patel",
    email: "shivampatel@gmail.com",
    pipelineStage: [
      { stage: 1, status: "completed" },
      { stage: 2, status: "current" },
      { stage: 3, status: "pending" },
      { stage: 4, status: "pending" },
    ],
    applicationDate: "Oct 17, 2024",
  },
];

const scoreData: CandidateScore[] = [
  {
    id: "1",
    name: "Shivam Patel",
    email: "shivampatel@gmail.com",
    score: 85,
    applicationDate: "Nov 22, 2024",
  },
  {
    id: "2",
    name: "Emily Johnson",
    email: "emily@gmail.com",
    score: 72,
    applicationDate: "Nov 20, 2024",
  },
  {
    id: "3",
    name: "Mrudul Chavan",
    email: "mrudulc@gmail.com",
    score: 45,
    applicationDate: "Nov 10, 2024",
  },
  {
    id: "4",
    name: "Shivam Patel",
    email: "shivampatel@gmail.com",
    score: 18,
    applicationDate: "Oct 22, 2024",
  },
  {
    id: "5",
    name: "Shivam Patel",
    email: "shivampatel@gmail.com",
    score: 68,
    applicationDate: "Oct 17, 2024",
  },
];

const CandidatesTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  const pagination = {
    currentPage,
    totalPages,
    totalItems,
    setPageIndex: (pageIndex: number) => setCurrentPage(pageIndex + 1),
    previousPage: () => setCurrentPage((prev) => Math.max(1, prev - 1)),
    nextPage: () => setCurrentPage((prev) => Math.min(totalPages, prev + 1)),
    getCanNextPage: () => currentPage < totalPages,
    getCanPreviousPage: () => currentPage > 1,
  };

  return (
    <div className="w-full">
      <Tabs defaultValue="all">
        <div className="table-toolbar mt-[30px] flex justify-between items-center gap-[10px] flex-wrap">
          <div className="relative flex-1 bg-background max-w-[350px] border-[#08092226] rounded-[8px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              type="search"
              placeholder="Search for candidates"
              className="pl-10 h-[36px] pr-4 w-full focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
            />
          </div>

          <div className="flex items-center gap-2">
            <TabsList className="grid w-full grid-cols-4 bg-[#F7F9FB]  ">
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-[#E8ECF0]"
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value="stage1"
                className="data-[state=active]:bg-[#E8ECF0]"
              >
                Stage 1
              </TabsTrigger>
              <TabsTrigger
                value="stage2"
                className="data-[state=active]:bg-[#E8ECF0]"
              >
                Stage 2
              </TabsTrigger>
              <TabsTrigger
                value="stage3"
                className="data-[state=active]:bg-[#E8ECF0]"
              >
                Stage 3
              </TabsTrigger>
            </TabsList>

            <Select defaultValue="all">
              <SelectTrigger className="w-[150px] p-2 h-[36px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-[30px] [&_td]:text-base [&_th]:text-base w-full">
          <TabsContent value="all">
            <DataTable columns={columns} data={data} pagination={pagination} />
          </TabsContent>
          <TabsContent value="stage1">
            <DataTable
              columns={scoreColumns}
              data={scoreData}
              pagination={pagination}
            />
          </TabsContent>
          <TabsContent value="stage2">
            <DataTable
              columns={scoreColumns}
              data={scoreData}
              pagination={pagination}
            />
          </TabsContent>
          <TabsContent value="stage3">
            <DataTable
              columns={scoreColumns}
              data={scoreData}
              pagination={pagination}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default CandidatesTable;
