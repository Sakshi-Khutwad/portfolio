import { Resend } from "resend";

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "re_your_api_key_here") {
    throw new Error("RESEND_API_KEY is not configured. Please set a valid API key in .env.local.");
  }
  return new Resend(apiKey);
}

