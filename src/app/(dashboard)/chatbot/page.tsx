"use client";

import Header from "@/components/Header";
import {
  dummyChatHistory,
  type ChatMessage as ChatMessageType,
} from "@/data/dummy";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

const SUGGESTED_QUESTIONS = [
  "Ringkas hasil deteksi hari ini.",
  "Objek apa yang paling sering terdeteksi?",
  "Apakah ada anomali dari laporan terakhir?",
];

function createMessageId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatMessageTime(timestamp: string) {
  return new Date(timestamp).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ChatMessageBubble({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex max-w-[82%] gap-3 ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <div
          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
            isUser
              ? "border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]"
              : "border-[var(--border)] bg-[var(--navy-800)] text-slate-400"
          }`}
        >
          {isUser ? <User size={15} /> : <Bot size={15} />}
        </div>

        <div className={isUser ? "text-right" : "text-left"}>
          <div
            className={`rounded-xl border px-4 py-3 ${
              isUser
                ? "border-[var(--accent)] bg-[var(--accent-dim)] text-white"
                : "border-[var(--border)] bg-[var(--navy-900)] text-slate-300"
            }`}
          >
            <p className="whitespace-pre-wrap text-sm leading-relaxed font-mono">
              {message.content}
            </p>
          </div>

          <p className="mt-1 text-[10px] text-slate-600 font-mono">
            {isUser ? "You" : "VisionBot"} ·{" "}
            {formatMessageTime(message.timestamp)}
          </p>
        </div>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex max-w-[82%] gap-3">
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--navy-800)] text-slate-400">
          <Bot size={15} />
        </div>

        <div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--navy-900)] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)] [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)] [animation-delay:300ms]" />
              <span className="ml-2 text-xs text-slate-500 font-mono">
                VisionBot is typing...
              </span>
            </div>
          </div>

          <p className="mt-1 text-[10px] text-slate-600 font-mono">
            Assistant
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ChatbotPage() {
  const [messages, setMessages] =
    useState<ChatMessageType[]>(dummyChatHistory);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isTyping]);

  function sendMessage(content: string) {
    const trimmedContent = content.trim();

    if (!trimmedContent || isTyping) {
      return;
    }

    const userMessage: ChatMessageType = {
      id: createMessageId(),
      role: "user",
      content: trimmedContent,
      timestamp: new Date().toISOString(),
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInputValue("");
    setIsTyping(true);

    window.setTimeout(() => {
      const assistantMessage: ChatMessageType = {
        id: createMessageId(),
        role: "assistant",
        content:
          "Saya sudah menerima pertanyaan Anda. Untuk saat ini VisionBot masih menggunakan respons dummy sebelum integrasi AI diaktifkan oleh tim AI/ML.",
        timestamp: new Date().toISOString(),
      };

      setMessages((currentMessages) => [
        ...currentMessages,
        assistantMessage,
      ]);
      setIsTyping(false);
    }, 2000);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(inputValue);
  }

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="VisionBot AI"
        subtitle="Asisten AI untuk membaca laporan deteksi"
      />

      <main className="flex-1 p-6">
        <section className="card flex h-[calc(100vh-7rem)] flex-col overflow-hidden">
          <div className="border-b border-[var(--border)] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent)] bg-[var(--accent-dim)] accent-glow">
                <Bot size={22} className="text-[var(--accent)]" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-white font-sans">
                    VisionBot Assistant
                  </h2>

                  <span className="rounded-full border border-[var(--accent)] bg-[var(--accent-dim)] px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
                    Dummy Mode
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-500 font-mono">
                  Tanya ringkasan laporan, hasil deteksi, atau insight data
                  VisionTrack.
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--navy-800)]/40 p-3">
              <div className="mb-1 flex items-center gap-2">
                <Sparkles size={13} className="text-[var(--accent)]" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
                  Suggested Questions
                </span>
              </div>

              <p className="mb-3 text-xs leading-relaxed text-slate-500 font-mono">
                Pilih salah satu pertanyaan cepat di bawah ini atau ketik
                pertanyaan manual.
              </p>

              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isTyping}
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-[var(--border)] bg-[var(--navy-900)] px-3 py-1.5 text-xs text-slate-400 transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50 font-mono"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {messages.map((message) => (
              <ChatMessageBubble key={message.id} message={message} />
            ))}

            {isTyping && <TypingIndicator />}

            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border)] bg-[var(--navy-950)]/70 p-4"
          >
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <label
                  htmlFor="chat-input"
                  className="mb-2 block text-[10px] font-mono uppercase tracking-wider text-slate-600"
                >
                  Message
                </label>

                <textarea
                  id="chat-input"
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder="Contoh: Ringkas hasil deteksi hari ini..."
                  rows={2}
                  className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--navy-900)] px-3 py-2 text-sm text-white outline-none font-mono placeholder:text-slate-600 focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="flex h-[42px] items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-dim)] px-4 text-xs font-mono font-semibold text-[var(--accent)] transition-all hover:bg-[var(--accent)] hover:text-[var(--navy-950)] disabled:cursor-not-allowed disabled:border-[var(--border)] disabled:bg-[var(--navy-800)] disabled:text-slate-600"
              >
                <Send size={14} />
                Kirim
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}