"use client";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table/data-table";
import { Input } from "@/components/ui/input";
import { Filter, Plus, Search } from "lucide-react";
import React, { useState } from "react";
import { columns } from "./columns";
import { Job } from "./columns";

const data: Job[] = [
  {
    id: "1",
    title: "UI/UX Designer",
    type: "Fresher",
    status: "Published",
    invited: 60,
    applied: 40,
    completed: 40,
    lastUpdated: "Nov 22, 2024",
  },
  {
    id: "2",
    title: "Project Manager",
    type: "Full time",
    status: "Archives",
    invited: 50,
    applied: 35,
    completed: 30,
    lastUpdated: "Nov 04, 2024",
  },
  {
    id: "3",
    title: "Software Engineer",
    type: "Full time",
    status: "Draft",
    invited: 60,
    applied: 40,
    completed: 40,
    lastUpdated: "Nov 01, 2024",
  },
  {
    id: "4",
    title: "Project Manager",
    type: "Full time",
    status: "Archives",
    invited: 50,
    applied: 35,
    completed: 30,
    lastUpdated: "Nov 04, 2024",
  },
  {
    id: "5",
    title: "Software Engineer",
    type: "Full time",
    status: "Draft",
    invited: 60,
    applied: 40,
    completed: 40,
    lastUpdated: "Nov 01, 2024",
  },
  {
    id: "6",
    title: "Project Manager",
    type: "Full time",
    status: "Archives",
    invited: 50,
    applied: 35,
    completed: 30,
    lastUpdated: "Nov 04, 2024",
  },
  {
    id: "7",
    title: "Software Engineer",
    type: "Full time",
    status: "Draft",
    invited: 60,
    applied: 40,
    completed: 40,
    lastUpdated: "Nov 01, 2024",
  },
  {
    id: "8",
    title: "Project Manager",
    type: "Full time",
    status: "Archives",
    invited: 50,
    applied: 35,
    completed: 30,
    lastUpdated: "Nov 04, 2024",
  },
  {
    id: "9",
    title: "Software Engineer",
    type: "Full time",
    status: "Draft",
    invited: 60,
    applied: 40,
    completed: 40,
    lastUpdated: "Nov 01, 2024",
  },
];

const JobsTable = () => {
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
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <div className="card bg-white rounded-lg border  p-[30px] font-satoshi ">
        <div className="flex justify-between items-center w-full">
          <div>
            <h1 className="text-3xl leading-none mb-1 font-bold">Jobs</h1>
            <p className="text-lg font-[400] text-muted-foreground">
              Manage your jobs here
            </p>
          </div>
          <Button variant="dark">
            <Plus className="mr-1 h-5 w-5" /> New Job
          </Button>
        </div>

        <div className="table-toolbar mt-[30px] flex justify-between items-center gap-[10px] flex-wrap">
          <div className="relative flex-1 bg-background max-w-[350px] border-[#08092226] rounded-[8px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              type="search"
              placeholder="Search"
              className="pl-10 pr-4 w-full focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
            />
          </div>

          <Button size="icon" variant="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-[30px] [&_td]:text-base [&_th]:text-base">
          <DataTable columns={columns} data={data} pagination={pagination} />
        </div>
      </div>
    </div>
  );
};

export default JobsTable;
