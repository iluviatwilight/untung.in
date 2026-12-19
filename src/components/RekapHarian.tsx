"use client";

import type { Aksi } from "@/hooks/useUntung";
import { angka, labelTanggal, rupiah } from "@/lib/format";
import { hitungRekap } from "@/lib/hitung";
import type { Bahan, BarisRekap, Menu } from "@/lib/types";
import { Kartu, Kosong, Lencana, Stepper, TombolKonfirmasi } from "./ui";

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

  return (
    <Kartu nada="reseda" judul="Rekap Profit Harian">
      <p className="mb-3 text-sm font-semibold text-reseda-deep">{labelTanggal()}</p>

      <div className="rounded-2xl bg-reseda-strong p-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold">Laba Bersih Hari Ini</p>
          {rugi && <Lencana nada="coral">Rugi</Lencana>}
        </div>
        <p className="num-rupiah font-brand text-4xl font-bold">{rupiah(r.laba)}</p>
        <p className="mt-1 text-xs font-medium">
          {angka(r.porsiTerjual)} porsi terjual · {angka(r.porsiSisa)} sisa / retur
        </p>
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

      <h3 className="mb-2 mt-5 font-brand text-lg font-bold">Catat penjualan</h3>
      {menu.length === 0 ? (
        <Kosong>Buat menu dulu di tab Menu, lalu catat penjualannya di sini.</Kosong>
      ) : (
        <ul className="space-y-3">
          {r.rincian.map((d) => (
            <li key={d.menu.id} className="rounded-2xl bg-surface p-3 ring-1 ring-reseda/40">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold">{d.menu.nama || "Tanpa nama"}</span>
                <span className="num-rupiah text-xs text-ink/80">
                  jual {rupiah(d.menu.hargaJual)} · modal {rupiah(d.hpp)}
                </span>
              </div>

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