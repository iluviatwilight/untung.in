"use client";

import { useEffect, useState } from "react";

export function useLocalStorage<T>(
  kunci: string,
  buatAwal: () => T,
  valid: (x: unknown) => x is T = (x): x is T => x !== null,
) {
  const [nilai, setNilai] = useState<T>(buatAwal);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    try {
      const mentah = window.localStorage.getItem(kunci);
      if (mentah !== null) {
        const hasil: unknown = JSON.parse(mentah);
        if (valid(hasil)) setNilai(hasil);
      }
    } catch {}
    setSiap(true);
  }, [kunci]);

  useEffect(() => {
    if (!siap) return;
    try {
      window.localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch {}
  }, [kunci, nilai, siap]);

  return [nilai, setNilai, siap] as const;
}