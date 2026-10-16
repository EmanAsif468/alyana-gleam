"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";

type Message = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [note, setNote] = useState("");

  async function loadMessages() {
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      setLoggedIn(false);
      setLoading(false);
      return;
    }
    setLoggedIn(true);
    const res = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (res.error) setNote("Messages load nahi hue: " + res.error.message);
    setMessages((res.data as Message[]) ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function toggleRead(m: Message) {
    const { data, error } = await supabase
      .from("messages")
      .update({ is_read: !m.is_read })
      .eq("id", m.id)
      .select();
    if (error) setNote("Update fail: " + error.message);
    else if (!data || data.length === 0) setNote("Update nahi hua. Dobara login karke try karo.");
    else loadMessages();
  }

  async function handleDelete(id: string) {
    if (!confirm("Is message ko hamesha ke liye delete karna hai?")) return;
    const { data, error } = await supabase
      .from("messages")
      .delete()
      .eq("id", id)
      .select();
    if (error) setNote("Delete fail: " + error.message);
    else if (!data || data.length === 0) setNote("Delete nahi hua. Dobara login karke try karo.");
    else loadMessages();
  }

  if (loading) {
    return <main className="flex-1 pattern-bg text-[#f3e9d8] p-10">Loading...</main>;
  }

  if (!loggedIn) {
    return (
      <main className="flex-1 pattern-bg text-[#f3e9d8] p-10">
        <p>Pehle admin login karo.</p>
        <Link href="/admin" className="underline">
          Login page
        </Link>
      </main>
    );
  }

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <main className="flex-1 pattern-bg text-[#f3e9d8] p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <Link href="/admin" className="text-sm opacity-80">
          ← Back to admin
        </Link>
        <h1 className="text-2xl tracking-[0.2em] mt-4">
          MESSAGES ({messages.length})
        </h1>
        <p className="text-sm opacity-80 mt-1 mb-8">{unread} unread</p>
        {note && <p className="mb-4 text-sm">{note}</p>}
        {messages.length === 0 && <p>Abhi koi message nahi aaya.</p>}

        <div className="space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`bg-[#f3e9d8] text-[#3b4226] rounded-xl p-5 ${
                m.is_read ? "opacity-70" : "border-l-4 border-[#c9a45c]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">
                    {m.name}{" "}
                    {!m.is_read && (
                      <span className="ml-2 text-xs bg-[#4a5233] text-[#f3e9d8] rounded px-2 py-0.5">
                        NEW
                      </span>
                    )}
                  </p>
                  {m.email && <p className="text-sm">{m.email}</p>}
                  {m.phone && <p className="text-sm">{m.phone}</p>}
                </div>
                <p className="text-xs opacity-70">
                  {new Date(m.created_at).toLocaleString()}
                </p>
              </div>

              <p className="mt-3 whitespace-pre-wrap">{m.message}</p>

              <div className="mt-4 flex items-center gap-4 text-sm">
                <button onClick={() => toggleRead(m)} className="underline">
                  {m.is_read ? "Mark as unread" : "Mark as read"}
                </button>
                <button
                  onClick={() => handleDelete(m.id)}
                  className="ml-auto text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}