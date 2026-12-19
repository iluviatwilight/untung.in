const formatter = new Map<number, Intl.NumberFormat>();

function formatAngka(n: number, desimal: number) {
  let f = formatter.get(desimal);
  if (!f) {
    f = new Intl.NumberFormat("id-ID", { maximumFractionDigits: desimal });
    formatter.set(desimal, f);
  }
  return f.format(n);
}

const aman = (n: number) => (Number.isFinite(n) ? n : 0);

export const angka = (n: number) => formatAngka(Math.round(aman(n)), 0);

export const angkaDesimal = (n: number) => formatAngka(aman(n), 2);

export function rupiah(n: number, desimal = 0) {
  const nilai = aman(n);
  const tanda = nilai < 0 && Math.abs(nilai) >= 0.5 * 10 ** -desimal ? "-" : "";
  return `${tanda}Rp\u00a0${formatAngka(Math.abs(nilai), desimal)}`;
}

export function rupiahSatuan(n: number) {
  return rupiah(n, n >= 100 ? 0 : n >= 10 ? 1 : 2);
}

export const persen = (n: number, desimal = 1) =>
  `${formatAngka(aman(n), desimal)}%`;

export function kunciTanggal(d = new Date()) {
  const dua = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
}

export const labelTanggal = (d = new Date()) =>
  new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);