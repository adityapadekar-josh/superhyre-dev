"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { UserPlus2 } from "lucide-react";
import { SignUpSchema } from "@/schemas/auth.schemas";
import { useTransition } from "react";
import * as AdminServices from "@/services/admin.services";
import { AxiosError } from "axios";
import { toast } from "sonner";

export const RegisterUser = () => {
  const [isRegisterUserPending, startRegisterUserTransition] =
    useTransition();

  const registerUserForm = useForm<z.infer<typeof SignUpSchema>>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      organization: "",
      position: "",
      organizationWebsite: "",
    },
  });

  const handleRegisterUser = async (
    values: z.infer<typeof SignUpSchema>,
  ) => {
    startRegisterUserTransition(async () => {
      try {
        const {
          name,
          email,
          password,
          organization,
          position,
          organizationWebsite,
        } = values;

        await AdminServices.registerUser(
          name,
          email,
          password,
          organization,
          position,
          organizationWebsite,
        );

        toast.success("User registered successfully");

        registerUserForm.reset();
      } catch (error) {
        let errorMessage = "Failed to register user";
        if (error instanceof AxiosError && error.response) {
          errorMessage = error.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  };

  const handleCancelRegisterUser = (e: React.MouseEvent) => {
    e.preventDefault();
    registerUserForm.reset();
  };

  return (
    <div className="basis-full bg-[#F7F9FB] p-[25px]">
      <Card className="flex p-[15px] !font-bold font-satoshi flex-col w-full">
        <CardHeader className="w-full">
          <CardTitle className="flex items-center">
            <UserPlus2 className="w-6 h-6 mr-2 text-gray-600" />
            Register User
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Easily register and manage user information
          </p>
        </CardHeader>
        <CardContent>
          <Form {...registerUserForm}>
            <form
              onSubmit={registerUserForm.handleSubmit(
                handleRegisterUser,
              )}
              className="w-full space-y-4"
            >
              <FormField
                control={registerUserForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          placeholder="John Doe"
                          {...field}
                          className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={registerUserForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          placeholder="john@example.com"
                          {...field}
                          className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={registerUserForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          type="password"
                          placeholder="********"
                          {...field}
                          className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={registerUserForm.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          type="password"
                          placeholder="********"
                          {...field}
                          className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={registerUserForm.control}
                name="organization"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organization</FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          placeholder="Acme Inc."
                          {...field}
                          className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={registerUserForm.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Position</FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          placeholder="HR Manager"
                          {...field}
                          className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={registerUserForm.control}
                name="organizationWebsite"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organization Website</FormLabel>
                    <FormControl>
                      <div className="flex items-center">
                        <Input
                          placeholder="https://www.acme.com"
                          {...field}
                          className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end items-center pt-4">
                <Button
                  type="button"
                  onClick={handleCancelRegisterUser}
                  variant="outline"
                  className="mr-2"
                  disabled={isRegisterUserPending}
                >
                  Cancel
                </Button>
                <Button type="submit" isLoading={isRegisterUserPending}>
                  Register
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};
