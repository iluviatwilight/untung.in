"use client";

import { angka, persen, rupiah } from "@/lib/format";
import { analisisMenu, bagi, hitungRekap } from "@/lib/hitung";
import type { Bahan, BarisRekap, Menu, TabId } from "@/lib/types";
import { Ikon } from "./ikon";
import Maskot from "./Maskot";
import type { Mood } from "./Maskot";
import { AngkaHidup, Kartu, Kosong, Lencana, Tombol } from "./ui";

interface Props {
  menu: Menu[];
  bahan: Bahan[];
  baris: Record<string, BarisRekap>;
}

const TIPS = [
  "Hitung juga gas, plastik, dan tisu. Biaya kecil kalau dikumpulkan bisa menggerus untung.",
  "Harga bahan naik? Perbarui di tab Bahan, HPP semua menu ikut menyesuaikan.",
  "Jualan titip atau lewat reseller? Isi komisinya supaya untung yang tampil adalah untung yang nyata.",
  "Sisa dagangan tetap memakan modal. Catat sisa tiap hari untuk tahu porsi masak yang pas.",
  "Bulatkan harga ke kelipatan Rp500 supaya mudah dibayar dan kembaliannya tidak ribet.",
  "Untung tipis bukan masalah kalau porsi terjualnya banyak. Cek di Simulasi Jual.",
  "Catat penjualan tiap malam. Seminggu kemudian kamu tahu menu mana yang paling cuan.",
];

function sapaan(jam: number) {
  if (jam < 11) return "Selamat pagi";
  if (jam < 15) return "Selamat siang";
  if (jam < 18) return "Selamat sore";
  return "Selamat malam";
}

function Mini({ label, nilai }: { label: string; nilai: string }) {
  return (
    <div className="rounded-2xl bg-surface/80 px-2.5 py-2 ring-1 ring-coral/50">
      <p className="text-[11px] font-semibold text-ink/80">{label}</p>
      <p className="num-rupiah text-[13px] font-bold leading-snug">{nilai}</p>
    </div>
  );
}

export function HeroHariIni({
  menu,
  bahan,
  baris,
  onBuka,
}: Props & { onBuka: (tab: TabId) => void }) {
  const r = hitungRekap(menu, bahan, baris);
  const jam = new Date().getHours();
  const belumJual = r.porsiTerjual === 0;
  const mood: Mood = belumJual ? "biasa" : r.laba < 0 ? "sedih" : "senang";
  const pesan = belumJual
    ? "Belum ada penjualan hari ini. Yuk catat yang pertama!"
    : r.laba < 0
      ? "Hari ini agak seret. Cek porsi sisanya ya."
      : `Mantap! Untung ${persen(bagi(r.laba, r.omzet) * 100, 0)} dari omzet.`;

  return (
    <section
      className="rounded-3xl border-2 border-coral p-4"
      style={{
        boxShadow: "0 4px 0 color-mix(in srgb, var(--coral) 70%, var(--ink))",
        background:
          "linear-gradient(135deg, var(--rose), color-mix(in srgb, var(--rose) 35%, var(--surface)))",
      }}
    >
      <p className="font-brand text-base font-semibold">{sapaan(jam)}, juragan!</p>

      <div className="mt-1 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-ink/80">Laba bersih hari ini</p>
          <p className="num-rupiah font-brand text-4xl font-bold leading-tight">
            <AngkaHidup dariNol nilai={r.laba} format={rupiah} />
          </p>
          <p className="mt-1 text-sm font-medium leading-snug">{pesan}</p>
        </div>
        <Maskot mood={mood} className="h-24 w-[5.3rem] shrink-0" />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <Mini label="Omzet" nilai={rupiah(r.omzet)} />
        <Mini label="Terjual" nilai={`${angka(r.porsiTerjual)} porsi`} />
        <Mini label="Sisa" nilai={`${angka(r.porsiSisa)} porsi`} />
      </div>

      <Tombol varian="utama" className="mt-3 w-full" onClick={() => onBuka("rekap")}>
        Catat penjualan hari ini
        <span aria-hidden>→</span>
      </Tombol>
    </section>
  );
}

export function WawasanMenu({ menu, bahan }: Omit<Props, "baris">) {
  const analisis = analisisMenu(menu, bahan).filter((a) => a.siap);
  const maks = Math.max(...analisis.map((a) => a.labaPerPorsi), 1);
  const perhatian = analisis.filter((a) => a.margin < 15);
  const tip = TIPS[new Date().getDay()];

  return (
    <>
      <Kartu
        nada="sage"
        judul="Menu Paling Cuan"
        subjudul="Laba per porsi setelah komisi."
        ikon={<Ikon id="bintang" />}
      >
        {analisis.length === 0 ? (
          <Kosong>Isi bahan dan harga jual di tab Menu, nanti peringkatnya muncul di sini.</Kosong>
        ) : (
          <ol className="space-y-3">
            {analisis.map((a, i) => (
              <li key={a.menu.id}>
                <div className="flex items-center gap-2">
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                      i === 0 ? "bg-reseda-strong text-white" : "bg-rose text-ink"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                    {a.menu.nama || "Tanpa nama"}
                  </span>
                  <span className="num-rupiah text-sm font-bold">{rupiah(a.labaPerPorsi)}</span>
                </div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-surface ring-1 ring-sage/60">
                  <div
                    className="h-full rounded-full transition-[width] duration-700 ease-out"
                    style={{
                      width: `${Math.max(bagi(a.labaPerPorsi, maks), 0) * 100}%`,
                      background: a.margin < 15 ? "var(--coral)" : "var(--reseda)",
                    }}
                  />
                </div>
              </li>
            ))}
          </ol>
        )}
      </Kartu>

      {perhatian.length > 0 && (
        <section className="rounded-3xl border-2 border-dashed border-coral bg-coral/20 p-4">
          <div className="flex items-center gap-2">
            <Lencana nada="coral">Perlu perhatian</Lencana>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed">
            {perhatian.map((a) => (
              <li key={a.menu.id}>
                <strong>{a.menu.nama || "Tanpa nama"}</strong>{" "}
                {a.margin <= 0
                  ? "dijual di bawah modal. "
                  : `untungnya tipis, ${persen(a.margin)} dari harga jual. `}
                Coba harga <strong className="num-rupiah">{rupiah(a.hargaSaran)}</strong> untuk
                untung sekitar 30%.
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex gap-3 rounded-3xl bg-surface p-4 ring-1 ring-rose">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-rose text-ink">
          <Ikon id="lampu" />
        </span>
        <div>
          <p className="font-brand text-base font-bold">Tips hari ini</p>
          <p className="mt-0.5 text-sm leading-relaxed text-ink/90">{tip}</p>
        </div>
      </section>
    </>
  );
}
