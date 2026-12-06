"use client";

import { useEffect } from "react";
import type { Product } from "@/lib/supabase";
import { formatRupiah } from "@/lib/format";
import { resolveProductImage } from "@/lib/laptop-images";
import {
  extractSpecBadges,
  getUsageRecommendations,
  buildWhatsAppUrl,
} from "@/lib/product-helpers";
import { ProductImage } from "@/components/ProductImage";

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

/**
 * Modal Quick View untuk menampilkan foto besar, spesifikasi lengkap,
 * rekomendasi penggunaan, kelengkapan unit, dan tombol WhatsApp langsung.
 */
export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  useEffect(() => {
    if (!product) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const formattedPrice = formatRupiah(product.price);
  const imageSrc = resolveProductImage(product.name, product.image_url);
  const specBadges = extractSpecBadges(product.name, product.description);
  const usageTags = getUsageRecommendations(product.price, product.description);
  const waUrl = buildWhatsAppUrl(product.name, formattedPrice);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
      className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-pop max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
      >
        {/* Foto Laptop Besar */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950">
          <ProductImage src={imageSrc} alt={product.name} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/95 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            ✓ Ready Stock • Lulus QC
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-black/80"
          >
            ✕
          </button>

          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2
                id="quickview-title"
                className="text-xl font-bold text-white sm:text-2xl"
              >
                {product.name}
              </h2>
              <p className="mt-0.5 text-lg font-extrabold tabular-nums text-indigo-300 sm:text-xl">
                {formattedPrice}
              </p>
            </div>
          </div>
        </div>

        {/* Rincian Spesifikasi & Kelengkapan */}
        <div className="space-y-5 p-5 sm:p-6">
          {/* Chip Spesifikasi Otomatis */}
          {specBadges.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {specBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg border border-[#4F46E5]/25 bg-[#4F46E5]/10 px-3 py-1 text-xs font-semibold text-[#4F46E5] dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}

          {/* Deskripsi Lengkap */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Spesifikasi & Detail Unit
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {product.description ||
                "Unit laptop gaming original siap pakai, telah melewati pengecekan menyeluruh oleh teknisi IbnuTech."}
            </p>
          </div>

          {/* Cocok Untuk Pemakaian */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 dark:border-neutral-800 dark:bg-neutral-950">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Ideal Untuk Kebutuhan
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {usageTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white px-2.5 py-1 text-xs font-medium text-[#111111] shadow-sm ring-1 ring-[#E5E5E5] dark:bg-neutral-900 dark:text-neutral-200 dark:ring-neutral-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 dark:border-neutral-800 dark:bg-neutral-950">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Kelengkapan Pembelian
              </h4>
              <ul className="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-300">
                <li>✓ Unit Laptop + Charger Original</li>
                <li>✓ Gratis Tas Ransel & Mouse Gaming</li>
                <li>✓ Garansi Resmi / Toko IbnuTech</li>
              </ul>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="flex flex-col-reverse gap-2.5 border-t border-[#E5E5E5] pt-4 sm:flex-row sm:items-center sm:justify-end dark:border-neutral-800">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E5E5E5] px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              Tutup
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              Tanya Stok via WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
