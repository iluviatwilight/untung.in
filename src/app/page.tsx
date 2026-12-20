"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import Header from "@/components/Header";
import MasterBahan from "@/components/MasterBahan";
import PeracikMenu from "@/components/PeracikMenu";
import QuickHitung from "@/components/QuickHitung";
import { HeroHariIni, WawasanMenu } from "@/components/Ringkasan";
import RekapHarian from "@/components/RekapHarian";
import SimulasiJual from "@/components/SimulasiJual";
import { useUntung } from "@/hooks/useUntung";
import { kunciTanggal } from "@/lib/format";
import { hitungMenu } from "@/lib/hitung";
import type { TabId } from "@/lib/types";

function Kerangka() {
  return (
    <div className="space-y-4" aria-busy>
      <div className="h-72 animate-pulse rounded-3xl bg-rose/40" />
      <div className="h-40 animate-pulse rounded-3xl bg-rose/30" />
    </div>
  );
}

export default function Beranda() {
  const { data, siap, aksi } = useUntung();
  const [tab, setTab] = useState<TabId>("hitung");
  const [menuId, setMenuId] = useState<string | null>(null);

  const menuAktif = data.menu.find((m) => m.id === menuId) ?? data.menu[0];
  const rekapHariIni = data.rekap.tanggal === kunciTanggal() ? data.rekap.baris : {};

  function pilihTab(id: TabId) {
    setTab(id);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="pola-titik mx-auto min-h-dvh max-w-md bg-blush md:border-x md:border-rose/70">
      <Header
        preset={data.preset}
        onMuatPreset={aksi.muatPreset}
        onKosongkan={aksi.kosongkanData}
      />

      <main className="px-4 pb-32 pt-3">
        {!siap ? (
          <Kerangka />
        ) : (
          <div key={tab} className="animate-susun space-y-4">
            {tab === "hitung" && (
              <>
                <HeroHariIni
                  menu={data.menu}
                  bahan={data.bahan}
                  baris={rekapHariIni}
                  onBuka={pilihTab}
                />
                <QuickHitung input={data.quick} onUbah={aksi.ubahQuick} />
                <WawasanMenu menu={data.menu} bahan={data.bahan} />
              </>
            )}

            {tab === "bahan" && (
              <MasterBahan bahan={data.bahan} menu={data.menu} aksi={aksi} />
            )}

            {tab === "menu" && (
              <>
                <PeracikMenu
                  menu={data.menu}
                  aktif={menuAktif}
                  bahan={data.bahan}
                  aksi={aksi}
                  onPilih={setMenuId}
                />
                {menuAktif && (
                  <SimulasiJual
                    key={menuAktif.id}
                    menu={menuAktif}
                    hpp={hitungMenu(menuAktif, data.bahan).hpp}
                    onUbah={(p) => aksi.ubahMenu(menuAktif.id, p)}
                  />
                )}
              </>
            )}

            {tab === "rekap" && (
              <RekapHarian
                menu={data.menu}
                bahan={data.bahan}
                baris={rekapHariIni}
                aksi={aksi}
              />
            )}
          </div>
        )}
      </main>

      <BottomNav aktif={tab} onPilih={pilihTab} />
    </div>
  );
}
