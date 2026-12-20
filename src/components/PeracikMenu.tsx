"use client";

import { Ikon } from "./ikon";
import type { Aksi } from "@/hooks/useUntung";
import { angka, persen, rupiah } from "@/lib/format";
import { bagi, hitungMenu } from "@/lib/hitung";
import type { Bahan, Menu } from "@/lib/types";
import {
  AngkaInput,
  Field,
  Kartu,
  Kosong,
  TeksInput,
  Tombol,
  TombolKonfirmasi,
  kelasInput,
} from "./ui";

interface Props {
  menu: Menu[];
  aktif: Menu | undefined;
  bahan: Bahan[];
  aksi: Aksi;
  onPilih: (id: string) => void;
}

function PilihMenu({ menu, aktif, onPilih, onTambah }: {
  menu: Menu[];
  aktif: Menu | undefined;
  onPilih: (id: string) => void;
  onTambah: () => void;
}) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      {menu.map((m) => {
        const dipilih = aktif?.id === m.id;
        return (
          <button
            key={m.id}
            type="button"
            aria-pressed={dipilih}
            onClick={() => onPilih(m.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm transition active:scale-[0.98] ${
              dipilih
                ? "bg-sage font-bold text-ink shadow-sm"
                : "bg-surface font-medium text-ink/80 ring-1 ring-rose"
            }`}
          >
            {m.nama || "Tanpa nama"}
          </button>
        );
      })}
      <button
        type="button"
        onClick={onTambah}
        className="shrink-0 rounded-full border border-dashed border-reseda px-4 py-2 text-sm font-semibold text-reseda-deep transition active:scale-[0.98]"
      >
        + Menu
      </button>
    </div>
  );
}

function BarKomposisi({ bahan, kemasan, lain }: { bahan: number; kemasan: number; lain: number }) {
  const total = bahan + kemasan + lain;
  const segmen = [
    { label: "Bahan", nilai: bahan, warna: "var(--coral)" },
    { label: "Kemasan", nilai: kemasan, warna: "var(--reseda)" },
    { label: "Gas & lain-lain", nilai: lain, warna: "var(--rose)" },
  ];

  return (
    <div>
      <div
        role="img"
        aria-label="Komposisi biaya per batch"
        className="flex h-3.5 overflow-hidden rounded-full bg-surface-2 ring-1 ring-rose/70"
      >
        {segmen.map((s) => (
          <div
            key={s.label}
            className="h-full border-r-2 border-surface transition-[width] duration-500 ease-out last:border-r-0"
            style={{ width: `${bagi(s.nilai, total) * 100}%`, background: s.warna }}
          />
        ))}
      </div>
      <ul className="mt-3 space-y-1.5 text-sm">
        {segmen.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className="size-3 rounded-full" style={{ background: s.warna }} />
            <span className="flex-1">{s.label}</span>
            <span className="num-rupiah font-semibold">{rupiah(s.nilai)}</span>
            <span className="num-rupiah w-14 text-right text-xs text-ink/80">
              {persen(bagi(s.nilai, total) * 100, 0)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PeracikMenu({ menu, aktif, bahan, aksi, onPilih }: Props) {
  const h = aktif ? hitungMenu(aktif, bahan) : null;

  function tambahItem() {
    if (!aktif || bahan.length === 0) return;
    const terpakai = new Set(aktif.resep.map((r) => r.bahanId));
    const calon = bahan.find((b) => !terpakai.has(b.id)) ?? bahan[0];
    aksi.tambahItem(aktif.id, calon.id);
  }

  return (
    <Kartu
      nada="coral"
      judul="Peracik Menu"
      ikon={<Ikon id="menu" />}
      subjudul="Susun resep per batch, HPP per porsi keluar otomatis."
    >
      <PilihMenu
        menu={menu}
        aktif={aktif}
        onPilih={onPilih}
        onTambah={() => onPilih(aksi.tambahMenu())}
      />

      {!aktif || !h ? (
        <div className="mt-3">
          <Kosong>Belum ada menu. Ketuk “+ Menu” untuk membuat yang pertama.</Kosong>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-[1fr_7.5rem] gap-3">
            <Field label="Nama menu">
              <TeksInput
                value={aktif.nama}
                placeholder="Contoh: Ayam Goreng"
                onChange={(e) => aksi.ubahMenu(aktif.id, { nama: e.target.value })}
              />
            </Field>
            <Field label="Hasil jadi">
              <AngkaInput
                akhiran="porsi"
                nilai={aktif.hasil}
                onUbah={(n) => aksi.ubahMenu(aktif.id, { hasil: n })}
              />
            </Field>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-ink/80">
              Bahan & takaran per batch
            </p>
            <ul className="space-y-2">
              {h.baris.map(({ indeks, item, bahan: b, biaya }) => (
                <li
                  key={indeks}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 rounded-2xl bg-surface p-3 ring-1 ring-rose/70"
                >
                  <select
                    value={item.bahanId}
                    aria-label="Pilih bahan"
                    onChange={(e) => aksi.ubahItem(aktif.id, indeks, { bahanId: e.target.value })}
                    className={`${kelasInput} min-w-0`}
                  >
                    {bahan.map((opsi) => (
                      <option key={opsi.id} value={opsi.id}>
                        {opsi.nama || "Tanpa nama"}
                        {opsi.jenis === "kemasan" ? " (kemasan)" : ""}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    aria-label="Hapus dari resep"
                    onClick={() => aksi.hapusItem(aktif.id, indeks)}
                    className="grid size-11 place-items-center rounded-xl bg-surface-2 text-lg font-bold text-ink/70 ring-1 ring-rose transition active:scale-[0.98]"
                  >
                    ×
                  </button>
                  <AngkaInput
                    desimal
                    akhiran={b.satuanPakai}
                    nilai={item.takaran}
                    onUbah={(n) => aksi.ubahItem(aktif.id, indeks, { takaran: n })}
                  />
                  <p className="num-rupiah min-w-11 self-center text-right text-sm font-bold">
                    {rupiah(biaya)}
                  </p>
                </li>
              ))}
            </ul>

            {bahan.length === 0 ? (
              <p className="mt-2 text-xs text-ink/80">
                Isi dulu daftar bahan di tab Bahan, lalu kembali ke sini.
              </p>
            ) : (
              <Tombol kecil varian="garis" className="mt-2 w-full" onClick={tambahItem}>
                + Tambah bahan ke resep
              </Tombol>
            )}
          </div>

          <Field label="Gas & lain-lain per batch">
            <AngkaInput
              awalan="Rp"
              nilai={aktif.biayaLain}
              onUbah={(n) => aksi.ubahMenu(aktif.id, { biayaLain: n })}
            />
          </Field>

          <div className="rounded-2xl bg-surface p-4 ring-1 ring-rose">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-ink/80">Modal per batch</p>
                <p className="num-rupiah font-semibold">{rupiah(h.total)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-ink/80">
                  HPP per porsi ({angka(aktif.hasil)} porsi)
                </p>
                <p className="num-rupiah font-brand text-3xl font-bold">{rupiah(h.hpp)}</p>
              </div>
            </div>
            <BarKomposisi bahan={h.biayaBahan} kemasan={h.biayaKemasan} lain={h.biayaLain} />
          </div>

          <TombolKonfirmasi
            kecil
            label="Hapus menu ini"
            onKonfirmasi={() => {
              aksi.hapusMenu(aktif.id);
              const sisa = menu.find((m) => m.id !== aktif.id);
              if (sisa) onPilih(sisa.id);
            }}
          />
        </div>
      )}
    </Kartu>
  );
}
