"use client";

import { useEffect, useState } from "react";
import type { ButtonHTMLAttributes, ChangeEvent, ReactNode } from "react";
import { angka } from "@/lib/format";

export type Nada = "coral" | "rose" | "sage" | "reseda";

const NADA: Record<Nada, { warna: string; teks: string }> = {
  coral: { warna: "var(--coral)", teks: "var(--ink)" },
  rose: { warna: "var(--rose)", teks: "var(--ink)" },
  sage: { warna: "var(--sage)", teks: "var(--ink)" },
  reseda: { warna: "var(--reseda)", teks: "#ffffff" },
};

interface KartuProps {
  nada: Nada;
  judul: string;
  subjudul?: string;
  aksi?: ReactNode;
  children: ReactNode;
}

export function Kartu({ nada, judul, subjudul, aksi, children }: KartuProps) {
  const { warna, teks } = NADA[nada];
  return (
    <section
      className="overflow-hidden rounded-3xl border-2 shadow-sm"
      style={{
        borderColor: warna,
        background: `color-mix(in srgb, ${warna} 14%, var(--surface))`,
      }}
    >
      <header
        className="flex items-start justify-between gap-3 px-4 py-3"
        style={{ background: warna, color: teks }}
      >
        <div>
          <h2 className="font-brand text-xl font-bold leading-tight">{judul}</h2>
          {subjudul && (
            <p className="mt-0.5 text-[13px] font-medium leading-snug">{subjudul}</p>
          )}
        </div>
        {aksi}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

export function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-semibold text-ink/80">{label}</span>
      {children}
    </label>
  );
}

export const kelasInput =
  "w-full rounded-xl border border-rose bg-surface px-3 py-2.5 text-[15px] text-ink outline-none transition placeholder:text-ink/40 focus:border-reseda focus:ring-2 focus:ring-sage/50";

export function TeksInput({
  className = "",
  ...sisa
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input type="text" {...sisa} className={`${kelasInput} ${className}`} />;
}

interface AngkaProps {
  nilai: number;
  onUbah: (n: number) => void;
  desimal?: boolean;
  awalan?: string;
  akhiran?: string;
  tengah?: boolean;
  placeholder?: string;
  kelas?: string;
  label?: string;
}

export function AngkaInput({
  nilai,
  onUbah,
  desimal = false,
  awalan,
  akhiran,
  tengah = false,
  placeholder = "0",
  kelas = "",
  label,
}: AngkaProps) {
  const [draf, setDraf] = useState<string | null>(null);

  const teksDesimal = nilai ? String(nilai).replace(".", ",") : "";
  const tampil = draf ?? (desimal ? teksDesimal : nilai ? angka(nilai) : "");

  function ubah(e: ChangeEvent<HTMLInputElement>) {
    if (!desimal) {
      onUbah(Number(e.target.value.replace(/\D/g, "").slice(0, 12)));
      return;
    }
    const mentah = e.target.value.replace(/[^\d.,]/g, "").slice(0, 12);
    setDraf(mentah);
    const n = parseFloat(mentah.replace(",", "."));
    onUbah(Number.isFinite(n) ? n : 0);
  }

  return (
    <div
      className={`flex items-center rounded-xl border border-rose bg-surface text-ink transition focus-within:border-reseda focus-within:ring-2 focus-within:ring-sage/50 ${kelas}`}
    >
      {awalan && <span className="pl-3 text-sm font-semibold text-ink/70">{awalan}</span>}
      <input
        value={tampil}
        onChange={ubah}
        onFocus={(e) => {
          if (desimal) setDraf(teksDesimal);
          e.target.select();
        }}
        onBlur={() => setDraf(null)}
        inputMode={desimal ? "decimal" : "numeric"}
        placeholder={placeholder}
        aria-label={label}
        className={`num-rupiah min-w-0 flex-1 bg-transparent px-3 py-2.5 text-[15px] outline-none placeholder:text-ink/40 ${
          tengah ? "text-center" : ""
        }`}
      />
      {akhiran && (
        <span className="pr-3 text-sm font-medium text-ink/70">{akhiran}</span>
      )}
    </div>
  );
}

export function Stepper({
  nilai,
  onUbah,
  maks,
  label,
}: {
  nilai: number;
  onUbah: (n: number) => void;
  maks?: number;
  label: string;
}) {
  const batasi = (n: number) => Math.max(0, maks !== undefined ? Math.min(n, maks) : n);
  const kelasTombol =
    "grid size-11 shrink-0 place-items-center rounded-xl bg-rose text-lg font-bold text-ink transition active:scale-[0.98]";
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label={`Kurangi ${label}`}
        className={kelasTombol}
        onClick={() => onUbah(batasi(nilai - 1))}
      >
        −
      </button>
      <AngkaInput
        nilai={nilai}
        onUbah={(n) => onUbah(batasi(n))}
        tengah
        label={label}
        kelas="min-w-0 flex-1"
      />
      <button
        type="button"
        aria-label={`Tambah ${label}`}
        className={kelasTombol}
        onClick={() => onUbah(batasi(nilai + 1))}
      >
        +
      </button>
    </div>
  );
}

