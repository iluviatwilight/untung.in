"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import type { DataApp } from "@/lib/types";
import Maskot from "./Maskot";
import { TombolKonfirmasi } from "./ui";

interface Props {
  preset: DataApp["preset"];
  onMuatPreset: () => void;
  onKosongkan: () => void;
}

function Kilau({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="currentColor"
      className={`animate-kilau absolute ${className}`}
      style={style}
    >
      <path d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0Z" />
    </svg>
  );
}

export default function Header({ preset, onMuatPreset, onKosongkan }: Props) {
  const [buka, setBuka] = useState(false);

  return (
    <header className="relative z-10">
      <div className="relative bg-coral px-5 pb-5 pt-8 text-ink">
        <Kilau className="right-28 top-7 size-4 text-surface" />
        <Kilau className="right-5 top-5 size-5 text-surface" style={{ animationDelay: "0.9s" }} />
        <Kilau className="right-24 top-24 size-3 text-surface" style={{ animationDelay: "1.7s" }} />
        <Maskot className="absolute bottom-4 right-5 h-24 w-[5.3rem]" />

        <h1 className="font-brand text-4xl font-bold tracking-tight">Untung.in</h1>
        <p className="mt-1 max-w-[12.5rem] font-brand text-base font-semibold leading-snug">
          Ramai itu bagus. Untung itu wajib.
        </p>
        <p className="mt-1 max-w-[12.5rem] text-[13px] font-medium leading-snug">
          Hitung HPP, tentukan harga, catat untung harian.
        </p>

        <div className="relative mt-4 inline-block">
          <button
            type="button"
            aria-expanded={buka}
            onClick={() => setBuka((v) => !v)}
            className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold shadow-sm transition active:scale-[0.98]"
          >
            <span className="size-2 rounded-full bg-reseda" />
            Preset: {preset === "lauk-pauk" ? "Lauk Pauk" : "Kosong"}
            <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m5 8 5 5 5-5" />
            </svg>
          </button>

          {buka && (
            <>
              <button
                type="button"
                aria-label="Tutup menu preset"
                className="fixed inset-0 z-30 cursor-default"
                onClick={() => setBuka(false)}
              />
              <div className="animate-masuk absolute left-0 top-full z-40 mt-2 w-72 space-y-2 rounded-2xl border border-rose bg-surface p-3 shadow-lg">
                <p className="text-xs leading-relaxed text-ink/80">
                  Preset berisi contoh bahan dan tiga menu lauk pauk rumahan, supaya
                  langsung bisa dicoba.
                </p>
                <TombolKonfirmasi
                  kecil
                  varian="lembut"
                  className="w-full"
                  label="Muat ulang preset Lauk Pauk"
                  onKonfirmasi={() => {
                    onMuatPreset();
                    setBuka(false);
                  }}
                />
                <TombolKonfirmasi
                  kecil
                  className="w-full"
                  label="Kosongkan semua data"
                  onKonfirmasi={() => {
                    onKosongkan();
                    setBuka(false);
                  }}
                />
              </div>
            </>
          )}
        </div>
      </div>

      <div
        aria-hidden
        className="-mt-px h-[10px] w-full"
        style={{
          background:
            "radial-gradient(circle at 50% 0, var(--coral) 9.5px, transparent 10.5px) 0 0 / 20px 10px repeat-x",
        }}
      />
    </header>
  );
}
