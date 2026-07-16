/**
 * ContactSection — "Let's Connect" contact form with glassmorphism card,
 * animated inputs, social glass buttons, and staggered entrance animations.
 */
"use client";

import { useRef, useState, ChangeEvent, FormEvent } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { socialLinks } from "../data/portfolio";
import { ease } from "../lib/motion";
import FadeIn from "./motion/FadeIn";
import { validateContactForm, ValidationError } from "../../utils/validation";

/* ── Social icon SVGs ── */
interface Icons {
  [key: string]: JSX.Element;
}

const icons: Icons = {
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
};

/* ── Motion variants ── */
const containerVariants = (reduce: boolean | null) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: reduce ? 0 : 0.08,
      delayChildren: reduce ? 0 : 0.15,
    },
  },
});

const itemVariants = (reduce: boolean | null) => ({
  hidden: { opacity: 0, y: reduce ? 0 : 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: reduce ? 0 : 0.65, ease: ease.soft },
  },
});

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const reduceMotion = useReducedMotion();

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((s) => ({ ...s, [name]: value }));
    // Clear validation error when user types
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Reset general statuses
    setSubmissionStatus("idle");
    setErrorMessage(null);
    setFieldErrors({});

    // Client-side Validation
    const validation = validateContactForm(formState);
    if (!validation.isValid) {
      const errorMap: Record<string, string> = {};
      validation.errors.forEach((err: ValidationError) => {
        errorMap[err.field] = err.message;
      });
      setFieldErrors(errorMap);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      let result: any = null;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        try {
          result = await response.json();
        } catch (jsonErr) {
          console.error("Failed to parse JSON response:", jsonErr);
        }
      }

      if (!response.ok) {
        if (result && result.errors) {
          const errorMap: Record<string, string> = {};
          result.errors.forEach((err: ValidationError) => {
            errorMap[err.field] = err.message;
          });
          setFieldErrors(errorMap);
          throw new Error("Validation failed on server.");
        }
        throw new Error(
          result?.error || 
          `Unable to send message (HTTP ${response.status}). Please check your server connection or try again later.`
        );
      }

      setSubmissionStatus("success");
      setFormState({ name: "", email: "", subject: "", message: "" });
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSubmissionStatus("idle");
      }, 5000);

    } catch (err: any) {
      console.error("Form Submission Error:", err);
      setSubmissionStatus("error");
      setErrorMessage(err.message || "Unable to send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
      ref={sectionRef}
    >
      {/* ── Ambient background blobs ── */}
      <div className="contact-blob contact-blob--mint" aria-hidden="true" />
      <div className="contact-blob contact-blob--lavender" aria-hidden="true" />
      <div className="contact-blob contact-blob--soft" aria-hidden="true" />

      {/* ── Background checks (same as hero) ── */}
      <div className="contact-checks contact-checks--left" aria-hidden="true" />
      <div className="contact-checks contact-checks--right" aria-hidden="true" />

      {/* ── Section header ── */}
      <FadeIn className="contact-header">
        <div className="contact-header__label">
          <span className="contact-heading-mark" aria-hidden="true" />
          <span className="contact-eyebrow">Get In Touch</span>
        </div>
        <h2 id="contact-title" className="contact-heading">
          Let's Connect
        </h2>
        <p className="contact-subtitle">
          Have an idea, opportunity, or just want to say hi? I'd love to hear
          from you.
        </p>
      </FadeIn>

      {/* ── Content layout ── */}
      <motion.div
        className="contact-layout"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants(reduceMotion)}
      >
        {/* ── Form card ── */}
        <motion.div className="contact-card" variants={itemVariants(reduceMotion)}>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__row">
              <div className="contact-field">
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  placeholder=" "
                  value={formState.name}
                  onChange={handleChange}
                  required
                  aria-invalid={!!fieldErrors.name}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  className={`contact-input ${fieldErrors.name ? "border-red-500" : ""}`}
                />
                <label htmlFor="contact-name" className="contact-label">
                  Name
                </label>
                {fieldErrors.name && (
                  <span id="name-error" className="text-red-400 text-xs mt-1 block font-medium">
                    {fieldErrors.name}
                  </span>
                )}
              </div>
              <div className="contact-field">
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  placeholder=" "
                  value={formState.email}
                  onChange={handleChange}
                  required
                  aria-invalid={!!fieldErrors.email}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  className={`contact-input ${fieldErrors.email ? "border-red-500" : ""}`}
                />
                <label htmlFor="contact-email" className="contact-label">
                  Email
                </label>
                {fieldErrors.email && (
                  <span id="email-error" className="text-red-400 text-xs mt-1 block font-medium">
                    {fieldErrors.email}
                  </span>
                )}
              </div>
            </div>
            
            <div className="contact-field">
              <input
                type="text"
                name="subject"
                id="contact-subject"
                placeholder=" "
                value={formState.subject}
                onChange={handleChange}
                required
                aria-invalid={!!fieldErrors.subject}
                aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
                className={`contact-input ${fieldErrors.subject ? "border-red-500" : ""}`}
              />
              <label htmlFor="contact-subject" className="contact-label">
                Subject
              </label>
              {fieldErrors.subject && (
                <span id="subject-error" className="text-red-400 text-xs mt-1 block font-medium">
                  {fieldErrors.subject}
                </span>
              )}
            </div>

            <div className="contact-field">
              <textarea
                name="message"
                id="contact-message"
                placeholder=" "
                rows={5}
                value={formState.message}
                onChange={handleChange}
                required
                aria-invalid={!!fieldErrors.message}
                aria-describedby={fieldErrors.message ? "message-error" : undefined}
                className={`contact-input contact-textarea ${fieldErrors.message ? "border-red-500" : ""}`}
              />
              <label htmlFor="contact-message" className="contact-label">
                Message
              </label>
              {fieldErrors.message && (
                <span id="message-error" className="text-red-400 text-xs mt-1 block font-medium">
                  {fieldErrors.message}
                </span>
              )}
            </div>

            {/* General Status Messages */}
            {submissionStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl p-4 text-sm font-medium mb-4"
              >
                Thank you! Your message has been sent successfully.
              </motion.div>
            )}

            {submissionStatus === "error" && errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl p-4 text-sm font-medium mb-4"
              >
                {errorMessage}
              </motion.div>
            )}

            <button
              type="submit"
              className="contact-submit flex items-center justify-center gap-2"
              disabled={isSubmitting || submissionStatus === "success"}
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Sending Message...</span>
                </>
              ) : submissionStatus === "success" ? (
                <span className="contact-submit__check">✓ Message Sent!</span>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </motion.div>

        {/* ── Social icons ── */}
        <motion.div
          className="contact-socials"
          variants={containerVariants(reduceMotion)}
        >
          <motion.p
            className="contact-socials__heading"
            variants={itemVariants(reduceMotion)}
          >
            Or find me on
          </motion.p>
          <div className="contact-socials__grid">
            {socialLinks.map((link) => (
              <motion.a
                key={link.icon}
                href={link.href}
                target={link.icon === "email" ? undefined : "_blank"}
                rel="noreferrer"
                className="contact-social-btn"
                aria-label={link.label}
                variants={itemVariants(reduceMotion)}
                whileHover={{ y: -4, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                {icons[link.icon]}
                <span className="contact-social-btn__label">{link.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}