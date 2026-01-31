"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "../common";
import { API_BASE_URL } from "@/config/api";

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
          setErrorMessage(data.error ?? "Validation failed");
        } else {
          setErrorMessage(data.error ?? "Something went wrong");
        }
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setErrorMessage("Failed to connect. Please try again later.");
      setStatus("error");
    }
  }

  const isDisabled = status === "loading";

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
      className="py-6 sm:py-8 lg:py-10"
      id="contact"
    >
      <SectionHeader
        title="Let's Connect!"
        subtitle="Have a project in mind or just want to say hello? Feel free to reach out!"
      />

      <form
        className="space-y-5 max-w-xl"
        onSubmit={handleSubmit}
        suppressHydrationWarning
      >
        {status === "success" && (
          <div
            className="p-4 rounded-xl bg-[var(--accent-muted)] border border-[var(--accent)]/30 text-[var(--accent)]"
            role="alert"
          >
            Thanks! Your message was sent. I&apos;ll get back to you soon.
          </div>
        )}

        {status === "error" && errorMessage && (
          <div
            className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400"
            role="alert"
          >
            {errorMessage}
          </div>
        )}

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-[var(--foreground)] mb-2"
          >
            Your Name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isDisabled}
            className="w-full px-4 py-3 rounded-xl bg-[var(--background-elevated)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-all min-h-[48px] disabled:opacity-50 disabled:cursor-not-allowed"
            suppressHydrationWarning
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[var(--foreground)] mb-2"
          >
            Your Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="eg. someone@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isDisabled}
            className="w-full px-4 py-3 rounded-xl bg-[var(--background-elevated)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-all min-h-[48px] disabled:opacity-50 disabled:cursor-not-allowed"
            suppressHydrationWarning
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-[var(--foreground)] mb-2"
          >
            Your Message
          </label>
          <textarea
            id="message"
            placeholder="Hello! I'd love to collaborate with you."
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={isDisabled}
            className="w-full px-4 py-3 rounded-xl bg-[var(--background-elevated)] border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-all resize-none min-h-[120px] disabled:opacity-50 disabled:cursor-not-allowed"
            suppressHydrationWarning
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-400">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          className="w-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-xl transition-colors min-h-[48px]"
          suppressHydrationWarning
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>
      </form>
    </motion.section>
  );
}
