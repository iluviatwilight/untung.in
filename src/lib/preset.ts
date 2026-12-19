import { kunciTanggal } from "./format";
import type { DataApp } from "./types";

export const KONVERSI_UMUM = [
  { label: "kg → g", satuanBeli: "kg", satuanPakai: "g", isi: 1000 },
  { label: "liter → ml", satuanBeli: "liter", satuanPakai: "ml", isi: 1000 },
  { label: "pak → pcs", satuanBeli: "pak", satuanPakai: "pcs", isi: 100 },
  { label: "lusin → pcs", satuanBeli: "lusin", satuanPakai: "pcs", isi: 12 },
];

export function presetLaukPauk(): DataApp {
  return {
    versi: 1,
    preset: "lauk-pauk",
    bahan: [
      { id: "ayam", nama: "Ayam Potong", jenis: "bahan", satuanBeli: "kg", harga: 38000, isi: 1000, satuanPakai: "g" },
      { id: "tempe", nama: "Tempe", jenis: "bahan", satuanBeli: "papan", harga: 7000, isi: 20, satuanPakai: "potong" },
      { id: "telur", nama: "Telur Ayam", jenis: "bahan", satuanBeli: "kg", harga: 30000, isi: 16, satuanPakai: "butir" },
      { id: "minyak", nama: "Minyak Goreng", jenis: "bahan", satuanBeli: "pouch 2 liter", harga: 36000, isi: 2000, satuanPakai: "ml" },
      { id: "bumbu", nama: "Bumbu Halus", jenis: "bahan", satuanBeli: "500 g", harga: 25000, isi: 500, satuanPakai: "g" },
      { id: "tepung", nama: "Tepung Bumbu", jenis: "bahan", satuanBeli: "kg", harga: 13000, isi: 1000, satuanPakai: "g" },
      { id: "mika", nama: "Mika Lauk", jenis: "kemasan", satuanBeli: "pak", harga: 25000, isi: 50, satuanPakai: "pcs" },
      { id: "plastik", nama: "Plastik Pembungkus", jenis: "kemasan", satuanBeli: "pak", harga: 9000, isi: 100, satuanPakai: "pcs" },
    ],
    menu: [
      {
        id: "ayam-goreng",
        nama: "Ayam Goreng Bumbu",
        resep: [
          { bahanId: "ayam", takaran: 2000 },
          { bahanId: "bumbu", takaran: 250 },
          { bahanId: "minyak", takaran: 500 },
          { bahanId: "tepung", takaran: 200 },
          { bahanId: "mika", takaran: 16 },
          { bahanId: "plastik", takaran: 16 },
        ],
        biayaLain: 8000,
        hasil: 16,
        hargaJual: 11000,
        komisi: 10,
      },
      {
        id: "tempe-tepung",
        nama: "Tempe Goreng Tepung",
        resep: [
          { bahanId: "tempe", takaran: 60 },
          { bahanId: "tepung", takaran: 300 },
          { bahanId: "bumbu", takaran: 100 },
          { bahanId: "minyak", takaran: 400 },
          { bahanId: "plastik", takaran: 20 },
        ],
        biayaLain: 5000,
        hasil: 20,
        hargaJual: 3500,
        komisi: 0,
      },
      {
        id: "telur-balado",
        nama: "Telur Balado",
        resep: [
          { bahanId: "telur", takaran: 20 },
          { bahanId: "bumbu", takaran: 200 },
          { bahanId: "minyak", takaran: 200 },
          { bahanId: "mika", takaran: 20 },
        ],
        biayaLain: 6000,
        hasil: 20,
        hargaJual: 5000,
        komisi: 10,
      },
    ],
    quick: { modalBahan: 100000, kemasanGas: 15000, porsi: 20, targetUntung: 40 },
    rekap: {
      tanggal: kunciTanggal(),
      baris: {
        "ayam-goreng": { terjual: 12, sisa: 2 },
        "tempe-tepung": { terjual: 16, sisa: 3 },
        "telur-balado": { terjual: 14, sisa: 1 },
      },
    },
  };
}

export function dataKosong(): DataApp {
  return {
    versi: 1,
    preset: null,
    bahan: [],
    menu: [],
    quick: { modalBahan: 0, kemasanGas: 0, porsi: 0, targetUntung: 30 },
    rekap: { tanggal: kunciTanggal(), baris: {} },
  };
}