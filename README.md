# LGS VisionTrack — Dashboard SaaS

> **Internal Project — Lamjaya Global Solusi**
> Computer Vision Detection Dashboard

---

## 📋 Deskripsi

LGS VisionTrack adalah dashboard SaaS berbasis web untuk menjalankan dan memantau analisis computer vision. Platform ini memungkinkan user untuk mengupload gambar/video, menjalankan deteksi objek berbasis AI, dan melihat hasilnya dalam dashboard yang interaktif.

---

## 🛠 Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Fonts | Syne + JetBrains Mono (Google Fonts) |
| Data | Dummy lokal (`src/data/dummy.ts`) |

---

## 🚀 Cara Menjalankan (Development)

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan development server

```bash
npm run dev
```

### 3. Buka di browser

```
http://localhost:3000
```

---

## 📁 Struktur Folder

```
src/
├── app/
│   ├── (dashboard)/          # Route group — layout dengan Sidebar
│   │   ├── layout.tsx         # Layout wrapper (inject Sidebar)
│   │   ├── page.tsx           # ✅ Dashboard utama
│   │   ├── upload/
│   │   │   └── page.tsx       # ✅ Upload gambar/video
│   │   ├── detection/
│   │   │   └── page.tsx       # ✅ Hasil deteksi (dummy)
│   │   ├── reports/
│   │   │   └── page.tsx       # ✅ Laporan & riwayat
│   │   └── chatbot/
│   │       └── page.tsx       # 🔧 TODO: UI Chatbot (task Fauzan)
│   ├── layout.tsx             # Root layout (font, metadata)
│   └── globals.css            # Global styles
│
├── components/
│   ├── Sidebar.tsx            # ✅ Navigasi sidebar
│   ├── Header.tsx             # ✅ Header per halaman
│   └── ui/
│       ├── StatCard.tsx       # ✅ Kartu statistik
│       └── Badge.tsx          # ✅ Badge status
│
└── data/
    └── dummy.ts               # ✅ Data dummy lokal (sementara)
```

---

## 🗺 Halaman yang Tersedia

| Route | Status | Keterangan |
|---|---|---|
| `/` | ✅ Done | Dashboard utama & statistik |
| `/upload` | ✅ Done | Upload file + simulasi antrian |
| `/detection` | ✅ Done | Daftar hasil deteksi (dummy) |
| `/reports` | ✅ Done | Daftar laporan + download button |
| `/chatbot` | 🔧 TODO | **Task aktif Fauzan** |

---

## 🧪 Task Aktif

### [TASK-01] Chatbot UI — `src/app/(dashboard)/chatbot/page.tsx`

**Assignee:** Fauzan (Junior AI Engineer)
**Deadline:** Jumat, 06 Juni 2025 · 17.00 WIB

**Yang harus dikerjakan:**
1. Buat komponen `ChatMessage` untuk menampilkan satu pesan (user/assistant)
2. Tambah state `messages` dan `inputValue` menggunakan `useState`
3. Tampilkan riwayat chat dari `dummyChatHistory` (lihat `src/data/dummy.ts`)
4. Buat input field + tombol kirim di bagian bawah halaman
5. Saat user kirim pesan → tambahkan ke daftar, lalu tambahkan respons dummy setelah 800ms delay
6. Scroll otomatis ke bawah setiap ada pesan baru (`useRef` + `scrollIntoView`)
7. Styling harus konsisten dengan design system yang sudah ada

**Belum perlu:**
- Integrasi AI nyata
- Backend API
- Persistensi data

**Referensi type:**
```ts
interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#060b18` (navy-950) |
| Card | `#0a1020` (navy-900) |
| Accent | `#00e5c3` (teal) |
| Border | `rgba(0,229,195,0.15)` |
| Font heading | Syne |
| Font mono/data | JetBrains Mono |

---

## ⚠️ Catatan Developer

- Data di `src/data/dummy.ts` bersifat **sementara** — akan diganti dengan API call ke backend nantinya
- Jangan hardcode data di komponen — selalu ambil dari `src/data/dummy.ts`
- Semua komponen baru masuk ke `src/components/` atau `src/components/ui/`
- Gunakan `"use client"` hanya jika komponen butuh interaktivitas (useState, event handler)

---

*Last updated: Mei 2025 · Tim LGS Engineering*
