"use client";

import { useState } from "react";
import { angka, persen, rupiah } from "@/lib/format";
import { sarankanHarga, simulasiJual, statusUntung } from "@/lib/hitung";
import type { Menu } from "@/lib/types";
import { Ikon } from "./ikon";
import { AngkaInput, Field, Kartu, Lencana, Stepper } from "./ui";

interface Props {
  menu: Menu;
  hpp: number;
  onUbah: (p: Partial<Menu>) => void;
}

const TARGET_CEPAT = [20, 30, 40, 50];

function Baris({ label, nilai, tebal = false }: { label: string; nilai: string; tebal?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-sm">
      <dt className={tebal ? "font-semibold" : "text-ink/80"}>{label}</dt>
      <dd className={`num-rupiah ${tebal ? "font-bold" : "font-medium"}`}>{nilai}</dd>
    </div>
  );
}

export default function SimulasiJual({ menu, hpp, onUbah }: Props) {
  const [sisa, setSisa] = useState(0);
  const s = simulasiJual({
    hpp,
    hargaJual: menu.hargaJual,
    komisi: menu.komisi,
    hasil: menu.hasil,
    sisa,
  });
  const status = menu.hargaJual > 0 && hpp > 0 ? statusUntung(s.margin) : null;
  const sisaValid = Math.min(sisa, menu.hasil);

  return (
    <Kartu
      nada="rose"
      judul="Simulasi Jual & Laba"
      ikon={<Ikon id="simulasi" />}
      subjudul={`Menu: ${menu.nama || "tanpa nama"}`}
    >
      <div className="grid grid-cols-2 gap-3">
        <Field label="Harga jual">
          <AngkaInput awalan="Rp" nilai={menu.hargaJual} onUbah={(n) => onUbah({ hargaJual: n })} />
        </Field>
        <Field label="Komisi titip / reseller">
          <AngkaInput
            desimal
            akhiran="%"
            nilai={menu.komisi}
            onUbah={(n) => onUbah({ komisi: Math.min(n, 99) })}
          />
        </Field>
      </div>

      {hpp > 0 && (
        <div className="mt-3">
          <p className="mb-1 text-xs font-semibold text-ink/80">Saran harga (untung dari HPP)</p>
          <div className="grid grid-cols-4 gap-1.5">
            {TARGET_CEPAT.map((t) => {
              const harga = sarankanHarga(hpp, t, menu.komisi);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => onUbah({ hargaJual: harga })}
                  className={`rounded-xl px-1 py-2 text-center transition active:scale-[0.98] ${
                    harga === menu.hargaJual
                      ? "bg-sage font-bold"
                      : "bg-surface ring-1 ring-rose font-medium"
                  }`}
                >
                  <span className="block text-[11px] text-ink/80">+{t}%</span>
                  <span className="num-rupiah block text-xs font-bold">
                    {angka(harga)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <dl className="mt-4 divide-y divide-rose rounded-2xl bg-surface px-4 py-2 ring-1 ring-rose">
        <Baris label="Harga jual" nilai={rupiah(menu.hargaJual)} />
        <Baris label={`Komisi (${persen(menu.komisi)})`} nilai={`− ${rupiah(s.komisiPerPorsi)}`} />
        <Baris label="Diterima bersih" nilai={rupiah(s.bersihPerPorsi)} />
        <Baris label="HPP per porsi" nilai={`− ${rupiah(hpp)}`} />
        <div className="flex items-center justify-between gap-2 py-2.5">
          <dt className="space-y-1">
            <span className="block text-sm font-semibold">Laba per porsi</span>
            {status && (
              <Lencana nada={status.nada}>
                {status.label} · {persen(s.margin)}
              </Lencana>
            )}
          </dt>
          <dd className="num-rupiah font-brand text-3xl font-bold text-reseda-deep">
            {rupiah(s.labaPerPorsi)}
          </dd>
        </div>
      </dl>

      {hpp > 0 && (
        <p className="mt-2 text-xs text-ink/80">
          Harga impas setelah komisi: <strong className="num-rupiah">{rupiah(s.hargaImpas)}</strong>
        </p>
      )}

      <div className="mt-5 rounded-2xl bg-surface p-4 ring-1 ring-rose">
        <h3 className="font-brand text-lg font-bold">Kalau ada sisa atau retur</h3>
        <p className="mt-0.5 text-xs text-ink/80">
          Dari satu batch {angka(menu.hasil)} porsi, berapa yang tidak laku?
        </p>

        <div className="mt-3 space-y-3">
          <Stepper nilai={sisaValid} maks={menu.hasil} onUbah={setSisa} label="porsi sisa" />
          <input
            type="range"
            min={0}
            max={Math.max(menu.hasil, 1)}
            value={sisaValid}
            onChange={(e) => setSisa(Number(e.target.value))}
            aria-label="Porsi sisa"
            className="w-full accent-reseda"
          />
        </div>

        <dl className="mt-3 divide-y divide-rose">
          <Baris label="Laba kalau habis" nilai={rupiah(s.labaHabis)} />
          <Baris label={`Laba dengan ${angka(sisaValid)} sisa`} nilai={rupiah(s.labaDenganSisa)} tebal />
          <Baris label="Laba hilang karena sisa" nilai={`− ${rupiah(s.labaHilang)}`} />
        </dl>

        <p className="mt-3 rounded-xl bg-rose/50 px-3 py-2 text-xs leading-relaxed">
          {s.labaHabis > 0
            ? `Sisa maksimal agar batch tidak rugi: ${angka(s.sisaAman)} porsi.`
            : "Harga jual belum menutup modal, naikkan dulu harganya."}
        </p>
      </div>
    </Kartu>
  );
}