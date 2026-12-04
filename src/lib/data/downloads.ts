export type DownloadCategory = "Catalogue" | "Manual" | "Warranty" | "Certificate";
export type PublishStatus = "published" | "draft";

export interface DownloadItem {
  id: string;
  title: string;
  category: DownloadCategory;
  fileUrl: string;
  size: string;
  date: string;
  description: string;
  thumbnailUrl?: string;
  status: PublishStatus;
  createdAt: string;
}

// ── Seed data ────────────────────────────────────────────────────────────────
const SEED_ITEMS: DownloadItem[] = [
  {
    id: "cat-industrial-generators-2026",
    title: "Industrial Generators Catalogue 2026",
    category: "Catalogue",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    size: "5.2 MB",
    date: "2026-01-15",
    description: "Complete catalogue of our high-capacity industrial generators, featuring technical specifications, power output graphs, and installation guidelines for the 2026 lineup.",
    thumbnailUrl: "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=600&auto=format&fit=crop",
    status: "published",
    createdAt: "2026-01-15T08:00:00Z",
  },
  {
    id: "man-weld-pro-x5",
    title: "WeldPro X5 Operating Manual",
    category: "Manual",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    size: "1.8 MB",
    date: "2025-11-20",
    description: "Detailed operating manual for the WeldPro X5 Multi-Process Welder. Includes safety instructions, setup procedures, and troubleshooting guides.",
    status: "published",
    createdAt: "2025-11-20T08:00:00Z",
  },
  {
    id: "war-standard-power-tools",
    title: "Standard Warranty Policy - Power Tools",
    category: "Warranty",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    size: "450 KB",
    date: "2025-08-01",
    description: "Our comprehensive 2-year standard warranty policy covering all handheld power tools. Outlines coverage details, claim procedures, and exclusions.",
    status: "published",
    createdAt: "2025-08-01T08:00:00Z",
  },
  {
    id: "cert-iso-9001-2015",
    title: "ISO 9001:2015 Certification",
    category: "Certificate",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    size: "1.2 MB",
    date: "2026-03-10",
    description: "Official ISO 9001:2015 Quality Management System certification for Orient Star International's distribution and service operations.",
    thumbnailUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop",
    status: "published",
    createdAt: "2026-03-10T08:00:00Z",
  },
  {
    id: "cat-heavy-duty-compressors",
    title: "Heavy Duty Air Compressors Range",
    category: "Catalogue",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    size: "3.7 MB",
    date: "2025-09-05",
    description: "Overview of our rotary screw and reciprocating air compressors designed for industrial applications. Includes air flow charts and dimension details.",
    status: "published",
    createdAt: "2025-09-05T08:00:00Z",
  },
  {
    id: "man-eco-pump-series",
    title: "EcoPump Series Installation Guide",
    category: "Manual",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    size: "2.1 MB",
    date: "2026-02-28",
    description: "Step-by-step installation instructions for the EcoPump submersible series, including electrical wiring diagrams and maintenance schedules.",
    status: "published",
    createdAt: "2026-02-28T08:00:00Z",
  },
  {
    id: "cert-authorized-dealer-makita",
    title: "Authorized Dealer Certificate - Makita",
    category: "Certificate",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    size: "800 KB",
    date: "2026-01-01",
    description: "Official certificate recognizing Orient Star International as an authorized national distributor and service center for Makita tools.",
    status: "published",
    createdAt: "2026-01-01T08:00:00Z",
  },
];

const STORAGE_KEY = "orient_star_downloads_v2";

// ── Helpers ──────────────────────────────────────────────────────────────────
function loadFromStorage(): DownloadItem[] {
  if (typeof window === "undefined") return SEED_ITEMS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_ITEMS;
    return JSON.parse(raw) as DownloadItem[];
  } catch {
    return SEED_ITEMS;
  }
}

function saveToStorage(items: DownloadItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function generateId(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Date.now().toString(36)
  );
}

// ── Public read API (only published items) ───────────────────────────────────
export function getAllDownloads(): DownloadItem[] {
  return loadFromStorage().filter((i) => i.status === "published");
}

export function getDownloadById(id: string): DownloadItem | undefined {
  return getAllDownloads().find((item) => item.id === id);
}

export function getDownloadsByCategory(category: DownloadCategory | "All"): DownloadItem[] {
  const items = getAllDownloads();
  if (category === "All") return items;
  return items.filter((item) => item.category === category);
}

// ── Admin CRUD API (all items, including drafts) ─────────────────────────────
export function adminGetAll(): DownloadItem[] {
  return loadFromStorage();
}

export function adminCreate(data: Omit<DownloadItem, "id" | "createdAt">): DownloadItem {
  const items = loadFromStorage();
  const newItem: DownloadItem = {
    ...data,
    id: generateId(data.title),
    createdAt: new Date().toISOString(),
  };
  saveToStorage([...items, newItem]);
  return newItem;
}

export function adminUpdate(id: string, data: Partial<Omit<DownloadItem, "id" | "createdAt">>): DownloadItem | null {
  const items = loadFromStorage();
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  const updated = { ...items[idx], ...data };
  items[idx] = updated;
  saveToStorage(items);
  return updated;
}

export function adminDelete(id: string): boolean {
  const items = loadFromStorage();
  const filtered = items.filter((i) => i.id !== id);
  if (filtered.length === items.length) return false;
  saveToStorage(filtered);
  return true;
}

export function adminTogglePublish(id: string): DownloadItem | null {
  const items = loadFromStorage();
  const item = items.find((i) => i.id === id);
  if (!item) return null;
  return adminUpdate(id, { status: item.status === "published" ? "draft" : "published" });
}

export function adminResetToSeed(): void {
  saveToStorage(SEED_ITEMS);
}

// Legacy export kept for backwards compatibility
export const DOWNLOAD_ITEMS = SEED_ITEMS;
