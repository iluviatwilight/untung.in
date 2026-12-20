import type { Bahan, BarisRekap, InputQuick, Menu } from "./types";

export const KELIPATAN_HARGA = 500;

export const bagi = (a: number, b: number) => (b > 0 ? a / b : 0);

export const biayaPerSatuan = (b: Bahan) => bagi(b.harga, b.isi);

export const bulatkanKeAtas = (n: number, kelipatan = KELIPATAN_HARGA) =>
  kelipatan > 0 ? Math.ceil(n / kelipatan - 1e-9) * kelipatan : n;

export function sarankanHarga(hpp: number, untung: number, komisi = 0) {
  if (hpp <= 0 || komisi >= 100) return 0;
  return bulatkanKeAtas((hpp * (1 + untung / 100)) / (1 - komisi / 100));
}

export function statusUntung(persen: number) {
  if (persen <= 0) return { label: "Rugi", nada: "coral" as const };
  if (persen < 15) return { label: "Tipis", nada: "rose" as const };
  return { label: "Aman", nada: "sage" as const };
}

export function hitungQuick(i: InputQuick) {
  const totalModal = i.modalBahan + i.kemasanGas;
  const hpp = bagi(totalModal, i.porsi);
  const saranHarga = sarankanHarga(hpp, i.targetUntung);
  const untungPerPorsi = saranHarga - hpp;
  const untungAktual = hpp > 0 ? (untungPerPorsi / hpp) * 100 : 0;
  return { totalModal, hpp, saranHarga, untungPerPorsi, untungAktual };
}

export function hitungMenu(menu: Menu, bahan: Bahan[]) {
  const peta = new Map(bahan.map((b) => [b.id, b]));
  let biayaBahan = 0;
  let biayaKemasan = 0;

  const baris = menu.resep.flatMap((item, indeks) => {
    const b = peta.get(item.bahanId);
    if (!b) return [];
    const biaya = biayaPerSatuan(b) * item.takaran;
    if (b.jenis === "kemasan") biayaKemasan += biaya;
    else biayaBahan += biaya;
    return [{ indeks, item, bahan: b, biaya }];
  });

  const total = biayaBahan + biayaKemasan + menu.biayaLain;
  return {
    baris,
    biayaBahan,
    biayaKemasan,
    biayaLain: menu.biayaLain,
    total,
    hpp: bagi(total, menu.hasil),
  };
}

export function analisisMenu(menu: Menu[], bahan: Bahan[]) {
  return menu
    .map((m) => {
      const { hpp } = hitungMenu(m, bahan);
      const bersih = m.hargaJual * (1 - m.komisi / 100);
      const labaPerPorsi = bersih - hpp;
      return {
        menu: m,
        hpp,
        labaPerPorsi,
        margin: m.hargaJual > 0 ? (labaPerPorsi / m.hargaJual) * 100 : 0,
        siap: hpp > 0 && m.hargaJual > 0,
        hargaSaran: sarankanHarga(hpp, 30, m.komisi),
      };
    })
    .sort((a, b) => b.labaPerPorsi - a.labaPerPorsi);
}

interface InputSimulasi {
  hpp: number;
  hargaJual: number;
  komisi: number;
  hasil: number;
  sisa: number;
}

export function simulasiJual({ hpp, hargaJual, komisi, hasil, sisa }: InputSimulasi) {
  const komisiPerPorsi = (hargaJual * komisi) / 100;
  const bersihPerPorsi = hargaJual - komisiPerPorsi;
  const labaPerPorsi = bersihPerPorsi - hpp;
  const margin = hargaJual > 0 ? (labaPerPorsi / hargaJual) * 100 : 0;
  const hargaImpas = komisi < 100 ? hpp / (1 - komisi / 100) : 0;

  const sisaValid = Math.min(Math.max(sisa, 0), hasil);
  const terjual = hasil - sisaValid;
  const modalBatch = hpp * hasil;
  const labaHabis = labaPerPorsi * hasil;
  const labaDenganSisa = bersihPerPorsi * terjual - modalBatch;
  const labaHilang = labaHabis - labaDenganSisa;
  const porsiImpas = bersihPerPorsi > 0 ? Math.ceil(modalBatch / bersihPerPorsi - 1e-9) : Infinity;
  const sisaAman = Math.max(0, hasil - porsiImpas);

  return {
    komisiPerPorsi,
    bersihPerPorsi,
    labaPerPorsi,
    margin,
    hargaImpas,
    terjual,
    labaHabis,
    labaDenganSisa,
    labaHilang,
    sisaAman,
  };
}

export function hitungRekap(
  menu: Menu[],
  bahan: Bahan[],
  baris: Record<string, BarisRekap>,
) {
  const rincian = menu.map((m) => {
    const { hpp } = hitungMenu(m, bahan);
    const { terjual, sisa } = baris[m.id] ?? { terjual: 0, sisa: 0 };
    const omzet = terjual * m.hargaJual;
    const komisi = (omzet * m.komisi) / 100;
    const modal = (terjual + sisa) * hpp;
    return {
      menu: m,
      hpp,
      terjual,
      sisa,
      omzet,
      komisi,
      modal,
      modalSisa: sisa * hpp,
      laba: omzet - komisi - modal,
    };
  });

  const jumlah = (ambil: (r: (typeof rincian)[number]) => number) =>
    rincian.reduce((total, r) => total + ambil(r), 0);

  return {
    rincian,
    omzet: jumlah((r) => r.omzet),
    komisi: jumlah((r) => r.komisi),
    modal: jumlah((r) => r.modal),
    modalSisa: jumlah((r) => r.modalSisa),
    porsiTerjual: jumlah((r) => r.terjual),
    porsiSisa: jumlah((r) => r.sisa),
    laba: jumlah((r) => r.laba),
  };
}
