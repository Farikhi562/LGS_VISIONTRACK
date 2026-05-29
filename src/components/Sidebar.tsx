"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Upload,
  ScanSearch,
  FileText,
  Bot,
  Settings,
  Activity,
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/detection", label: "Hasil Deteksi", icon: ScanSearch },
  { href: "/reports", label: "Laporan", icon: FileText },
  { href: "/chatbot", label: "VisionBot AI", icon: Bot, badge: "BETA" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 flex flex-col border-r border-[var(--border)] bg-[var(--navy-900)] z-40">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-[var(--accent-dim)] border border-[var(--accent)] flex items-center justify-center accent-glow">
            <Activity size={16} className="text-[var(--accent)]" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-wide text-white font-sans">
              LGS VisionTrack
            </p>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">
              v0.1.0 · dev
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="px-2 mb-2 text-[10px] text-slate-600 font-mono tracking-widest uppercase">
          Main Menu
        </p>
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-150 group relative",
                isActive
                  ? "bg-[var(--accent-dim)] text-[var(--accent)] border border-[var(--border)]"
                  : "text-slate-400 hover:text-white hover:bg-[var(--navy-800)]"
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-[var(--accent)] rounded-r-full" />
              )}
              <Icon
                size={16}
                className={clsx(
                  "flex-shrink-0",
                  isActive ? "text-[var(--accent)]" : "text-slate-500 group-hover:text-slate-300"
                )}
              />
              <span className="flex-1 font-sans">{label}</span>
              {badge && (
                <span className="text-[9px] font-mono bg-blue-500/20 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-[var(--border)] space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-slate-500 hover:text-white hover:bg-[var(--navy-800)] transition-all"
        >
          <Settings size={16} />
          <span className="font-sans">Settings</span>
        </Link>
        {/* User info */}
        <div className="mt-3 px-3 py-2.5 rounded-md bg-[var(--navy-800)] border border-[var(--border)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[var(--accent-dim)] border border-[var(--border)] flex items-center justify-center text-[10px] font-bold text-[var(--accent)] font-mono">
              FZ
            </div>
            <div>
              <p className="text-xs font-medium text-white">Fauzan</p>
              <p className="text-[10px] text-slate-500 font-mono">Junior AI Eng.</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
