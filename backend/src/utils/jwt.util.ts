import jwt from "jsonwebtoken";

import { envConfig } from "../config/env.config";
import { AuthTokenEnum, VerificationTokenEnum } from "../lib/enums";

export const jwtExpireTimeInSeconds = {
  ACCESS: 24 * 60 * 60, // 1 days
  REFRESH: 30 * 24 * 60 * 60, // 30 days
  EMAIL_VERIFICATION: 15 * 60, // 15 minutes
  PASSWORD_RESET: 15 * 60, // 15 minutes
} as const;

export const signJwt = <T extends Record<string, unknown>>(
  payload: T,
  type: AuthTokenEnum | VerificationTokenEnum,
): string => {
  const token = jwt.sign(payload, envConfig.authSecret, {
    expiresIn:
      jwtExpireTimeInSeconds[type as keyof typeof jwtExpireTimeInSeconds],
    issuer: "Superhyre",
  });
  return token;
};

export const verifyJwt = <T>(token: string): T | null => {
  try {
    const decoded = jwt.verify(token, envConfig.authSecret);
    return decoded as T;
  } catch (error) {
    return null;
  }
};
