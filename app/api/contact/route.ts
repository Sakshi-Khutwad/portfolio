import { getResendClient } from "../../lib/resend";
import { validateContactForm } from "../../utils/validation";

// Simple in-memory rate limiting map: ip -> last submission timestamp
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_COOLDOWN = 60 * 1000; // 1 minute limit per IP

export async function POST(req: Request) {
  try {
    // 1. Basic Rate Limiting
    const ip = req.headers.get("x-forwarded-for") || "unknown-ip";
    const now = Date.now();
    const lastSubmission = rateLimitMap.get(ip);

    if (lastSubmission && now - lastSubmission < RATE_LIMIT_COOLDOWN) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Too many submissions. Please wait a minute before trying again.",
        }),
        {
          status: 429,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Update submission time
    rateLimitMap.set(ip, now);

    // 2. Read and parse body
    let body;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ success: false, error: "Invalid JSON payload." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // 3. Server-side Validation
    const { isValid, errors, validatedData } = validateContactForm(body);
    if (!isValid || !validatedData) {
      return new Response(
        JSON.stringify({ success: false, errors }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const { name, email, subject, message } = validatedData;

    // 4. Send Email via Resend
    const emailSubject = `New Portfolio Contact - ${subject}`;
    const emailBody = `You have received a new portfolio inquiry.

Name:
${name}

Email:
${email}

Subject:
${subject}

Message:
${message}`;

    try {
      const resendClient = getResendClient();
      const data = await resendClient.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>", // Configured for sandbox or customized verified domain
        to: ["sakshikhutwad09@gmail.com"],
        replyTo: email,
        subject: emailSubject,
        text: emailBody,
      });

      if (data.error) {
        console.error("Resend API Error:", data.error);
        return new Response(
          JSON.stringify({
            success: false,
            error: data.error.message || "Failed to dispatch email notification.",
          }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
    } catch (err: any) {
      console.error("Resend send/initialization error:", err);
      return new Response(
        JSON.stringify({
          success: false,
          error: err.message || "Failed to dispatch email notification.",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Thank you! Your message has been sent successfully.",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Unhandled Backend Error:", error);
    return new Response(
      JSON.stringify({ success: false, error: "An unexpected error occurred. Please try again later." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
