import { STORE_WHATSAPP } from "@/lib/constants";

/**
 * Mengekstrak maksimal 4 badge spesifikasi utama (GPU, CPU, RAM, Layar/SSD)
 * secara otomatis dari nama dan deskripsi laptop.
 */
export function extractSpecBadges(
  name: string,
  description?: string | null
): string[] {
  const combined = `${name} ${description ?? ""}`;
  const badges: string[] = [];

  // 1. Deteksi GPU (RTX / GTX / Radeon)
  const gpuMatch = combined.match(
    /\b(RTX\s?\d{4}(?:\s?Ti|\s?SUPER)?|GTX\s?\d{4}(?:\s?Ti)?|Radeon\s?RX\s?\d{4}\w*)\b/i
  );
  if (gpuMatch) {
    badges.push(gpuMatch[1].replace(/\s+/g, " ").toUpperCase());
  }

  // 2. Deteksi CPU (Core i5/i7/i9/Ultra atau Ryzen 5/7/9)
  const cpuMatch = combined.match(
    /\b(Core\s?i[3579]|Core\s?Ultra\s?[579]|Ryzen\s?[3579])\b/i
  );
  if (cpuMatch) {
    badges.push(cpuMatch[1].replace(/\s+/g, " "));
  }

  // 3. Deteksi RAM
  const ramMatch =
    combined.match(/\bRAM\s?(\d{1,2}\s?GB)\b/i) ||
    combined.match(/\b(8GB|16GB|24GB|32GB|64GB)\s?DDR[45]\b/i);
  if (ramMatch) {
    badges.push(`RAM ${ramMatch[1].replace(/\s+/g, "").toUpperCase()}`);
  }

  // 4. Deteksi Refresh Rate Layar atau SSD
  const hzMatch = combined.match(/\b(120Hz|144Hz|165Hz|240Hz)\b/i);
  if (hzMatch) {
    badges.push(hzMatch[1]);
  } else {
    const ssdMatch = combined.match(/\bSSD\s?(256GB|512GB|1TB|2TB)\b/i);
    if (ssdMatch) {
      badges.push(`SSD ${ssdMatch[1].toUpperCase()}`);
    }
  }

  return badges.slice(0, 4);
}

/**
 * Menghasilkan label rekomendasi pemakaian laptop berdasarkan kelas harga & spek.
 */
export function getUsageRecommendations(
  price: number,
  description?: string | null
): string[] {
  const desc = (description ?? "").toLowerCase();
  const tags = ["Kuliah & Coding", "Esports Kompetitif"];

  if (price >= 15_000_000 || desc.includes("4050") || desc.includes("3050")) {
    tags.push("Desain & Video Editing");
  }

  if (price >= 18_000_000 || desc.includes("4060") || desc.includes("4070")) {
    tags.push("Game AAA & Render 3D");
  }

  return tags;
}

/**
 * Membuat tautan WhatsApp otomatis lengkap dengan pesan tanya stok produk.
 */
export function buildWhatsAppUrl(
  productName?: string,
  formattedPrice?: string
): string {
  const message = productName
    ? `Halo Admin IbnuTech, saya tertarik dengan laptop *${productName}* (${formattedPrice ?? ""}). Apakah stoknya masih tersedia?`
    : "Halo Admin IbnuTech, saya ingin konsultasi pilihan laptop gaming sesuai kebutuhan dan budget saya.";

  return `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
