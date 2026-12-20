"use client";

import type { Aksi } from "@/hooks/useUntung";
import { angka, labelTanggal, rupiah } from "@/lib/format";
import { bagi, hitungRekap } from "@/lib/hitung";
import type { Bahan, BarisRekap, Menu } from "@/lib/types";
import { Ikon } from "./ikon";
import Maskot from "./Maskot";
import type { Mood } from "./Maskot";
import { AngkaHidup, Kartu, Kosong, Lencana, Stepper, TombolKonfirmasi } from "./ui";

interface Props {
  menu: Menu[];
  bahan: Bahan[];
  baris: Record<string, BarisRekap>;
  aksi: Aksi;
}

function Rincian({ label, nilai, catatan }: { label: string; nilai: string; catatan?: string }) {
  return (
    <div className="py-2">
      <div className="flex items-center justify-between text-sm">
        <dt className="text-ink/80">{label}</dt>
        <dd className="num-rupiah font-semibold">{nilai}</dd>
      </div>
      {catatan && <p className="text-xs text-ink/70">{catatan}</p>}
    </div>
  );
}

export default function RekapHarian({ menu, bahan, baris, aksi }: Props) {
  const r = hitungRekap(menu, bahan, baris);
  const rugi = r.laba < 0;
  const mood: Mood = r.porsiTerjual === 0 ? "biasa" : rugi ? "sedih" : "senang";
  const maksLaba = Math.max(...r.rincian.map((d) => Math.abs(d.laba)), 1);

  return (
    <Kartu nada="reseda" judul="Rekap Profit Harian" ikon={<Ikon id="rekap" />}>
      <p className="mb-3 text-sm font-semibold text-reseda-deep">{labelTanggal()}</p>

      <div className="flex items-end justify-between gap-2 rounded-2xl bg-reseda-strong p-4 text-white">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold">Laba Bersih Hari Ini</p>
            {rugi && <Lencana nada="coral">Rugi</Lencana>}
          </div>
          <p className="num-rupiah font-brand text-4xl font-bold">
            <AngkaHidup nilai={r.laba} format={rupiah} />
          </p>
          <p className="mt-1 text-xs font-medium">
            {angka(r.porsiTerjual)} porsi terjual · {angka(r.porsiSisa)} sisa / retur
          </p>
        </div>
        <Maskot mood={mood} className="h-20 w-[4.5rem] shrink-0" />
      </div>

      <dl className="mt-3 divide-y divide-reseda/30 rounded-2xl bg-surface px-4 py-1 ring-1 ring-reseda/40">
        <Rincian label="Omzet" nilai={rupiah(r.omzet)} />
        <Rincian label="Komisi titip / reseller" nilai={`− ${rupiah(r.komisi)}`} />
        <Rincian
          label="Modal terpakai"
          nilai={`− ${rupiah(r.modal)}`}
          catatan={
            r.porsiSisa > 0
              ? `Termasuk modal sisa / retur ${rupiah(r.modalSisa)} yang tidak kembali.`
              : undefined
          }
        />
      </dl>

      {r.rincian.length > 0 && (
        <>
          <h3 className="mb-2 mt-5 font-brand text-lg font-bold">Siapa yang paling cuan?</h3>
          <ul className="space-y-2.5">
            {r.rincian.map((d) => (
              <li key={d.menu.id}>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="min-w-0 truncate font-semibold">{d.menu.nama || "Tanpa nama"}</span>
                  <span className="num-rupiah font-bold">{rupiah(d.laba)}</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-surface ring-1 ring-reseda/40">
                  <div
                    className="h-full rounded-full transition-[width] duration-700 ease-out"
                    style={{
                      width: `${bagi(Math.abs(d.laba), maksLaba) * 100}%`,
                      background: d.laba < 0 ? "var(--coral)" : "var(--reseda)",
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <h3 className="mb-2 mt-6 font-brand text-lg font-bold">Catat penjualan</h3>
      {menu.length === 0 ? (
        <Kosong>Buat menu dulu di tab Menu, lalu catat penjualannya di sini.</Kosong>
      ) : (
        <ul className="space-y-3">
          {r.rincian.map((d) => (
            <li key={d.menu.id} className="rounded-2xl bg-surface p-3 ring-1 ring-reseda/40">
              <p className="font-semibold">{d.menu.nama || "Tanpa nama"}</p>
              <p className="num-rupiah text-xs text-ink/80">
                jual {rupiah(d.menu.hargaJual)} · modal {rupiah(d.hpp)}
              </p>

              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">Terjual</p>
                  <div className="w-44">
                    <Stepper
                      nilai={d.terjual}
                      label={`terjual ${d.menu.nama}`}
                      onUbah={(n) => aksi.ubahRekap(d.menu.id, { terjual: n })}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">Sisa / retur</p>
                  <div className="w-44">
                    <Stepper
                      nilai={d.sisa}
                      label={`sisa ${d.menu.nama}`}
                      onUbah={(n) => aksi.ubahRekap(d.menu.id, { sisa: n })}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-2 text-xs text-ink/80">
                Laba menu ini{" "}
                <strong className="num-rupiah text-sm text-ink">{rupiah(d.laba)}</strong>
              </p>
            </li>
          ))}
        </ul>
      )}

      {menu.length > 0 && (
        <TombolKonfirmasi
          kecil
          className="mt-4"
          label="Kosongkan catatan hari ini"
          onKonfirmasi={aksi.kosongkanRekap}
        />
      )}
    </Kartu>
  );
}