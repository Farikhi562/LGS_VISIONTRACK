import Header from "@/components/Header";
import StatCard from "@/components/ui/StatCard";
import Badge from "@/components/ui/Badge";
import { dashboardStats, dummyDetections } from "@/data/dummy";
import {
  BarChart2,
  CheckCircle2,
  Cpu,
  Clock,
  ScanSearch,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const recent = dummyDetections.slice(0, 4);

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Dashboard"
        subtitle="Ringkasan aktivitas deteksi hari ini"
      />

      <main className="flex-1 p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Analisis"
            value={dashboardStats.totalAnalysis}
            sub="semua waktu"
            icon={BarChart2}
            accent
          />
          <StatCard
            label="Success Rate"
            value={`${dashboardStats.successRate}%`}
            sub="7 hari terakhir"
            icon={CheckCircle2}
            trend="up"
          />
          <StatCard
            label="Active Jobs"
            value={dashboardStats.activeJobs}
            sub="sedang berjalan"
            icon={Cpu}
          />
          <StatCard
            label="Avg. Processing"
            value={`${(dashboardStats.avgProcessingTime / 1000).toFixed(1)}s`}
            sub="per file"
            icon={Clock}
            trend="down"
          />
        </div>

        {/* Weekly Chart + Recent */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Weekly bar chart (pure CSS) */}
          <div className="card p-4 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-white font-sans">
                Tren Deteksi Mingguan
              </p>
              <span className="text-xs text-slate-500 font-mono">objek terdeteksi / hari</span>
            </div>
            <div className="flex items-end gap-3 h-32">
              {dashboardStats.weeklyTrend.map((d) => {
                const pct = (d.count / 40) * 100;
                return (
                  <div
                    key={d.day}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-[10px] text-slate-500 font-mono">
                      {d.count}
                    </span>
                    <div className="w-full rounded-t-sm bg-[var(--navy-800)] flex items-end" style={{ height: "96px" }}>
                      <div
                        className="w-full rounded-t-sm bg-[var(--accent)]/70 transition-all"
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-600 font-mono">
                      {d.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick stats */}
          <div className="card p-4 flex flex-col justify-between">
            <p className="text-sm font-semibold text-white font-sans mb-4">
              Objek Hari Ini
            </p>
            <div className="text-4xl font-bold font-mono gradient-text mb-1">
              {dashboardStats.objectsDetectedToday}
            </div>
            <p className="text-xs text-slate-500 font-mono mb-4">objek berhasil dideteksi</p>
            <div className="space-y-2">
              {[
                { label: "Person", pct: 62 },
                { label: "Vehicle", pct: 28 },
                { label: "Other", pct: 10 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-slate-400 font-mono">{item.label}</span>
                    <span className="text-xs text-slate-500 font-mono">{item.pct}%</span>
                  </div>
                  <div className="h-1 bg-[var(--navy-800)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent)] rounded-full"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Detections */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ScanSearch size={15} className="text-[var(--accent)]" />
              <p className="text-sm font-semibold text-white font-sans">
                Deteksi Terbaru
              </p>
            </div>
            <Link
              href="/detection"
              className="flex items-center gap-1 text-xs text-[var(--accent)] font-mono hover:underline"
            >
              Lihat semua <ArrowRight size={12} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  {["File", "Tipe", "Objek", "Confidence", "Status"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left pb-2 text-slate-600 uppercase tracking-wider font-normal"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {recent.map((d) => (
                  <tr key={d.id} className="hover:bg-[var(--navy-800)] transition-colors">
                    <td className="py-3 text-slate-300 truncate max-w-[160px]">
                      {d.filename}
                    </td>
                    <td className="py-3">
                      <span className="uppercase text-slate-500">{d.type}</span>
                    </td>
                    <td className="py-3 text-slate-300">
                      {d.objectsFound.reduce((a, b) => a + b.count, 0) || "—"}
                    </td>
                    <td className="py-3 text-[var(--accent)]">
                      {d.confidence > 0 ? `${d.confidence}%` : "—"}
                    </td>
                    <td className="py-3">
                      <Badge
                        variant={
                          d.status === "completed"
                            ? "success"
                            : d.status === "processing"
                            ? "warning"
                            : "error"
                        }
                        label={d.status}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
