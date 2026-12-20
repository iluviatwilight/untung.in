import type { ReactNode } from "react";
import type { TabId } from "@/lib/types";

export type IkonId = TabId | "simulasi" | "bintang" | "lampu";

const BENTUK: Record<IkonId, ReactNode> = {
  hitung: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="3" />
      <path d="M8.5 7.5h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" />
    </>
  ),
  bahan: (
    <>
      <path d="M4 9h16l-1.5 9.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4 9Z" />
      <path d="m8 9 3-5M16 9l-3-5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 12h16a8 8 0 0 1-16 0Z" />
      <path d="M8 8.5c0-1.5 1-1.5 1-3M12 8.5c0-1.5 1-1.5 1-3M16 8.5c0-1.5 1-1.5 1-3" />
    </>
  ),
  rekap: <path d="M5 20v-9M12 20V4M19 20v-6" />,
  simulasi: (
    <>
      <path d="M5 19 19 5" />
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="17" r="2.5" />
    </>
  ),
  bintang: (
    <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />
  ),
  lampu: (
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" />
  ),
};

export function Ikon({ id, kelas = "size-6" }: { id: IkonId; kelas?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={kelas}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {BENTUK[id]}
    </svg>
  );
}
