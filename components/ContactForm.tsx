"use client";

import { useState } from "react";

type SubmitLike = { preventDefault: () => void; currentTarget: HTMLFormElement };

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: SubmitLike) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const formData = new FormData(form);
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const input = "w-full border border-[#c9b98f] rounded px-3 py-2 bg-white";

  if (status === "sent") {
    return (
      <div className="text-center py-10">
        <p className="font-display text-2xl">Thank you! ✨</p>
        <p className="mt-2 opacity-80">Your message has been sent. We&apos;ll get back to you soon.</p>
        <button onClick={() => setStatus("idle")} className="mt-6 underline text-sm">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" />
        </label>
      </p>
      <input className={input} name="name" placeholder="Your name" required />
      <input className={input} name="email" type="email" placeholder="Email address" required />
      <input className={input} name="phone" type="tel" placeholder="Phone number (optional)" />
      <textarea className={input} name="message" rows={5} placeholder="Your message" required />
      {status === "error" && (
        <p className="text-sm text-red-700">Message nahi bheja ja saka. Please dobara try karein.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-[#4a5233] text-[#f3e9d8] rounded py-2 disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
