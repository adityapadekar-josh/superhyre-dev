import * as z from "zod";

export const LoginSchema = z.object({
  email: z.string().email({
    message: "Invalid email address.",
  }),
  password: z.string().min(1, { message: "Enter a valid password" }),
});

export const SignUpSchema = z
  .object({
    name: z.string().min(1, {
      message: "Name is required",
    }),
    email: z.string().email({
      message: "Invalid email address",
    }),
    password: z
      .string()
      .min(1, { message: "Password is required" })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      ),
    confirmPassword: z
      .string()
      .min(1, { message: "Confirm Password is required" })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      ),
    organization: z.string().min(2, {
      message: "Organization is required",
    }),
    position: z.string().min(2, {
      message: "Position is required",
    }),
    organizationWebsite: z
      .string()
      .url({ message: "Invalid URL format." })
      .min(2, {
        message: "Website must be at least 2 characters long.",
      }),
    referralCode: z.string().optional(),
  })
  .refine(
    (data) => {
      return data.confirmPassword === data.password;
    },
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    },
  )
  .refine(
    (data) => {
      return data.confirmPassword === data.password;
    },
    {
      message: "Passwords do not match",
      path: ["password"],
    },
  )
  .refine(
    (data) => {
      return data.password !== undefined;
    },
    {
      message: "Password is required",
      path: ["password"],
    },
  )
  .refine(
    (data) => {
      return data.confirmPassword !== undefined;
    },
    {
      message: "Confirm password is required",
      path: ["confirmPassword"],
    },
  );

export const ForgotPasswordSchema = z.object({
  email: z.string().email({
    message: "Email is required",
  }),
});

export const ResetPasswordSchema = z
  .object({
    password: z.string().min(6, {
      message: "Minimum of 6 characters required",
    }),
    confirmPassword: z.string().min(6, {
      message: "Minimum 6 characters required",
    }),
  })
  .refine(
    (data) => {
      return data.confirmPassword === data.password;
    },
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    },
  )
  .refine(
    (data) => {
      return data.confirmPassword === data.password;
    },
    {
      message: "Passwords do not match",
      path: ["password"],
    },
  )
  .refine(
    (data) => {
      return data.password !== undefined;
    },
    {
      message: "Password is required",
      path: ["password"],
    },
  )
  .refine(
    (data) => {
      return data.confirmPassword !== undefined;
    },
    {
      message: "Confirm password is required",
      path: ["confirmPassword"],
    },
  );
