import crypto from "crypto";
import bcrypt from "bcryptjs";
import CryptoJS from "crypto-js";

import { envConfig } from "./../config/env.config";

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  return passwordHash;
};

export const checkPassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  const isMatch = await bcrypt.compare(password, hashedPassword);
  return isMatch;
};

export const encryptText = (text: string): string => {
  const encrypted = CryptoJS.AES.encrypt(text, envConfig.encryptionKey!);
  return encrypted.toString();
};

export const decryptText = (encryptedText: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedText, envConfig.encryptionKey!);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);
  return decrypted;
};

export const generateRandomHash = (bytes: number): string => {
  return crypto.randomBytes(bytes).toString("hex");
};
