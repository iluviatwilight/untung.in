"use client";

import { hitungQuick, statusUntung } from "@/lib/hitung";
import { angka, persen, rupiah } from "@/lib/format";
import type { InputQuick } from "@/lib/types";
import { AngkaInput, Field, Kartu, Lencana } from "./ui";

interface Props {
  input: InputQuick;
  onUbah: (p: Partial<InputQuick>) => void;
}

export default function QuickHitung({ input, onUbah }: Props) {
  const h = hitungQuick(input);
  const status = h.hpp > 0 ? statusUntung(h.untungAktual) : null;

  return (
    <Kartu
      nada="coral"
      judul="Hitung Cepat"
      subjudul="Isi empat angka, harga jual langsung keluar."
    >
      <div className="grid grid-cols-2 gap-3">
        <Field label="Total modal bahan">
          <AngkaInput awalan="Rp" nilai={input.modalBahan} onUbah={(n) => onUbah({ modalBahan: n })} />
        </Field>
        <Field label="Kemasan & gas">
          <AngkaInput awalan="Rp" nilai={input.kemasanGas} onUbah={(n) => onUbah({ kemasanGas: n })} />
        </Field>
        <Field label="Jumlah porsi jadi">
          <AngkaInput akhiran="porsi" nilai={input.porsi} onUbah={(n) => onUbah({ porsi: n })} />
        </Field>
        <Field label="Target untung">
          <AngkaInput desimal akhiran="%" nilai={input.targetUntung} onUbah={(n) => onUbah({ targetUntung: n })} />
        </Field>
      </div>

      <div className="mt-4 rounded-2xl bg-surface p-4 ring-1 ring-rose">
        <p className="text-xs font-semibold text-ink/80">HPP per porsi</p>
        <p className="num-rupiah font-brand text-3xl font-bold">{rupiah(h.hpp)}</p>

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-rose pt-3">
          <div>
            <p className="text-xs font-semibold text-ink/80">Saran harga jual</p>
            <p className="num-rupiah font-brand text-2xl font-bold text-reseda-deep">
              {rupiah(h.saranHarga)}
            </p>
          </div>
          {status ? (
            <Lencana nada={status.nada}>
              {status.label} · +{persen(h.untungAktual)}
            </Lencana>
          ) : (
            <Lencana nada="rose">Isi angka dulu</Lencana>
          )}
        </div>

        {h.hpp > 0 && (
          <p className="mt-3 text-xs leading-relaxed text-ink/80">
            Untung {rupiah(h.untungPerPorsi)} per porsi. Kalau {angka(input.porsi)} porsi
            habis terjual, laba kotor {rupiah(h.untungPerPorsi * input.porsi)}. Harga
            dibulatkan ke atas kelipatan Rp 500.
          </p>
        )}
      </div>
    </Kartu>
  );
}