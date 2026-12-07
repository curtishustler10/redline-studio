import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin · Redline Studio",
  // Internal tool on a public domain: never indexed, never followed.
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Admin = tool, not brand: system UI font (Curtis, 2026-12-07), plain light background.
  return (
    <div
      className="admin-ui min-h-screen bg-[#FAF7F5] text-[#1E1A17]"
    >
      {children}
    </div>
  );
}
