import { readFileSync } from "fs";
import { resolve } from "path";
import express from "express";
import { Resend } from "resend";

// ── Load .env.local manually (no extra dependency) ──
function loadEnv() {
  try {
    const envPath = resolve(process.cwd(), ".env.local");
    const envContent = readFileSync(envPath, "utf-8");
    for (const line of envContent.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      const value = trimmed.slice(eqIndex + 1).trim();
      process.env[key] = value;
    }
  } catch {
    // .env.local not found — rely on environment variables
  }
}

// Initial load
loadEnv();

// ── Resend setup ──
function getResendClient() {
  loadEnv(); // Reload to pick up any changes on the fly
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "re_your_api_key_here") {
    throw new Error("RESEND_API_KEY is not configured. Please set a valid API key in .env.local.");
  }
  return new Resend(apiKey);
}

// Startup Warning instead of exiting immediately
const initialKey = process.env.RESEND_API_KEY;
if (!initialKey || initialKey === "re_your_api_key_here") {
  console.warn("⚠️ Warning: RESEND_API_KEY is not set or using the placeholder. Please set a valid key in .env.local to send emails.");
}

// ── Validation (mirrors utils/validation.ts) ──
function validateContactForm(data) {
  const errors = [];
  const name = (data?.name || "").trim();
  const email = (data?.email || "").trim();
  const subject = (data?.subject || "").trim();
  const message = (data?.message || "").trim();

  if (!name) errors.push({ field: "name", message: "Name is required." });

  if (!email) {
    errors.push({ field: "email", message: "Email is required." });
  } else {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      errors.push({ field: "email", message: "Please provide a valid email address." });
    }
  }

  if (!subject) errors.push({ field: "subject", message: "Subject is required." });

  if (!message) {
    errors.push({ field: "message", message: "Message is required." });
  } else if (message.length > 5000) {
    errors.push({ field: "message", message: "Message must not exceed 5000 characters." });
  }

  if (errors.length > 0) return { isValid: false, errors };
  return { isValid: true, errors: [], validatedData: { name, email, subject, message } };
}

// ── Rate limiting ──
const rateLimitMap = new Map();
const RATE_LIMIT_COOLDOWN = 60 * 1000; // 1 minute

// ── Express app ──
const app = express();
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  try {
    // 1. Rate limiting
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown-ip";
    const now = Date.now();
    const lastSubmission = rateLimitMap.get(ip);

    if (lastSubmission && now - lastSubmission < RATE_LIMIT_COOLDOWN) {
      return res.status(429).json({
        success: false,
        error: "Too many submissions. Please wait a minute before trying again.",
      });
    }
    rateLimitMap.set(ip, now);

    // 2. Validate
    const { isValid, errors, validatedData } = validateContactForm(req.body);
    if (!isValid || !validatedData) {
      return res.status(400).json({ success: false, errors });
    }

    const { name, email, subject, message } = validatedData;

    // 3. Send email via Resend
    const emailSubject = `New Portfolio Contact - ${subject}`;
    const emailBody = `You have received a new portfolio inquiry.\n\nName:\n${name}\n\nEmail:\n${email}\n\nSubject:\n${subject}\n\nMessage:\n${message}`;

    try {
      const resendClient = getResendClient();
      const data = await resendClient.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: ["sakshikhutwad09@gmail.com"],
        replyTo: email,
        subject: emailSubject,
        text: emailBody,
      });

      if (data.error) {
        console.error("Resend API Error:", data.error);
        return res.status(500).json({
          success: false,
          error: data.error.message || "Failed to dispatch email notification.",
        });
      }
    } catch (err) {
      console.error("Resend send/initialization error:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Failed to dispatch email notification.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Thank you! Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Unhandled Backend Error:", error);
    return res.status(500).json({
      success: false,
      error: "An unexpected error occurred. Please try again later.",
    });
  }
});

const PORT = process.env.API_PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ API server running on http://localhost:${PORT}`);
});
