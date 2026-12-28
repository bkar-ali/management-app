import dotenv from "dotenv";

dotenv.config();

// Hosting dashboards keep quotes and spaces that dotenv would strip from .env.
const read = (name: string) =>
  process.env[name]?.trim().replace(/^(["'])(.*)\1$/, "$2");

const RESNED_EMAIL_FROM = read("RESNED_EMAIL_FROM");
// const JWT_SECRET = process.env.JWT_SECRET;

// if (!JWT_SECRET) {
//   throw new Error("JWT_SECRET is not defined");
// }
if (!RESNED_EMAIL_FROM) {
  throw new Error("RESNED_EMAIL_FROM is not defined");
}

export const env = {
  PORT: process.env.PORT || 5000,
  DATABASE_URL: read("DATABASE_URL"),
  RESEND_API_KEY: read("RESEND_API_KEY"),
  JWT_SECRET: read("JWT_SECRET")!,
  CLIENT_URL: read("CLIENT_URL"),
  RESNED_EMAIL_FROM,
};
