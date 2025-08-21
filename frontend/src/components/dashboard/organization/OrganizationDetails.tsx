"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Save, PlusCircle, Building2, X } from "lucide-react";
import { z } from "zod";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  useQuery,
  UseQueryResult,
  useQueryClient,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { OrganizationSchema } from "@/schemas/organization.schemas";
import { Organization } from "@/types/organization.types";
import * as OrganizationServices from "@/services/organization.services";

import { OrganizationDetailsSkeleton } from "@/components/skeletons/OrganizationDetailsSkeleton";

import { UserAtom } from "@/atoms/auth.atoms";
import { OrganizationAtom } from "@/atoms/organization.atoms";

export const OrganizationDetails = () => {
  const user = useRecoilValue(UserAtom);
  const setOrganization = useSetRecoilState(OrganizationAtom);

  const queryClient = useQueryClient();
  const [isCreateOrganizationPending, startCreateOrganizationTransition] =
    useTransition();

  const [isEditOrganization, setEditOrganization] = useState(false);

  const {
    data: organization,
    error,
    isLoading,
  }: UseQueryResult<Organization, Error> = useQuery({
    queryKey: ["organization"],
    queryFn: async () => {
      try {
        const { data } = await OrganizationServices.fetchOrganization();
        setOrganization(data.result);
        organizationForm.reset(data.result);
        return data.result;
      } catch (error) {
        if (
          error instanceof AxiosError &&
          error.response?.status === 404 &&
          error.response.data.message ===
            "No organization associated with the user"
        ) {
          return null;
        }

        throw error;
      }
    },
    staleTime: Infinity,
  });

  const organizationForm = useForm<z.infer<typeof OrganizationSchema>>({
    resolver: zodResolver(OrganizationSchema),
    defaultValues: organization || { name: "", shortCode: "", description: "" },
    mode: "onSubmit",
  });

  const handleSaveOrganization = async (
    values: z.infer<typeof OrganizationSchema>,
  ) => {
    startCreateOrganizationTransition(async () => {
      try {
        if (organization && organization.createdBy === user?._id) {
          await OrganizationServices.updateOrganization(
            values.name,
            values.shortCode,
            values.description,
          );

          toast.success("Organization updated successfully");
        } else {
          await OrganizationServices.createOrganization(
            values.name,
            values.shortCode,
            values.description,
          );

          toast.success("Organization created successfully");
        }
        await queryClient.refetchQueries({ queryKey: ["organization"] });
        setEditOrganization(false);
      } catch (error) {
        let errorMessage = "Failed to save organization";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  };

  const handleCreateOrganization = (e: React.MouseEvent) => {
    e.preventDefault();
    setEditOrganization(true);
    organizationForm.reset({ name: "", shortCode: "", description: "" });
  };

  const handleEditOrganization = (e: React.MouseEvent) => {
    e.preventDefault();
    setEditOrganization(true);
    organizationForm.reset(
      organization || { name: "", shortCode: "", description: "" },
    );
  };

  const handleCancelEditOrganization = (e: React.MouseEvent) => {
    e.preventDefault();
    setEditOrganization(false);
    organizationForm.reset(
      organization || { name: "", shortCode: "", description: "" },
    );
  };

  if (error) {
    let errorMessage = "Failed to fetch organization";
    if (error instanceof AxiosError && error.response) {
      errorMessage = error.response.data.message;
    }
    toast.error(errorMessage);
  }

  if (!isLoading && !organization && !isEditOrganization) {
    return (
      <div className="basis-full bg-[#F7F9FB] p-[25px]">
        <div className="card bg-white rounded-lg border flex items-center justify-between p-[15px] !font-bold font-satoshi flex-col">
          <div className="flex flex-col space-y-1.5 p-6 text-center">
            <Building2 className="w-12 h-12 mx-auto text-gray-400" />
            <h2 className="mt-4 text-2xl font-semibold leading-none tracking-tight">
              No Organization
            </h2>
            <p className="text-sm text-muted-foreground">
              Get started by creating your organization
            </p>
          </div>
          <div className="flex justify-center items-center p-6 pt-0">
            <Button onClick={handleCreateOrganization} variant="dark">
              <PlusCircle className="mr-2 h-4 w-4" /> Create Organization
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <OrganizationDetailsSkeleton />;
  }

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <Card className="flex p-[15px] !font-bold font-satoshi flex-col w-full">
        <CardHeader className="w-full">
          <CardTitle className="flex items-center">
            <Building2 className="w-6 h-6 mr-2 text-gray-600" />
            Organization Details
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage your organization information
          </p>
        </CardHeader>
        <CardContent>
          <Form {...organizationForm}>
            <form
              onSubmit={organizationForm.handleSubmit(handleSaveOrganization)}
              className="w-full space-y-4"
            >
              <FormField
                control={organizationForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={!isEditOrganization}
                        className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={organizationForm.control}
                name="shortCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Short Code</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={!isEditOrganization}
                        className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={organizationForm.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        disabled={!isEditOrganization}
                        rows={4}
                        className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end items-center pt-4">
                {isEditOrganization ? (
                  <>
                    <Button
                      type="button"
                      onClick={handleCancelEditOrganization}
                      variant="outline"
                      className="mr-2"
                      disabled={isCreateOrganizationPending}
                    >
                      <X className="mr-2 h-4 w-4" /> Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="sh2"
                      isLoading={isCreateOrganizationPending}
                    >
                      <Save className="mr-2 h-4 w-4" /> Save Changes
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    onClick={handleEditOrganization}
                    variant="dark"
                  >
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};
