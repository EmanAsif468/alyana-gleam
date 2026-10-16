"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

type SubmitLike = { preventDefault: () => void; currentTarget: HTMLFormElement };

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: SubmitLike) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // spam se bachao: yeh chhupa hua box sirf bots bharte hain
    if (data.get("bot-field")) {
      form.reset();
      setStatus("sent");
      return;
    }

    setStatus("sending");
    const { error } = await supabase.from("messages").insert({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? "") || null,
      message: String(data.get("message") ?? ""),
    });

    if (error) {
      setStatus("error");
      return;
    }
    form.reset();
    setStatus("sent");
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
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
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