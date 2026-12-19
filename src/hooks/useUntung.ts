"use client";

import { useMemo } from "react";
import { kunciTanggal } from "@/lib/format";
import { dataKosong, presetLaukPauk } from "@/lib/preset";
import type {
  Bahan,
  BarisRekap,
  DataApp,
  InputQuick,
  ItemResep,
  JenisBahan,
  Menu,
} from "@/lib/types";
import { useLocalStorage } from "./useLocalStorage";

const KUNCI = "untung-in:data";

const buatId = () =>
  Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);

function valid(x: unknown): x is DataApp {
  const d = x as Partial<DataApp> | null;
  return (
    !!d &&
    d.versi === 1 &&
    Array.isArray(d.bahan) &&
    Array.isArray(d.menu) &&
    !!d.quick &&
    !!d.rekap
  );
}

export function useUntung() {
  const [data, setData, siap] = useLocalStorage<DataApp>(KUNCI, presetLaukPauk, valid);

  const aksi = useMemo(() => {
    const ubahMenu = (id: string, fn: (m: Menu) => Menu) =>
      setData((d) => ({ ...d, menu: d.menu.map((m) => (m.id === id ? fn(m) : m)) }));

    return {
      ubahQuick: (p: Partial<InputQuick>) =>
        setData((d) => ({ ...d, quick: { ...d.quick, ...p } })),

      tambahBahan(jenis: JenisBahan = "bahan") {
        const kemasan = jenis === "kemasan";
        const baru: Bahan = {
          id: buatId(),
          nama: "",
          jenis,
          satuanBeli: kemasan ? "pak" : "kg",
          harga: 0,
          isi: kemasan ? 100 : 1000,
          satuanPakai: kemasan ? "pcs" : "g",
        };
        setData((d) => ({ ...d, bahan: [...d.bahan, baru] }));
        return baru.id;
      },

      ubahBahan: (id: string, p: Partial<Bahan>) =>
        setData((d) => ({
          ...d,
          bahan: d.bahan.map((b) => (b.id === id ? { ...b, ...p } : b)),
        })),

      hapusBahan: (id: string) =>
        setData((d) => ({
          ...d,
          bahan: d.bahan.filter((b) => b.id !== id),
          menu: d.menu.map((m) => ({
            ...m,
            resep: m.resep.filter((r) => r.bahanId !== id),
          })),
        })),

      tambahMenu() {
        const baru: Menu = {
          id: buatId(),
          nama: "Menu baru",
          resep: [],
          biayaLain: 0,
          hasil: 10,
          hargaJual: 0,
          komisi: 0,
        };
        setData((d) => ({ ...d, menu: [...d.menu, baru] }));
        return baru.id;
      },

      ubahMenu: (id: string, p: Partial<Menu>) =>
        ubahMenu(id, (m) => ({ ...m, ...p })),

      hapusMenu: (id: string) =>
        setData((d) => {
          const { [id]: _, ...baris } = d.rekap.baris;
          return {
            ...d,
            menu: d.menu.filter((m) => m.id !== id),
            rekap: { ...d.rekap, baris },
          };
        }),

      tambahItem: (menuId: string, bahanId: string) =>
        ubahMenu(menuId, (m) => ({
          ...m,
          resep: [...m.resep, { bahanId, takaran: 0 }],
        })),

      ubahItem: (menuId: string, indeks: number, p: Partial<ItemResep>) =>
        ubahMenu(menuId, (m) => ({
          ...m,
          resep: m.resep.map((r, i) => (i === indeks ? { ...r, ...p } : r)),
        })),

      hapusItem: (menuId: string, indeks: number) =>
        ubahMenu(menuId, (m) => ({
          ...m,
          resep: m.resep.filter((_, i) => i !== indeks),
        })),

      ubahRekap: (menuId: string, p: Partial<BarisRekap>) =>
        setData((d) => {
          const hariIni = kunciTanggal();
          const baris = d.rekap.tanggal === hariIni ? d.rekap.baris : {};
          const lama = baris[menuId] ?? { terjual: 0, sisa: 0 };
          return {
            ...d,
            rekap: { tanggal: hariIni, baris: { ...baris, [menuId]: { ...lama, ...p } } },
          };
        }),

      kosongkanRekap: () =>
        setData((d) => ({ ...d, rekap: { tanggal: kunciTanggal(), baris: {} } })),

      muatPreset: () => setData(presetLaukPauk()),
      kosongkanData: () => setData(dataKosong()),
    };
  }, [setData]);

  return { data, siap, aksi };
}

export type Aksi = ReturnType<typeof useUntung>["aksi"];