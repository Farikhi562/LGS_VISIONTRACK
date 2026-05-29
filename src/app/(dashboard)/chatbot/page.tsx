"use client";

import Header from "@/components/Header";
import { dummyChatHistory, type ChatMessage as ChatMessageType } from "@/data/dummy";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

function ChatMessageBubble({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";
  const time = new Date(message.timestamp).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-lg bg-[var(--accent-dim)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
          <Bot size={15} className="text-[var(--accent)]" />
        </div>
      )}

      <div
        className={`max-w-[78%] rounded-xl border px-4 py-3 ${
          isUser
            ? "bg-[var(--accent)] text-[var(--navy-950)] border-[var(--accent)]"
            : "bg-[var(--navy-900)] text-slate-300 border-[var(--border)]"
        }`}
      >
        <div className="flex items-center gap-2 mb-1">
          <span
            className={`text-[10px] font-mono uppercase tracking-wider ${
              isUser ? "text-[var(--navy-950)]/70" : "text-[var(--accent)]"
            }`}
          >
            {isUser ? "Fauzan" : "VisionBot"}
          </span>
          <span
            className={`text-[10px] font-mono ${
              isUser ? "text-[var(--navy-950)]/60" : "text-slate-600"
            }`}
          >
            {time}
          </span>
        </div>
        <p className="text-sm leading-relaxed font-sans whitespace-pre-wrap">
          {message.content}
        </p>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-lg bg-[var(--navy-800)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
          <User size={15} className="text-slate-400" />
        </div>
      )}
    </div>
  );
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessageType[]>(dummyChatHistory);
  const [inputValue, setInputValue] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isReplying]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isReplying) return;

    const userMessage: ChatMessageType = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedInput,
      timestamp: new Date().toISOString(),
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInputValue("");
    setIsReplying(true);

    window.setTimeout(() => {
      const assistantMessage: ChatMessageType = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Saya sudah menerima pertanyaan Anda. Untuk versi awal ini, respons masih dummy. Nanti respons akan dihubungkan ke data laporan dan pipeline AI LGS VisionTrack.",
        timestamp: new Date().toISOString(),
      };

      setMessages((currentMessages) => [...currentMessages, assistantMessage]);
      setIsReplying(false);
    }, 800);
  };

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="VisionBot AI"
        subtitle="Asisten AI untuk membaca laporan deteksi"
      />

      <main className="flex-1 p-6 min-h-0">
        <section className="card h-[calc(100vh-104px)] flex flex-col overflow-hidden">
          <div className="border-b border-[var(--border)] p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-dim)] border border-[var(--accent)] flex items-center justify-center accent-glow">
                <Bot size={20} className="text-[var(--accent)]" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white font-sans">
                  VisionBot Assistant
                </h2>
                <p className="text-xs text-slate-500 font-mono">
                  Dummy mode · belum terhubung ke API AI
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2 rounded-md bg-[var(--accent-dim)] border border-[var(--border)] px-3 py-1.5">
              <Sparkles size={12} className="text-[var(--accent)]" />
              <span className="text-[10px] text-[var(--accent)] font-mono uppercase tracking-wider">
                Beta UI
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[var(--navy-950)]/45 scanline">
            {messages.map((message) => (
              <ChatMessageBubble key={message.id} message={message} />
            ))}

            {isReplying && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-dim)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
                  <Bot size={15} className="text-[var(--accent)]" />
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--navy-900)] px-4 py-3">
                  <p className="text-xs text-slate-500 font-mono blink">
                    VisionBot sedang mengetik...
                  </p>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border)] p-4 flex gap-3 bg-[var(--navy-900)]"
          >
            <input
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Tanyakan sesuatu tentang laporan deteksi..."
              className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--navy-950)] px-4 py-3 text-sm text-white font-sans outline-none placeholder:text-slate-600 focus:border-[var(--accent)] transition-all"
            />

            <button
              type="submit"
              disabled={!inputValue.trim() || isReplying}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-bold text-[var(--navy-950)] font-sans hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 transition-all"
            >
              <Send size={16} />
              <span className="hidden sm:inline">Kirim</span>
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