export function Segmen<T extends string>({
  pilihan,
  nilai,
  onPilih,
}: {
  pilihan: { id: T; label: string }[];
  nilai: T;
  onPilih: (id: T) => void;
}) {
  return (
    <div className="flex gap-1 rounded-xl bg-surface-2 p-1 ring-1 ring-rose/70">
      {pilihan.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={nilai === p.id}
          onClick={() => onPilih(p.id)}
          className={`flex-1 rounded-lg px-3 py-2 text-sm transition active:scale-[0.98] ${
            nilai === p.id ? "bg-sage font-bold text-ink shadow-sm" : "font-medium text-ink/70"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

const VARIAN = {
  utama: "bg-reseda-strong text-white",
  lembut: "bg-rose text-ink",
  garis: "border border-rose bg-surface text-ink",
  bahaya: "bg-coral text-ink",
};

export interface TombolProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  varian?: keyof typeof VARIAN;
  kecil?: boolean;
}

export function Tombol({
  varian = "lembut",
  kecil = false,
  className = "",
  type = "button",
  ...sisa
}: TombolProps) {
  return (
    <button
      type={type}
      {...sisa}
      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl font-semibold transition active:scale-[0.98] disabled:opacity-50 ${
        kecil ? "px-3 py-2 text-[13px]" : "px-4 py-3 text-sm"
      } ${VARIAN[varian]} ${className}`}
    />
  );
}

export function TombolKonfirmasi({
  label,
  labelYakin = "Yakin? Ketuk lagi",
  onKonfirmasi,
  varian = "garis",
  ...sisa
}: Omit<TombolProps, "onClick" | "children"> & {
  label: string;
  labelYakin?: string;
  onKonfirmasi: () => void;
}) {
  const [siaga, setSiaga] = useState(false);

  useEffect(() => {
    if (!siaga) return;
    const t = setTimeout(() => setSiaga(false), 3000);
    return () => clearTimeout(t);
  }, [siaga]);

  return (
    <Tombol
      {...sisa}
      varian={siaga ? "bahaya" : varian}
      onClick={() => {
        if (!siaga) return setSiaga(true);
        setSiaga(false);
        onKonfirmasi();
      }}
    >
      {siaga ? labelYakin : label}
    </Tombol>
  );
}

const LENCANA: Record<Nada, string> = {
  coral: "bg-coral text-ink",
  rose: "bg-rose text-ink",
  sage: "bg-sage text-ink",
  reseda: "bg-reseda-strong text-white",
};

export function Lencana({ nada, children }: { nada: Nada; children: ReactNode }) {
  return (
    <span
      className={`num-rupiah inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${LENCANA[nada]}`}
    >
      {children}
    </span>
  );
}

export function Kosong({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-rose bg-surface-2 px-4 py-6 text-center text-sm text-ink/70">
      {children}
    </p>
  );
}