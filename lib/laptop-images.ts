const DEFAULT_LAPTOP_IMAGES = [
  "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80",
];

/**
 * Mengembalikan URL foto produk bila tersedia, atau memilih foto laptop
 * yang sesuai berdasarkan nama produk agar tampilan katalog selalu rapi.
 */
export function resolveProductImage(
  name: string,
  imageUrl?: string | null
): string {
  if (imageUrl && imageUrl.trim().length > 0) {
    return imageUrl.trim();
  }

  const lower = name.toLowerCase();
  if (lower.includes("acer") || lower.includes("nitro")) {
    return DEFAULT_LAPTOP_IMAGES[0];
  }
  if (lower.includes("hp") || lower.includes("victus") || lower.includes("omen")) {
    return DEFAULT_LAPTOP_IMAGES[1];
  }
  if (lower.includes("tuf")) {
    return DEFAULT_LAPTOP_IMAGES[2];
  }
  if (lower.includes("lenovo") || lower.includes("loq") || lower.includes("legion")) {
    return DEFAULT_LAPTOP_IMAGES[3];
  }
  if (lower.includes("rog") || lower.includes("zephyrus") || lower.includes("asus")) {
    return DEFAULT_LAPTOP_IMAGES[4];
  }

  // Pilihan deterministik berdasarkan panjang karakter nama
  return DEFAULT_LAPTOP_IMAGES[name.length % DEFAULT_LAPTOP_IMAGES.length];
}
