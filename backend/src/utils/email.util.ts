import { StatusCodes } from "http-status-codes";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

import { envConfig } from "../config/env.config";
import { CustomAPIError } from "../errors";
import {
  TInterviewInvitationEmailParams,
  TVerificationEmailParams,
} from "../types/email.types";

export const sendEmail = async (
  email: string,
  subject: string,
  body: string,
) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      secure: false,
      requireTLS: true,
      auth: {
        user: envConfig.emailServiceAddress,
        pass: envConfig.emailServicePassword,
      },
    });

    const details = {
      from: `HyperHire <${envConfig.emailFromName}>`,
      to: email,
      subject: subject,
      html: body,
    };

    await transporter.sendMail(details);

    return { success: true };
  } catch (error) {
    throw new CustomAPIError(
      "Failed to send email! Please try again",
      StatusCodes.INTERNAL_SERVER_ERROR,
    );
  }
};

export const createEmailTemplate = (
  templateName: string,
  placeholders: TVerificationEmailParams | TInterviewInvitationEmailParams,
) => {
  const templatePath = path.join(
    __dirname,
    "../email-templates",
    `${templateName}.template.html`,
  );
  let template = fs.readFileSync(templatePath, "utf8");

  for (const [key, value] of Object.entries(placeholders)) {
    const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
    template = template.replace(regex, String(value));
  }

  return template;
};
