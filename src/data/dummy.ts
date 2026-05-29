// src/data/dummy.ts
// Data dummy lokal untuk LGS VisionTrack — akan diganti API nanti

export type DetectionStatus = "completed" | "processing" | "failed";

export interface DetectionResult {
  id: string;
  filename: string;
  type: "image" | "video";
  uploadedAt: string;
  status: DetectionStatus;
  objectsFound: DetectedObject[];
  confidence: number;
  processingTime: number; // ms
  thumbnail: string;
}

export interface DetectedObject {
  label: string;
  confidence: number;
  count: number;
  color: string;
}

export interface ReportSummary {
  id: string;
  title: string;
  createdAt: string;
  detectionId: string;
  totalObjects: number;
  status: "ready" | "generating";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

// ---------- Detection Results ----------
export const dummyDetections: DetectionResult[] = [
  {
    id: "det-001",
    filename: "parking_lot_cam_A.jpg",
    type: "image",
    uploadedAt: "2025-05-30T08:12:00Z",
    status: "completed",
    confidence: 94.2,
    processingTime: 1240,
    thumbnail: "https://placehold.co/120x80/0a1020/00e5c3?text=CAM-A",
    objectsFound: [
      { label: "Car", confidence: 96, count: 12, color: "#00e5c3" },
      { label: "Truck", confidence: 91, count: 3, color: "#3b82f6" },
      { label: "Person", confidence: 88, count: 7, color: "#f59e0b" },
    ],
  },
  {
    id: "det-002",
    filename: "warehouse_footage.mp4",
    type: "video",
    uploadedAt: "2025-05-30T07:45:00Z",
    status: "completed",
    confidence: 89.7,
    processingTime: 8500,
    thumbnail: "https://placehold.co/120x80/0a1020/3b82f6?text=VIDEO",
    objectsFound: [
      { label: "Forklift", confidence: 93, count: 2, color: "#00e5c3" },
      { label: "Person", confidence: 90, count: 15, color: "#f59e0b" },
      { label: "Box", confidence: 85, count: 47, color: "#8b5cf6" },
    ],
  },
  {
    id: "det-003",
    filename: "traffic_intersection.jpg",
    type: "image",
    uploadedAt: "2025-05-29T15:33:00Z",
    status: "processing",
    confidence: 0,
    processingTime: 0,
    thumbnail: "https://placehold.co/120x80/0a1020/f59e0b?text=PROC",
    objectsFound: [],
  },
  {
    id: "det-004",
    filename: "store_entrance.jpg",
    type: "image",
    uploadedAt: "2025-05-29T11:20:00Z",
    status: "failed",
    confidence: 0,
    processingTime: 340,
    thumbnail: "https://placehold.co/120x80/0a1020/ef4444?text=ERR",
    objectsFound: [],
  },
  {
    id: "det-005",
    filename: "campus_drone_view.jpg",
    type: "image",
    uploadedAt: "2025-05-28T09:05:00Z",
    status: "completed",
    confidence: 97.1,
    processingTime: 1100,
    thumbnail: "https://placehold.co/120x80/0a1020/8b5cf6?text=DRONE",
    objectsFound: [
      { label: "Person", confidence: 97, count: 34, color: "#f59e0b" },
      { label: "Bicycle", confidence: 92, count: 8, color: "#00e5c3" },
      { label: "Car", confidence: 95, count: 6, color: "#3b82f6" },
    ],
  },
];

// ---------- Reports ----------
export const dummyReports: ReportSummary[] = [
  {
    id: "rep-001",
    title: "Laporan Deteksi — Parking Lot A",
    createdAt: "2025-05-30T08:30:00Z",
    detectionId: "det-001",
    totalObjects: 22,
    status: "ready",
  },
  {
    id: "rep-002",
    title: "Laporan Deteksi — Warehouse Footage",
    createdAt: "2025-05-30T08:00:00Z",
    detectionId: "det-002",
    totalObjects: 64,
    status: "ready",
  },
  {
    id: "rep-003",
    title: "Laporan Deteksi — Campus Drone View",
    createdAt: "2025-05-28T09:20:00Z",
    detectionId: "det-005",
    totalObjects: 48,
    status: "ready",
  },
];

// ---------- Dashboard Stats ----------
export const dashboardStats = {
  totalAnalysis: 142,
  successRate: 91.5,
  activeJobs: 1,
  avgProcessingTime: 2340, // ms
  objectsDetectedToday: 127,
  weeklyTrend: [
    { day: "Sen", count: 18 },
    { day: "Sel", count: 27 },
    { day: "Rab", count: 22 },
    { day: "Kam", count: 35 },
    { day: "Jum", count: 19 },
    { day: "Sab", count: 9 },
    { day: "Min", count: 4 },
  ],
};

// ---------- Chatbot (dummy) ----------
export const dummyChatHistory: ChatMessage[] = [
  {
    id: "msg-001",
    role: "assistant",
    content:
      "Halo! Saya VisionBot, asisten AI untuk membantu Anda membaca laporan deteksi LGS VisionTrack. Silakan tanyakan hasil analisis Anda.",
    timestamp: "2025-05-30T08:00:00Z",
  },
];
