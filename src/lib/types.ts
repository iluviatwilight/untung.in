export type JenisBahan = "bahan" | "kemasan";

export interface Bahan {
  id: string;
  nama: string;
  jenis: JenisBahan;
  satuanBeli: string;
  harga: number;
  isi: number;
  satuanPakai: string;
}

export interface ItemResep {
  bahanId: string;
  takaran: number;
}

export interface Menu {
  id: string;
  nama: string;
  resep: ItemResep[];
  biayaLain: number;
  hasil: number;
  hargaJual: number;
  komisi: number;
}

export interface InputQuick {
  modalBahan: number;
  kemasanGas: number;
  porsi: number;
  targetUntung: number;
}

export interface BarisRekap {
  terjual: number;
  sisa: number;
}

export interface Rekap {
  tanggal: string;
  baris: Record<string, BarisRekap>;
}

export interface DataApp {
  versi: 1;
  preset: "lauk-pauk" | null;
  bahan: Bahan[];
  menu: Menu[];
  quick: InputQuick;
  rekap: Rekap;
}

export type TabId = "hitung" | "bahan" | "menu" | "rekap";