export const envConfig = {
  /**
   * General configuration
   */
  port: process.env.PORT || 8080,
  clientUrl: process.env.CLIENT_URL!,
  serverUrl: process.env.SERVER_URL!,
  authSecret: process.env.AUTH_SECRET!,
  encryptionKey: process.env.ENCRYPTION_KEY!,
  databaseURL: process.env.DATABASE_URL!,
  calLink:
    "https://cal.com/vetteltech/discovery-call?month=2024-08&date=2024-08-07",
  emailFromName: process.env.EMAIL_FROM_NAME!,
  emailServiceAddress: process.env.EMAIL_SERVICE_ADDRESS!,
  emailServicePassword: process.env.EMAIL_SERVICE_PASSWORD!,

  /**
   * AI Configuration
   */
  openAiApiKey: process.env.OPENAI_API_KEY,
};
