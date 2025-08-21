"use client";

import { DataTable } from "@/components/ui/data-table/data-table";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Briefcase,
  CircleDollarSign,
  MapPin,
  Search,
  Trophy,
  User,
} from "lucide-react";

import { JobReportsTableColumns } from "@/components/dashboard/reports/table/JobReportsTableColumns";
import * as JobServices from "@/services/job.services";
import * as ReportServices from "@/services/report.services";
import { useEffect, useState } from "react";
import { Job } from "@/types/job.types";
import { JobDetailCardSkeleton } from "@/components/skeletons/JobDetailCardSkeleton";
import { AxiosError } from "axios";
import { toast } from "sonner";
import {
  QueryKey,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from "@tanstack/react-query";
import { JobReportsList } from "@/types/report.types";
import { useDebounce } from "@/hooks/use-debounce";
import { InterviewDecisionEnum } from "@/lib/enums";
import { PaginatedResult } from "@/types/general.types";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

type SearchBarProps = {
  searchTerm: string;
  handleSearch: (
    event: React.ChangeEvent<HTMLInputElement>,
    decision: InterviewDecisionEnum,
  ) => void;
  filterOption: string;
  handleFilter: (value: string, decision: InterviewDecisionEnum) => void;
  clearFilter: (decision: InterviewDecisionEnum) => void;
  decision: InterviewDecisionEnum;
};

const SearchBar = ({
  searchTerm,
  handleSearch,
  filterOption,
  handleFilter,
  clearFilter,
  decision,
}: SearchBarProps) => (
  <div className="mb-6 flex flex-col space-y-4 md:flex-row md:items-center md:space-x-4 md:space-y-0">
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      <Input
        type="search"
        placeholder="Search"
        className="pl-10 pr-4 w-full focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
        value={searchTerm}
        onChange={(e) => handleSearch(e, decision)}
      />
    </div>
    <Select
      value={filterOption}
      onValueChange={(value: string) => handleFilter(value, decision)}
    >
      <SelectTrigger className="w-full h-10 md:w-[200px] focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0">
        <SelectValue placeholder="Filter" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="candidateName">Name</SelectItem>
        <SelectItem value="candidateEmail">Email</SelectItem>
      </SelectContent>
    </Select>
    <Button
      variant="outline"
      className="h-10 text-sm"
      onClick={() => clearFilter(decision)}
    >
      Clear
    </Button>
  </div>
);

type JobReportsProps = {
  id: string;
};

export const JobReports = ({ id }: JobReportsProps) => {
  const queryClient = useQueryClient();
  const [job, setJob] = useState<Job>();
  const [isFetchJobPending, setIsFetchJobPending] = useState(true);
  const [prospectsSearchTerm, setProspectsSearchTerm] = useState("");
  const [shortlistedSearchTerm, setShortlistedSearchTerm] = useState("");
  const [rejectedSearchTerm, setRejectedSearchTerm] = useState("");
  const [prospectsFilterOption, setProspectsFilterOption] =
    useState("candidateName");
  const [shortlistedFilterOption, setShortlistedFilterOption] =
    useState("candidateName");
  const [rejectedFilterOption, setRejectedFilterOption] =
    useState("candidateName");
  const [activeTab, setActiveTab] = useState<InterviewDecisionEnum>(
    InterviewDecisionEnum.PENDING,
  );

  const [prospectsPaginationData, setProspectsPaginationData] = useState({
    currentPage: 0,
    totalPages: 0,
    totalItems: 0,
  });
  const [shortlistedPaginationData, setShortlistedPaginationData] = useState({
    currentPage: 0,
    totalPages: 0,
    totalItems: 0,
  });
  const [rejectedPaginationData, setRejectedPaginationData] = useState({
    currentPage: 0,
    totalPages: 0,
    totalItems: 0,
  });

  const debouncedProspectsSearchTerm = useDebounce(
    prospectsSearchTerm,
    300,
    () => {
      setProspectsPaginationData((prev) => ({
        ...prev,
        currentPage: 1,
      }));
    },
  );

  const debouncedShortlistedSearchTerm = useDebounce(
    shortlistedSearchTerm,
    300,
    () => {
      setShortlistedPaginationData((prev) => ({
        ...prev,
        currentPage: 1,
      }));
    },
  );

  const debouncedRejectedSearchTerm = useDebounce(
    rejectedSearchTerm,
    300,
    () => {
      setRejectedPaginationData((prev) => ({
        ...prev,
        currentPage: 1,
      }));
    },
  );

  const prospectQueryKey: QueryKey = [
    "jobReportsList",
    id,
    InterviewDecisionEnum.PENDING,
    prospectsPaginationData,
    debouncedProspectsSearchTerm,
  ];

  const shortlistedQueryKey: QueryKey = [
    "jobReportsList",
    id,
    InterviewDecisionEnum.SHORTLISTED,
    shortlistedPaginationData,
    debouncedShortlistedSearchTerm,
  ];

  const rejectedQueryKey: QueryKey = [
    "jobReportsList",
    id,
    InterviewDecisionEnum.REJECTED,
    rejectedPaginationData,
    debouncedRejectedSearchTerm,
  ];

  const fetchJob = async () => {
    try {
      const { data } = await JobServices.fetchJob(id, true);

      setJob(data.result);

      setIsFetchJobPending(false);
    } catch (error) {
      let errorMessage = "Failed to fetch job";
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data.message;
      }
      toast.error(errorMessage);
    }
  };

  const {
    data: prospectsData,
    error: prospectsError,
    isLoading: isProspectsLoading,
  }: UseQueryResult<PaginatedResult<JobReportsList>, Error> = useQuery({
    queryKey: prospectQueryKey,
    queryFn: async () => {
      await queryClient.cancelQueries({
        predicate: (query) =>
          query.queryKey[0] === "jobReportsList" &&
          query.queryKey[1] === InterviewDecisionEnum.PENDING &&
          JSON.stringify(query.queryKey) !== JSON.stringify(prospectQueryKey),
      });

      const { data } = await ReportServices.fetchReportsForJob(
        id,
        InterviewDecisionEnum.PENDING,
        prospectsPaginationData.currentPage !== 0
          ? prospectsPaginationData.currentPage
          : 1,
        prospectsSearchTerm,
        prospectsFilterOption,
      );

      return data.result;
    },
    enabled: activeTab === InterviewDecisionEnum.PENDING && !!id,
    refetchInterval: 20 * 1000,
    staleTime: 5 * 60 * 1000,
  });
  const {
    data: shortlistedData,
    error: shortlistedError,
    isLoading: isShortlistedLoading,
  }: UseQueryResult<PaginatedResult<JobReportsList>, Error> = useQuery({
    queryKey: shortlistedQueryKey,
    queryFn: async () => {
      await queryClient.cancelQueries({
        predicate: (query) =>
          query.queryKey[0] === "jobReportsList" &&
          query.queryKey[1] === InterviewDecisionEnum.SHORTLISTED &&
          JSON.stringify(query.queryKey) !==
            JSON.stringify(shortlistedQueryKey),
      });

      const { data } = await ReportServices.fetchReportsForJob(
        id,
        InterviewDecisionEnum.SHORTLISTED,
        prospectsPaginationData.currentPage !== 0
          ? prospectsPaginationData.currentPage
          : 1,
        shortlistedSearchTerm,
        shortlistedFilterOption,
      );

      return data.result;
    },
    enabled: activeTab === InterviewDecisionEnum.SHORTLISTED && !!id,
    refetchInterval: 20 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  const {
    data: rejectedData,
    error: rejectedError,
    isLoading: isRejectedLoading,
  }: UseQueryResult<PaginatedResult<JobReportsList>, Error> = useQuery({
    queryKey: rejectedQueryKey,
    queryFn: async () => {
      await queryClient.cancelQueries({
        predicate: (query) =>
          query.queryKey[0] === "jobReportsList" &&
          query.queryKey[1] === InterviewDecisionEnum.REJECTED &&
          JSON.stringify(query.queryKey) !== JSON.stringify(rejectedQueryKey),
      });

      const { data } = await ReportServices.fetchReportsForJob(
        id,
        InterviewDecisionEnum.REJECTED,
        prospectsPaginationData.currentPage !== 0
          ? prospectsPaginationData.currentPage
          : 1,
        rejectedSearchTerm,
        rejectedFilterOption,
      );

      return data.result;
    },
    enabled: activeTab === InterviewDecisionEnum.REJECTED && !!id,
    refetchInterval: 20 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  const handleError = (error: Error | null, category: string) => {
    if (error) {
      let errorMessage = `Failed to fetch ${category} reports`;
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data.message;
      }
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    handleError(prospectsError, "prospects");
    handleError(shortlistedError, "shortlisted");
    handleError(rejectedError, "rejected");
  }, [prospectsError, shortlistedError, rejectedError]);

  useEffect(() => {
    fetchJob();
  }, []);

  useEffect(() => {
    if (prospectsData && activeTab === InterviewDecisionEnum.PENDING) {
      setProspectsPaginationData({
        currentPage: prospectsData.currentPage,
        totalPages: prospectsData.totalPages,
        totalItems: prospectsData.totalItems,
      });
    }
    if (shortlistedData && activeTab === InterviewDecisionEnum.PENDING) {
      setShortlistedPaginationData({
        currentPage: shortlistedData.currentPage,
        totalPages: shortlistedData.totalPages,
        totalItems: shortlistedData.totalItems,
      });
    }
    if (rejectedData && activeTab === InterviewDecisionEnum.PENDING) {
      setRejectedPaginationData({
        currentPage: rejectedData.currentPage,
        totalPages: rejectedData.totalPages,
        totalItems: rejectedData.totalItems,
      });
    }
  }, [prospectsData, shortlistedData, rejectedData, activeTab]);

  const handleSearch = (
    event: React.ChangeEvent<HTMLInputElement>,
    decision: InterviewDecisionEnum,
  ) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        setProspectsSearchTerm(event.target.value);
        break;
      case InterviewDecisionEnum.SHORTLISTED:
        setShortlistedSearchTerm(event.target.value);
        break;
      case InterviewDecisionEnum.REJECTED:
        setRejectedSearchTerm(event.target.value);
        break;
    }
  };

  const handleFilterChange = (
    value: string,
    decision: InterviewDecisionEnum,
  ) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        setProspectsFilterOption(value);
        break;
      case InterviewDecisionEnum.SHORTLISTED:
        setShortlistedFilterOption(value);
        break;
      case InterviewDecisionEnum.REJECTED:
        setRejectedFilterOption(value);
        break;
    }
  };

  const clearFilters = (decision: InterviewDecisionEnum) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        setProspectsSearchTerm("");
        setProspectsFilterOption("candidateName");
        setProspectsPaginationData((prev) => ({
          ...prev,
          currentPage: 1,
        }));
        break;
      case InterviewDecisionEnum.SHORTLISTED:
        setShortlistedSearchTerm("");
        setShortlistedFilterOption("candidateName");
        setShortlistedPaginationData((prev) => ({
          ...prev,
          currentPage: 1,
        }));
        break;
      case InterviewDecisionEnum.REJECTED:
        setRejectedSearchTerm("");
        setRejectedFilterOption("candidateName");
        setRejectedPaginationData((prev) => ({
          ...prev,
          currentPage: 1,
        }));
        break;
    }
  };

  const getCanPreviousPage = (decision: InterviewDecisionEnum) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        return prospectsPaginationData.currentPage > 1;
      case InterviewDecisionEnum.SHORTLISTED:
        return shortlistedPaginationData.currentPage > 1;
      case InterviewDecisionEnum.REJECTED:
        return rejectedPaginationData.currentPage > 1;
      default:
        return false;
    }
  };

  const getCanNextPage = (decision: InterviewDecisionEnum) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        return (
          prospectsPaginationData.currentPage <
          prospectsPaginationData.totalPages
        );
      case InterviewDecisionEnum.SHORTLISTED:
        return (
          shortlistedPaginationData.currentPage <
          shortlistedPaginationData.totalItems
        );
      case InterviewDecisionEnum.REJECTED:
        return (
          rejectedPaginationData.currentPage < rejectedPaginationData.totalItems
        );
      default:
        return false;
    }
  };

  const setPageIndex = (pageIndex: number, decision: InterviewDecisionEnum) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        setProspectsPaginationData((prev) => ({
          ...prev,
          currentPage: pageIndex,
        }));
        break;
      case InterviewDecisionEnum.SHORTLISTED:
        setShortlistedPaginationData((prev) => ({
          ...prev,
          currentPage: pageIndex,
        }));
        break;
      case InterviewDecisionEnum.REJECTED:
        setRejectedPaginationData((prev) => ({
          ...prev,
          currentPage: pageIndex,
        }));
        break;
    }
  };

  const previousPage = (decision: InterviewDecisionEnum) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        if (!getCanPreviousPage(decision)) return;

        setProspectsPaginationData((prev) => ({
          ...prev,
          currentPage: prev.currentPage - 1,
        }));
        break;
      case InterviewDecisionEnum.SHORTLISTED:
        if (!getCanPreviousPage(decision)) return;

        setShortlistedPaginationData((prev) => ({
          ...prev,
          currentPage: prev.currentPage - 1,
        }));
        break;
      case InterviewDecisionEnum.REJECTED:
        if (!getCanPreviousPage(decision)) return;

        setRejectedPaginationData((prev) => ({
          ...prev,
          currentPage: prev.currentPage - 1,
        }));
        break;
    }
  };

  const nextPage = (decision: InterviewDecisionEnum) => {
    switch (decision) {
      case InterviewDecisionEnum.PENDING:
        if (!getCanNextPage(decision)) return;

        setProspectsPaginationData((prev) => ({
          ...prev,
          currentPage: prev.currentPage + 1,
        }));
        break;
      case InterviewDecisionEnum.SHORTLISTED:
        if (!getCanNextPage(decision)) return;

        setShortlistedPaginationData((prev) => ({
          ...prev,
          currentPage: prev.currentPage + 1,
        }));
        break;
      case InterviewDecisionEnum.REJECTED:
        if (!getCanNextPage(decision)) return;

        setRejectedPaginationData((prev) => ({
          ...prev,
          currentPage: prev.currentPage + 1,
        }));
        break;
    }
  };

  return (
    <div className="basis-full bg-[#FFF] p-[25px]">
      {isFetchJobPending ? (
        <JobDetailCardSkeleton />
      ) : (
        <div className="card bg-white font-satoshi border border-black/10 rounded-xl px-[20px] py-[20px]">
          <div className="basis-[30%] flex gap-[15px] items-center justify-start !font-bold cursor-pointer font-satoshi">
            <div className="text-[20px] leading-[25px]">{job?.role}</div>
          </div>
          <div className="mt-3">{job?.jobDescription}</div>

          <Separator className="my-[30px]" />
          <div>
            <div className="font-bold">Additional Information</div>
            <div className="flex gap-x-[20px] gap-y-3 max-w-[880px] flex-wrap mt-2">
              <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
                <span className="font-bold inline-flex gap-x-1 items-center">
                  <CircleDollarSign className="text-[#651efdcb] w-5" />
                  Salary:
                </span>
                {job?.salary.currency} {job?.salary.value}{" "}
                {job?.salary.duration}
              </div>
              <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
                <span className="font-bold inline-flex gap-x-1 items-center">
                  <MapPin className="text-[#651efdcb] w-5" />
                  Location:
                </span>{" "}
                {job?.location}
              </div>

              <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
                <span className="font-bold inline-flex gap-x-1 items-center">
                  <User className="text-[#651efdcb] w-5" />
                  Role Type:
                </span>{" "}
                {job?.employmentType}
              </div>

              <div className="basis-full xl:basis-[45%] 2xl:basis-[30%] flex items-center gap-x-1">
                <span className="font-bold inline-flex gap-x-1 items-center">
                  <Briefcase className="text-[#651efdcb] w-5" />
                  Work Site:
                </span>{" "}
                {job?.workSite}
              </div>
              <div className="basis-full xl:basis-[45%] flex items-center gap-x-1">
                <span className="font-bold inline-flex gap-x-1 items-center">
                  <Trophy className="text-[#651efdcb] w-5" />
                  Experience Required:
                </span>{" "}
                {job?.requiredExperience}
              </div>
            </div>
          </div>
        </div>
      )}

      <Tabs
        defaultValue={InterviewDecisionEnum.PENDING}
        className="w-full mt-4"
        onValueChange={(value: string) =>
          setActiveTab(value as InterviewDecisionEnum)
        }
      >
        <TabsList className="grid grid-cols-3 w-[400px] mb-5">
          <TabsTrigger value={InterviewDecisionEnum.PENDING}>
            Prospects
          </TabsTrigger>
          <TabsTrigger value={InterviewDecisionEnum.SHORTLISTED}>
            Shortlisted
          </TabsTrigger>
          <TabsTrigger value={InterviewDecisionEnum.REJECTED}>
            Rejected
          </TabsTrigger>
        </TabsList>
        <TabsContent value={InterviewDecisionEnum.PENDING}>
          <SearchBar
            searchTerm={prospectsSearchTerm}
            handleSearch={handleSearch}
            filterOption={prospectsFilterOption}
            handleFilter={handleFilterChange}
            clearFilter={clearFilters}
            decision={InterviewDecisionEnum.PENDING}
          />
          <DataTable
            columns={JobReportsTableColumns}
            data={prospectsData?.data || []}
            pagination={{
              ...prospectsPaginationData,
              setPageIndex: (pageIndex: number) =>
                setPageIndex(pageIndex, InterviewDecisionEnum.PENDING),
              previousPage: () => previousPage(InterviewDecisionEnum.PENDING),
              nextPage: () => nextPage(InterviewDecisionEnum.PENDING),
              getCanPreviousPage: () =>
                getCanNextPage(InterviewDecisionEnum.PENDING),
              getCanNextPage: () =>
                getCanNextPage(InterviewDecisionEnum.PENDING),
            }}
            loading={isProspectsLoading}
          />
        </TabsContent>
        <TabsContent value={InterviewDecisionEnum.SHORTLISTED}>
          <SearchBar
            searchTerm={shortlistedSearchTerm}
            handleSearch={handleSearch}
            filterOption={shortlistedFilterOption}
            handleFilter={handleFilterChange}
            clearFilter={clearFilters}
            decision={InterviewDecisionEnum.SHORTLISTED}
          />
          <DataTable
            columns={JobReportsTableColumns}
            data={shortlistedData?.data || []}
            pagination={{
              ...shortlistedPaginationData,
              setPageIndex: (pageIndex: number) =>
                setPageIndex(pageIndex, InterviewDecisionEnum.SHORTLISTED),
              previousPage: () =>
                previousPage(InterviewDecisionEnum.SHORTLISTED),
              nextPage: () => nextPage(InterviewDecisionEnum.SHORTLISTED),
              getCanPreviousPage: () =>
                getCanNextPage(InterviewDecisionEnum.SHORTLISTED),
              getCanNextPage: () =>
                getCanNextPage(InterviewDecisionEnum.SHORTLISTED),
            }}
            loading={isShortlistedLoading}
          />
        </TabsContent>
        <TabsContent value={InterviewDecisionEnum.REJECTED}>
          <SearchBar
            searchTerm={rejectedSearchTerm}
            handleSearch={handleSearch}
            filterOption={rejectedFilterOption}
            handleFilter={handleFilterChange}
            clearFilter={clearFilters}
            decision={InterviewDecisionEnum.REJECTED}
          />
          <DataTable
            columns={JobReportsTableColumns}
            data={rejectedData?.data || []}
            pagination={{
              ...rejectedPaginationData,
              setPageIndex: (pageIndex: number) =>
                setPageIndex(pageIndex, InterviewDecisionEnum.REJECTED),
              previousPage: () => previousPage(InterviewDecisionEnum.REJECTED),
              nextPage: () => nextPage(InterviewDecisionEnum.REJECTED),
              getCanPreviousPage: () =>
                getCanNextPage(InterviewDecisionEnum.REJECTED),
              getCanNextPage: () =>
                getCanNextPage(InterviewDecisionEnum.REJECTED),
            }}
            loading={isRejectedLoading}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
