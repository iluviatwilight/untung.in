"use client";

import { useState } from "react";
import { Ikon } from "./ikon";
import type { Aksi } from "@/hooks/useUntung";
import { angkaDesimal, rupiah, rupiahSatuan } from "@/lib/format";
import { biayaPerSatuan } from "@/lib/hitung";
import { KONVERSI_UMUM } from "@/lib/preset";
import type { Bahan, JenisBahan, Menu } from "@/lib/types";
import {
  AngkaInput,
  Field,
  Kartu,
  Kosong,
  Lencana,
  Segmen,
  TeksInput,
  Tombol,
  TombolKonfirmasi,
} from "./ui";

type Saring = "semua" | JenisBahan;

const SARINGAN: { id: Saring; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "bahan", label: "Bahan" },
  { id: "kemasan", label: "Kemasan" },
];

const JENIS: { id: JenisBahan; label: string }[] = [
  { id: "bahan", label: "Bahan" },
  { id: "kemasan", label: "Kemasan" },
];

interface Props {
  bahan: Bahan[];
  menu: Menu[];
  aksi: Aksi;
}

interface FormProps {
  b: Bahan;
  dipakaiDi: number;
  aksi: Aksi;
  onTutup: () => void;
  onGantiJenis: () => void;
}

function FormBahan({ b, dipakaiDi, aksi, onTutup, onGantiJenis }: FormProps) {
  const ubah = (p: Partial<Bahan>) => aksi.ubahBahan(b.id, p);

  return (
    <div className="space-y-3 border-t border-dashed border-sage px-4 pb-4 pt-3">
      <Field label="Nama bahan">
        <TeksInput
          value={b.nama}
          placeholder="Contoh: Ayam Potong"
          onChange={(e) => ubah({ nama: e.target.value })}
        />
      </Field>

      <Segmen
        pilihan={JENIS}
        nilai={b.jenis}
        onPilih={(jenis) => {
          ubah({ jenis });
          onGantiJenis();
        }}
      />

      <div>
        <p className="mb-1 text-xs font-semibold text-ink/80">Konversi cepat</p>
        <div className="flex flex-wrap gap-1.5">
          {KONVERSI_UMUM.map((k) => (
            <button
              key={k.label}
              type="button"
              onClick={() =>
                ubah({ satuanBeli: k.satuanBeli, satuanPakai: k.satuanPakai, isi: k.isi })
              }
              className="rounded-full border border-sage bg-surface px-3 py-1.5 text-xs font-semibold transition active:scale-[0.98]"
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Satuan beli">
          <TeksInput
            value={b.satuanBeli}
            placeholder="kg, pak, liter"
            onChange={(e) => ubah({ satuanBeli: e.target.value })}
          />
        </Field>
        <Field label="Harga beli">
          <AngkaInput awalan="Rp" nilai={b.harga} onUbah={(n) => ubah({ harga: n })} />
        </Field>
        <Field label={`Isi per ${b.satuanBeli || "satuan beli"}`}>
          <AngkaInput desimal nilai={b.isi} onUbah={(n) => ubah({ isi: n })} />
        </Field>
        <Field label="Satuan pakai">
          <TeksInput
            value={b.satuanPakai}
            placeholder="g, ml, pcs"
            onChange={(e) => ubah({ satuanPakai: e.target.value })}
          />
        </Field>
      </div>

      <p className="rounded-xl bg-sage/25 px-3 py-2 text-sm">
        1 {b.satuanPakai || "satuan"} ={" "}
        <strong className="num-rupiah">{rupiahSatuan(biayaPerSatuan(b))}</strong>
        {dipakaiDi > 0 && <span className="text-ink/80"> · dipakai di {dipakaiDi} menu</span>}
      </p>

      <div className="flex gap-2">
        <TombolKonfirmasi
          kecil
          label="Hapus"
          labelYakin={dipakaiDi > 0 ? "Lepas dari menu & hapus?" : "Yakin hapus?"}
          onKonfirmasi={() => {
            aksi.hapusBahan(b.id);
            onTutup();
          }}
        />
        <Tombol kecil varian="utama" className="flex-1" onClick={onTutup}>
          Selesai
        </Tombol>
      </div>
    </div>
  );
}

export default function MasterBahan({ bahan, menu, aksi }: Props) {
  const [saring, setSaring] = useState<Saring>("semua");
  const [bukaId, setBukaId] = useState<string | null>(null);

  const tampil = bahan.filter((b) => saring === "semua" || b.jenis === saring);
  const dipakaiDi = (id: string) =>
    menu.filter((m) => m.resep.some((r) => r.bahanId === id)).length;

  function tambah() {
    setBukaId(aksi.tambahBahan(saring === "kemasan" ? "kemasan" : "bahan"));
  }

  return (
    <Kartu
      nada="sage"
      judul="Master Bahan"
      ikon={<Ikon id="bahan" />}
      subjudul="Catat sekali, pakai ulang di semua menu."
      aksi={
        <Tombol kecil varian="garis" onClick={tambah}>
          + Bahan
        </Tombol>
      }
    >
      <Segmen pilihan={SARINGAN} nilai={saring} onPilih={setSaring} />

      <ul className="mt-3 space-y-2">
        {tampil.map((b) => {
          const buka = bukaId === b.id;
          return (
            <li key={b.id} className="overflow-hidden rounded-2xl bg-surface ring-1 ring-sage">
              <button
                type="button"
                aria-expanded={buka}
                onClick={() => setBukaId(buka ? null : b.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="truncate font-semibold">{b.nama || "Bahan tanpa nama"}</span>
                    {b.jenis === "kemasan" && <Lencana nada="rose">Kemasan</Lencana>}
                  </span>
                  <span className="num-rupiah block text-xs text-ink/80">
                    {rupiah(b.harga)} / {b.satuanBeli || "-"} · isi {angkaDesimal(b.isi)}{" "}
                    {b.satuanPakai}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="num-rupiah block text-sm font-bold text-reseda-deep">
                    {rupiahSatuan(biayaPerSatuan(b))}
                  </span>
                  <span className="block text-xs text-ink/80">per {b.satuanPakai || "satuan"}</span>
                </span>
              </button>

              {buka && (
                <FormBahan
                  b={b}
                  dipakaiDi={dipakaiDi(b.id)}
                  aksi={aksi}
                  onTutup={() => setBukaId(null)}
                  onGantiJenis={() => setSaring("semua")}
                />
              )}
            </li>
          );
        })}
      </ul>

      {tampil.length === 0 && (
        <div className="mt-3">
          <Kosong>Belum ada bahan di daftar ini. Ketuk “+ Bahan” untuk menambah.</Kosong>
        </div>
      )}
    </Kartu>
  );
}
