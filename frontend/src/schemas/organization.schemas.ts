import * as z from "zod";

export const OrganizationSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Organization name is required" })
    .refine((value) => !value.includes("_"), {
      message: "Organization name cannot contain an underscore (_)",
    }),
  shortCode: z.string().min(1, { message: "Short code required" }).max(10, {
    message: "Organization short code must not exceed 10 characters",
  }),
  description: z
    .string()
    .min(100, {
      message: "Organization description must be at least 100 characters",
    })
    .max(5000, {
      message: "Organization description must not exceed 5000 characters",
    }),
});
