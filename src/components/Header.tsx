"use client";

import { Bell, Search } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  const now = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="h-14 border-b border-[var(--border)] px-6 flex items-center justify-between bg-[var(--navy-950)]/80 backdrop-blur sticky top-0 z-30">
      <div>
        <h1 className="text-base font-bold text-white font-sans">{title}</h1>
        {subtitle && (
          <p className="text-xs text-slate-500 font-mono">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <p className="text-xs text-slate-600 font-mono hidden md:block">{now}</p>

        <button className="w-8 h-8 rounded-md border border-[var(--border)] flex items-center justify-center text-slate-500 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all">
          <Search size={14} />
        </button>

        <button className="relative w-8 h-8 rounded-md border border-[var(--border)] flex items-center justify-center text-slate-500 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all">
          <Bell size={14} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[var(--accent)] rounded-full" />
        </button>

        <div className="h-5 w-px bg-[var(--border)]" />

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[var(--accent)] blink" />
          <span className="text-xs text-slate-400 font-mono">LIVE</span>
        </div>
      </div>
    </header>
  );
}
