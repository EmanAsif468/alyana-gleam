"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignUp() {
    const { error } = await supabase.auth.signUp({ email, password });
    setMessage(error ? error.message : "Signup successful!");
  }

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setMessage(error.message);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="flex w-80 flex-col gap-3">
        <h1 className="text-2xl font-bold">Login</h1>
        <input
          className="rounded border bg-white p-2 text-black"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="rounded border bg-white p-2 text-black"
          type="password"
          placeholder="Password (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="rounded bg-blue-600 p-2 text-white" onClick={handleLogin}>
          Login
        </button>
        <button className="rounded border p-2" onClick={handleSignUp}>
          Sign up
        </button>
        {message && <p className="text-sm">{message}</p>}
      </div>
    </main>
  );
}