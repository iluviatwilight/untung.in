"use client";

import type { TabId } from "@/lib/types";
import { Ikon } from "./ikon";

interface Props {
  aktif: TabId;
  onPilih: (tab: TabId) => void;
}

const TAB: { id: TabId; label: string }[] = [
  { id: "hitung", label: "Hitung" },
  { id: "bahan", label: "Bahan" },
  { id: "menu", label: "Menu" },
  { id: "rekap", label: "Rekap" },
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
                <span key={dipilih ? "on" : "off"} className={dipilih ? "animate-pop" : ""}>
                  <Ikon id={t.id} />
                </span>
                {t.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
