import Header from "@/components/Header";
import Badge from "@/components/ui/Badge";
import { dummyReports } from "@/data/dummy";
import { FileText, Download, Eye, Layers } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Laporan"
        subtitle="Riwayat dan unduh laporan hasil deteksi"
      />

      <main className="flex-1 p-6 space-y-5">
        {/* Top actions */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500 font-mono">
            {dummyReports.length} laporan tersedia
          </p>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[var(--accent-dim)] border border-[var(--accent)] text-[var(--accent)] text-xs font-mono hover:bg-[var(--accent)] hover:text-[var(--navy-950)] transition-all">
            <Download size={13} />
            Export Semua (CSV)
          </button>
        </div>

        {/* Report cards */}
        <div className="space-y-3">
          {dummyReports.map((r) => (
            <div
              key={r.id}
              className="card p-4 flex items-center gap-4 hover:border-[var(--accent)]/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--navy-800)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
                <FileText size={18} className="text-[var(--accent)]" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-sans font-medium truncate">
                  {r.title}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] text-slate-500 font-mono">
                    {new Date(r.createdAt).toLocaleString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                    <Layers size={10} />
                    {r.totalObjects} objek
                  </span>
                  <Badge
                    variant={r.status === "ready" ? "success" : "warning"}
                    label={r.status}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--border)] text-[10px] text-slate-400 font-mono hover:text-white hover:border-slate-500 transition-all">
                  <Eye size={11} />
                  Preview
                </button>
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--accent-dim)] border border-[var(--accent)] text-[10px] text-[var(--accent)] font-mono hover:bg-[var(--accent)] hover:text-[var(--navy-950)] transition-all">
                  <Download size={11} />
                  PDF
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state placeholder */}
        <div className="card p-6 border-dashed text-center">
          <p className="text-xs text-slate-600 font-mono">
            Laporan baru akan muncul otomatis setelah analisis selesai.
          </p>
        </div>
      </main>
    </div>
  );
}
