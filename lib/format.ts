/**
 * Memformat angka ke mata uang Rupiah tanpa desimal (contoh: Rp18.000.000)
 * menggunakan Intl.NumberFormat berlokal 'id-ID'.
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\s+/g, "");
}
