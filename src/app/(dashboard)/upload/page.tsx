"use client";

import Header from "@/components/Header";
import { Upload, FileImage, FileVideo, X, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface QueuedFile {
  id: string;
  name: string;
  size: number;
  type: "image" | "video";
  status: "queued" | "uploading" | "done";
}

export default function UploadPage() {
  const [files, setFiles] = useState<QueuedFile[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const addFile = (fileList: FileList | null) => {
    if (!fileList) return;
    const newFiles: QueuedFile[] = Array.from(fileList).map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: f.size,
      type: f.type.startsWith("video") ? "video" : "image",
      status: "queued",
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) =>
    setFiles((prev) => prev.filter((f) => f.id !== id));

  const simulateUpload = () => {
    setFiles((prev) => prev.map((f) => ({ ...f, status: "uploading" })));
    setTimeout(() => {
      setFiles((prev) => prev.map((f) => ({ ...f, status: "done" })));
    }, 1800);
  };

  const formatSize = (bytes: number) =>
    bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

  return (
    <div className="flex flex-col flex-1">
      <Header title="Upload" subtitle="Upload gambar atau video untuk dianalisis" />

      <main className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-5">
        {/* Dropzone */}
        <div
          className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center gap-4 cursor-pointer transition-all ${
            dragOver
              ? "border-[var(--accent)] bg-[var(--accent-dim)]"
              : "border-[var(--border)] hover:border-[var(--accent)]/50 hover:bg-[var(--navy-800)]/50"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            addFile(e.dataTransfer.files);
          }}
          onClick={() => document.getElementById("file-input")?.click()}
        >
          <div className="w-16 h-16 rounded-2xl bg-[var(--accent-dim)] border border-[var(--border)] flex items-center justify-center">
            <Upload size={28} className="text-[var(--accent)]" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-white font-sans">
              Drag & drop file ke sini
            </p>
            <p className="text-xs text-slate-500 font-mono mt-1">
              atau klik untuk browse · JPG, PNG, MP4, AVI · Maks 100MB
            </p>
          </div>
          <input
            id="file-input"
            type="file"
            multiple
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => addFile(e.target.files)}
          />
        </div>

        {/* File queue */}
        {files.length > 0 && (
          <div className="card p-4 space-y-2">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-white font-sans">
                Antrian Upload ({files.length})
              </p>
              <button
                onClick={() => setFiles([])}
                className="text-xs text-slate-500 font-mono hover:text-red-400 transition-colors"
              >
                Hapus semua
              </button>
            </div>

            {files.map((f) => (
              <div
                key={f.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-[var(--navy-800)] border border-[var(--border)]"
              >
                <div className="w-8 h-8 rounded-md bg-[var(--navy-700)] flex items-center justify-center flex-shrink-0">
                  {f.type === "video" ? (
                    <FileVideo size={16} className="text-blue-400" />
                  ) : (
                    <FileImage size={16} className="text-[var(--accent)]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white font-mono truncate">{f.name}</p>
                  <p className="text-[10px] text-slate-500 font-mono">
                    {formatSize(f.size)} · {f.type}
                  </p>
                  {f.status === "uploading" && (
                    <div className="mt-1 h-0.5 bg-[var(--navy-700)] rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--accent)] animate-pulse" style={{ width: "60%" }} />
                    </div>
                  )}
                </div>
                {f.status === "done" ? (
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                ) : (
                  <button onClick={() => removeFile(f.id)}>
                    <X size={14} className="text-slate-600 hover:text-red-400 transition-colors" />
                  </button>
                )}
              </div>
            ))}

            <button
              onClick={simulateUpload}
              disabled={files.every((f) => f.status === "done")}
              className="w-full mt-3 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--navy-950)] text-sm font-bold font-sans hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {files.every((f) => f.status === "done")
                ? "✓ Upload Selesai — Analisis Berjalan"
                : `Upload & Analisis ${files.length} File`}
            </button>
          </div>
        )}

        {/* Info */}
        <div className="card p-4">
          <p className="text-xs text-slate-500 font-mono uppercase tracking-wider mb-2">
            Catatan
          </p>
          <ul className="space-y-1 text-xs text-slate-400 font-mono">
            <li>• Format didukung: JPG, PNG, WEBP, MP4, AVI, MOV</li>
            <li>• Ukuran maks per file: 100 MB</li>
            <li>• Hasil deteksi tersedia di halaman <span className="text-[var(--accent)]">Hasil Deteksi</span></li>
            <li>• Processing time estimasi: 1–10 detik per file</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
