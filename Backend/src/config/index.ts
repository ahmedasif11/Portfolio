import dotenv from "dotenv";

dotenv.config();

function requireEnv(key: string): string {
  const value = process.env[key]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const config = {
  port: parseInt(process.env.PORT ?? "5000", 10) || 5000,
  env: process.env.NODE_ENV ?? "development",
  corsOrigin: process.env.CORS_ORIGIN,
  resend: {
    apiKey: requireEnv("RESEND_API_KEY"),
    fromEmail: requireEnv("FROM_EMAIL"),
    fromName: requireEnv("FROM_NAME"),
    toEmail: requireEnv("TO_EMAIL"),
  },
} as const;
