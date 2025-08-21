"use client";

import { useState, useTransition } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSetRecoilState } from "recoil";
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
import { UserAtom } from "@/atoms/auth.atoms";
import { OrganizationAtom } from "@/atoms/organization.atoms";
import { LoginSchema } from "@/schemas/auth.schemas";
// import { LinkButton } from "@/components/common/LinkButton";
import * as AuthServices from "@/services/auth.services";
import { UserRoleEnum } from "@/lib/enums";
import { DEFAULT_REDIRECT } from "@/lib/routes";

export const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const [isLoginPending, startLoginTransition] = useTransition();

  const setUser = useSetRecoilState(UserAtom);
  const setOrganization = useSetRecoilState(OrganizationAtom);

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const loginForm = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = async (values: z.infer<typeof LoginSchema>) => {
    setError("");
    setSuccess("");

    startLoginTransition(async () => {
      try {
        const { email, password } = values;
        await AuthServices.login(email, password);

        const response = await AuthServices.getLoggedInUser();

        setUser(response.data.result.user);
        if (response.data.result.miscellaneousData.organization) {
          setOrganization(response.data.result.miscellaneousData.organization);
        }

        loginForm.reset();

        if (response.data.result.user.role === UserRoleEnum.SIMULATION_USER) {
          router.push(callbackUrl ?? "/simulation/role-based-interview");
        } else {
          router.push(callbackUrl ?? DEFAULT_REDIRECT);
        }
      } catch (error) {
        setSuccess("");
        if (
          error instanceof AxiosError &&
          error.response &&
          error.response.data.message !== "Unauthorized"
        ) {
          setError(error.response.data.message);
        } else {
          setError("Failed to login");
        }
      }
    });
  };

  return (
    <CardWrapper
      backButtonLabel="Don't have an account?"
      backButtonHref="/auth/signup"
    >
      <Form {...loginForm}>
        <form
          onSubmit={loginForm.handleSubmit(handleLogin)}
          className="space-y-6"
        >
          <div className="space-y-4">
            <FormField
              control={loginForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Work Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="example@superhyre.io"
                      disabled={isLoginPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={loginForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      className="border-0 bg-[#efefef7a] text-black focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
                      placeholder="********"
                      disabled={isLoginPending}
                    />
                  </FormControl>
                  {/* <LinkButton
                    type="link"
                    label="Forgot password?"
                    href="/auth/forgot-password"
                    className="text-xs px-0 pt-2"
                  /> */}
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
            className="w-full !mt-6"
            disabled={isLoginPending}
          >
            Login
          </Button>
        </form>
      </Form>
    </CardWrapper>
  );
};
