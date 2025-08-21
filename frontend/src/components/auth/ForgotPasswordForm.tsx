"use client";

import { useState, useTransition } from "react";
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
import { ForgotPasswordSchema } from "@/schemas/auth.schemas";

export const ForgotPasswordForm = () => {
  const [isForgotPasswordPending, startForgotPasswordTransition] =
    useTransition();

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const forgotPasswordForm = useForm<z.infer<typeof ForgotPasswordSchema>>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleResetPassword = (
    values: z.infer<typeof ForgotPasswordSchema>,
  ) => {
    setError("");
    setSuccess("");

    startForgotPasswordTransition(async () => {
      try {
        console.log(values);

        setSuccess(
          "Password reset link sent! Please check your email to proceed.",
        );
        forgotPasswordForm.reset();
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
    <CardWrapper backButtonLabel="Back to login" backButtonHref="/auth/login">
      <Form {...forgotPasswordForm}>
        <form
          onSubmit={forgotPasswordForm.handleSubmit(handleResetPassword)}
          className="space-y-6"
        >
          <div className="space-y-4">
            <FormField
              control={forgotPasswordForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      disabled={isForgotPasswordPending}
                      type="email"
                      className="focus:ring-offset-0 focus:ring-0 focus-visible:ring-offset-0 focus-visible:ring-0"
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
            disabled={isForgotPasswordPending}
            type="submit"
            className="w-full"
            variant="dark"
          >
            Send reset email
          </Button>
        </form>
      </Form>
    </CardWrapper>
  );
};
