import Header from "@/components/Header";
import Badge from "@/components/ui/Badge";
import { dummyDetections, DetectionResult } from "@/data/dummy";
import { Clock, Layers } from "lucide-react";

function DetectionCard({ d }: { d: DetectionResult }) {
  const totalObjects = d.objectsFound.reduce((a, b) => a + b.count, 0);

  return (
    <div className="card p-4 hover:border-[var(--accent)]/30 transition-all">
      <div className="flex gap-4">
        {/* Thumbnail */}
        <img
          src={d.thumbnail}
          alt={d.filename}
          className="w-20 h-14 rounded-md object-cover flex-shrink-0 border border-[var(--border)]"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium text-white font-sans truncate">
              {d.filename}
            </p>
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
          </div>

          <div className="flex items-center gap-3 mt-1.5">
            <span className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
              <Clock size={10} />
              {new Date(d.uploadedAt).toLocaleString("id-ID", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            {d.processingTime > 0 && (
              <span className="text-[10px] text-slate-600 font-mono">
                {(d.processingTime / 1000).toFixed(1)}s processing
              </span>
            )}
            {d.confidence > 0 && (
              <span className="text-[10px] text-[var(--accent)] font-mono">
                {d.confidence}% avg conf.
              </span>
            )}
          </div>

          {/* Object labels */}
          {d.objectsFound.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {d.objectsFound.map((obj) => (
                <span
                  key={obj.label}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--navy-800)] border border-[var(--border)] text-[10px] font-mono"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: obj.color }}
                  />
                  <span className="text-slate-300">{obj.label}</span>
                  <span className="text-slate-600">×{obj.count}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      {d.status === "completed" && (
        <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between">
          <span className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
            <Layers size={10} />
            {totalObjects} objek terdeteksi
          </span>
          <button className="text-[10px] text-[var(--accent)] font-mono hover:underline">
            Lihat detail →
          </button>
        </div>
      )}

      {d.status === "processing" && (
        <div className="mt-3 pt-3 border-t border-[var(--border)]">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1 bg-[var(--navy-800)] rounded-full overflow-hidden">
              <div className="h-full bg-amber-400 animate-pulse" style={{ width: "45%" }} />
            </div>
            <span className="text-[10px] text-amber-400 font-mono blink">Memproses...</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DetectionPage() {
  const completed = dummyDetections.filter((d) => d.status === "completed");
  const others = dummyDetections.filter((d) => d.status !== "completed");

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Hasil Deteksi"
        subtitle={`${dummyDetections.length} total · ${completed.length} selesai`}
      />

      <main className="flex-1 p-6 space-y-5">
        {/* Filter bar */}
        <div className="flex items-center gap-2">
          {["Semua", "Completed", "Processing", "Failed"].map((f) => (
            <button
              key={f}
              className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-all ${
                f === "Semua"
                  ? "bg-[var(--accent-dim)] border-[var(--accent)] text-[var(--accent)]"
                  : "border-[var(--border)] text-slate-500 hover:text-white hover:border-slate-500"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="space-y-3">
          {[...others, ...completed].map((d) => (
            <DetectionCard key={d.id} d={d} />
          ))}
        </div>
      </main>
    </div>
  );
}
