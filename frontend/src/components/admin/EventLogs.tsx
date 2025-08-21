"use client";

import { useEffect, useState } from "react";
import {
  QueryKey,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

import { DataTable } from "@/components/ui/data-table/data-table";
import * as AdminServices from "@/services/admin.services";
import { EventLog } from "@/types/admin.types";
import { PaginatedResult } from "@/types/general.types";
import { eventLogTableColumns } from "./table/EventLogTableColumns";
import { useDebounce } from "@/hooks/use-debounce";

export const EventLogs = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOption, setFilterOption] = useState("logStatement");
  const [paginationData, setPaginationData] = useState({
    currentPage: 0,
    totalPages: 0,
    totalItems: 0,
  });

  const debouncedSearchTerm = useDebounce(searchTerm, 300, () => {
    setPaginationData((prev) => ({
      ...prev,
      currentPage: 1,
    }));
  });
  const queryKey: QueryKey = ["eventLogs", paginationData, debouncedSearchTerm];

  const {
    data: eventLogs,
    error,
    isLoading,
  }: UseQueryResult<PaginatedResult<EventLog>, Error> = useQuery({
    queryKey,
    queryFn: async () => {
      await queryClient.cancelQueries({
        predicate: (query) =>
          query.queryKey[0] === "eventLogs" &&
          JSON.stringify(query.queryKey) !== JSON.stringify(queryKey),
      });

      const { data } = await AdminServices.fetchEventLogs(
        paginationData.currentPage !== 0 ? paginationData.currentPage : 1,
        debouncedSearchTerm,
        filterOption,
      );

      return data.result;
    },
    refetchInterval: 20 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  if (error) {
    let errorMessage = "Failed to fetch event logs";
    if (error instanceof AxiosError && error.response) {
      errorMessage = error.response.data.message;
    }
    toast.error(errorMessage);
  }

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleFilterChange = (value: string) => {
    setFilterOption(value);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilterOption("logStatement");
    setPaginationData((prev) => ({
      ...prev,
      currentPage: 1,
    }));
  };

  const getCanPreviousPage = () => paginationData.currentPage > 1;

  const getCanNextPage = () =>
    paginationData.currentPage < paginationData.totalPages;

  const setPageIndex = (pageIndex: number) => {
    setPaginationData((prev) => ({ ...prev, currentPage: pageIndex }));
  };

  const previousPage = () => {
    if (!getCanPreviousPage()) return;

    setPaginationData((prev) => ({
      ...prev,
      currentPage: prev.currentPage - 1,
    }));
  };

  const nextPage = () => {
    if (!getCanNextPage()) return;

    setPaginationData((prev) => ({
      ...prev,
      currentPage: prev.currentPage + 1,
    }));
  };

  useEffect(() => {
    if (eventLogs) {
      setPaginationData({
        currentPage: eventLogs.currentPage,
        totalPages: eventLogs.totalPages,
        totalItems: eventLogs.totalItems,
      });
    }
  }, [eventLogs]);
  
  return (
    <div className="basis-full bg-[#FFF] p-[25px]">
      <div className="mb-6 flex flex-col space-y-4 md:flex-row md:items-center md:space-x-4 md:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="Search"
            className="pl-10 pr-4 w-full focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        <Select value={filterOption} onValueChange={handleFilterChange}>
          <SelectTrigger className="w-full h-10 md:w-[200px] focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0">
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="logStatement">Log</SelectItem>
            <SelectItem value="location">Location</SelectItem>
            <SelectItem value="status">Status</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          className="h-10 text-sm"
          onClick={clearFilters}
        >
          Clear
        </Button>
      </div>
      <DataTable
        columns={eventLogTableColumns}
        data={eventLogs?.data || []}
        pagination={{
          ...paginationData,
          setPageIndex,
          previousPage,
          nextPage,
          getCanPreviousPage,
          getCanNextPage,
        }}
        loading={isLoading}
      />
    </div>
  );
};
