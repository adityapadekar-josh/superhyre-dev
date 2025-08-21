"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";

import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";

import { CardWrapper } from "@/components/auth/CardWrapper";
import { FormError } from "@/components/common/FormError";
import { FormSuccess } from "@/components/common/FormSuccess";
import { SignUpSchema } from "@/schemas/auth.schemas";
import * as AuthServices from "@/services/auth.services";

export const SignUpForm = () => {
  const router = useRouter();
  const [isRegisterUserPending, startRegisterUserTransition] = useTransition();

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const signUpForm = useForm<z.infer<typeof SignUpSchema>>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      organization: "",
      position: "",
      organizationWebsite: "",
      referralCode: "",
    },
  });

  const handleSignUp = (values: z.infer<typeof SignUpSchema>) => {
    setError("");
    setSuccess("");

    startRegisterUserTransition(async () => {
      try {
        const {
          name,
          email,
          password,
          organization,
          position,
          organizationWebsite,
          referralCode,
        } = values;

        await AuthServices.signup(
          name,
          email,
          password,
          organization,
          position,
          organizationWebsite,
          referralCode && referralCode !== "" ? referralCode : undefined,
        );

        setSuccess("Please check your email to verify your account.");

        signUpForm.reset();

        setTimeout(() => {
          router.push("/auth/login");
        }, 5000);
      } catch (error) {
        setSuccess("");
        if (error instanceof AxiosError && error.response) {
          setError(error.response.data.message);
        } else {
          setError("Something went wrong");
        }
      }
    });
  };

  return (
    <CardWrapper
      backButtonLabel="Already have an account?"
      backButtonHref="/auth/login"
      className="w-[500px]"
    >
      <Form {...signUpForm}>
        <form
          onSubmit={signUpForm.handleSubmit(handleSignUp)}
          className="space-y-6"
        >
          <div className="gap-2 flex flex-row flex-wrap">
            <FormField
              control={signUpForm.control}
              name="name"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="Your name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="email"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>Work Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="example@superhyre.io"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="password"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="********"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="********"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="organization"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>Organization</FormLabel>
                  <FormControl>
                    <Input
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="Your organization"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="position"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>Position</FormLabel>
                  <FormControl>
                    <Input
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="Your position"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="organizationWebsite"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>Website</FormLabel>
                  <FormControl>
                    <Input
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="https://superhyre.io"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="referralCode"
              render={({ field }) => (
                <FormItem className="w-full md:w-[calc(50%-0.3rem)] mb-2">
                  <FormLabel>
                    Referral code (<i>optional</i> )
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="border-0 bg-[#efefef7a] focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="code"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormError message={error} />
          <FormSuccess message={success} />
          <Button
            variant={"sh2"}
            type="submit"
            className="w-full"
            disabled={isRegisterUserPending}
          >
            Create an account
          </Button>
        </form>
      </Form>
    </CardWrapper>
  );
};
