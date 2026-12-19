"use client";

import type { ReactNode } from "react";
import type { TabId } from "@/lib/types";

interface Props {
  aktif: TabId;
  onPilih: (tab: TabId) => void;
}

const Ikon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    className="size-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {children}
  </svg>
);

const TAB: { id: TabId; label: string; ikon: ReactNode }[] = [
  {
    id: "hitung",
    label: "Hitung",
    ikon: (
      <Ikon>
        <rect x="5" y="3" width="14" height="18" rx="3" />
        <path d="M8.5 7.5h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" />
      </Ikon>
    ),
  },
  {
    id: "bahan",
    label: "Bahan",
    ikon: (
      <Ikon>
        <path d="M4 9h16l-1.5 9.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4 9Z" />
        <path d="m8 9 3-5M16 9l-3-5" />
      </Ikon>
    ),
  },
  {
    id: "menu",
    label: "Menu",
    ikon: (
      <Ikon>
        <path d="M4 12h16a8 8 0 0 1-16 0Z" />
        <path d="M8 8.5c0-1.5 1-1.5 1-3M12 8.5c0-1.5 1-1.5 1-3M16 8.5c0-1.5 1-1.5 1-3" />
      </Ikon>
    ),
  },
  {
    id: "rekap",
    label: "Rekap",
    ikon: (
      <Ikon>
        <path d="M5 20v-9M12 20V4M19 20v-6" />
      </Ikon>
    ),
  },
];

export default function BottomNav({ aktif, onPilih }: Props) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-20 pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 gap-1 border-t border-rose bg-surface/95 px-3 pb-2 pt-2 backdrop-blur md:rounded-t-3xl md:border-x">
        {TAB.map((t) => {
          const dipilih = aktif === t.id;
          return (
            <li key={t.id}>
              <button
                type="button"
                aria-current={dipilih ? "page" : undefined}
                onClick={() => onPilih(t.id)}
                className={`flex w-full flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-xs transition active:scale-[0.98] ${
                  dipilih ? "bg-sage font-bold text-ink" : "font-medium text-ink/70"
                }`}
              >
                {t.ikon}
                {t.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}