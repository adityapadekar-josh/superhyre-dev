import { z } from "zod";

export const InviteCandidatesEmailSchema = z.object({
  emails: z
    .string()
    .optional()
    .refine(
      (emails) => {
        if (emails === "") return true;
        const emailArray = emails
          ? emails.split(",").map((email) => email.trim())
          : [];
        return emailArray.every((email) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        );
      },
      { message: "Invalid email format" },
    ),
});

