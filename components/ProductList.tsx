"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/supabase";
import { formatRupiah } from "@/lib/format";
import { resolveProductImage } from "@/lib/laptop-images";
import { extractSpecBadges, buildWhatsAppUrl } from "@/lib/product-helpers";
import { ProductImage } from "@/components/ProductImage";
import { ProductCardActions } from "@/components/ProductCardActions";
import { ProductQuickView } from "@/components/ProductQuickView";

interface ProductListProps {
  products: Product[];
  errorMessage?: string | null;
}

type SortOption = "newest" | "cheapest" | "priciest";
type BudgetFilter = "all" | "under15" | "mid15to20" | "above20";

const BUDGET_PILLS: { id: BudgetFilter; label: string }[] = [
  { id: "all", label: "Semua Harga" },
  { id: "under15", label: "< Rp15 Juta" },
  { id: "mid15to20", label: "Rp15–20 Juta" },
  { id: "above20", label: "> Rp20 Juta" },
];

const BRAND_PILLS = ["ASUS", "Lenovo", "Acer", "HP"];

/**
 * Daftar katalog interaktif dengan filter budget/merek, chip spesifikasi otomatis,
 * Quick View detail produk, dan tautan WhatsApp per unit.
 */
export function ProductList({ products, errorMessage }: ProductListProps) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [budget, setBudget] = useState<BudgetFilter>("all");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matched = products.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.description ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (selectedBrand) {
        if (!p.name.toLowerCase().includes(selectedBrand.toLowerCase())) {
          return false;
        }
      }

      if (budget === "under15" && p.price >= 15_000_000) return false;
      if (
        budget === "mid15to20" &&
        (p.price < 15_000_000 || p.price > 20_000_000)
      ) {
        return false;
      }
      if (budget === "above20" && p.price <= 20_000_000) return false;

      return true;
    });

    if (sortBy === "cheapest") {
      matched.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priciest") {
      matched.sort((a, b) => b.price - a.price);
    }

    return matched;
  }, [products, query, sortBy, budget, selectedBrand]);

  const hasActiveFilter =
    query.trim().length > 0 || budget !== "all" || selectedBrand !== null;

  function resetAllFilters() {
    setQuery("");
    setBudget("all");
    setSelectedBrand(null);
    setSortBy("newest");
  }

  return (
    <section aria-labelledby="catalog-list-heading" className="space-y-4">
      {/* Header daftar & jumlah produk */}
      <div className="flex items-center justify-between">
        <div>
          <h2
            id="catalog-list-heading"
            className="text-lg font-semibold tracking-tight text-[#111111] dark:text-neutral-100"
          >
            Unit Laptop Tersedia
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Klik foto laptop untuk melihat detail lengkap & kelengkapan unit
          </p>
        </div>

        {!errorMessage && (
          <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-white px-3 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            {hasActiveFilter
              ? `${filteredProducts.length} / ${products.length} produk`
              : `${products.length} produk`}
          </span>
        )}
      </div>

      {/* Bar Pencarian, Urutan Harga, & Filter Cepat Budget/Merek */}
      {!errorMessage && products.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              >
                <path
                  fillRule="evenodd"
                  d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari laptop atau spesifikasi (mis. RTX 4050, Ryzen, 16GB)..."
                aria-label="Cari produk laptop"
                className="min-h-[42px] w-full rounded-xl border border-[#E5E5E5] bg-white pl-9 pr-3.5 py-2 text-base text-[#111111] placeholder:text-neutral-400 transition-all focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 sm:text-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Urutkan produk"
              className="min-h-[42px] rounded-xl border border-[#E5E5E5] bg-white px-3.5 py-2 text-base font-medium text-[#111111] transition-colors focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 sm:text-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
            >
              <option value="newest">Urut: Terbaru</option>
              <option value="cheapest">Harga: Termurah</option>
              <option value="priciest">Harga: Termahal</option>
            </select>
          </div>

          {/* Filter Cepat Budget & Merek */}
          <div className="flex flex-wrap items-center gap-1.5">
            {BUDGET_PILLS.map((pill) => {
              const active = budget === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setBudget(pill.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25"
                      : "border border-[#E5E5E5] bg-white text-neutral-600 hover:border-[#4F46E5]/40 hover:text-[#111111] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}

            <span
              aria-hidden="true"
              className="mx-1 hidden h-4 w-[1px] bg-[#E5E5E5] sm:inline-block dark:bg-neutral-800"
            />

            {BRAND_PILLS.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(active ? null : brand)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#111111] text-white dark:bg-neutral-100 dark:text-neutral-900"
                      : "border border-[#E5E5E5] bg-white text-neutral-600 hover:border-neutral-400 hover:text-[#111111] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
                  }`}
                >
                  {brand}
                </button>
              );
            })}

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="ml-1 text-xs font-medium text-[#4F46E5] hover:underline dark:text-indigo-400"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      )}

      {/* Pesan bila database belum dikonfigurasi / gagal diakses */}
      {errorMessage ? (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50/80 p-5 text-sm leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200"
        >
          <p className="font-semibold">Koneksi database belum siap</p>
          <p className="mt-1">{errorMessage}</p>
        </div>
      ) : products.length === 0 ? (
        /* Pesan kosong bila belum ada data di tabel products */
        <div className="rounded-xl border border-dashed border-[#E5E5E5] bg-white px-6 py-14 text-center dark:border-neutral-800 dark:bg-neutral-900">
          <p className="text-base font-medium text-[#111111] dark:text-neutral-200">
            Belum ada produk di katalog
          </p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Tambahkan laptop gaming pertama menggunakan formulir di samping.
          </p>
        </div>
      ) : filteredProducts.length === 0 ? (
        /* Pesan kosong saat filter/pencarian tidak menemukan hasil */
        <div className="rounded-xl border border-dashed border-[#E5E5E5] bg-white px-6 py-12 text-center dark:border-neutral-800 dark:bg-neutral-900">
          <p className="text-sm font-medium text-[#111111] dark:text-neutral-200">
            Tidak ada unit yang cocok dengan filter pencarian saat ini.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-2.5 text-xs font-semibold text-[#4F46E5] hover:underline dark:text-indigo-400"
          >
            Tampilkan semua produk
          </button>
        </div>
      ) : (
        /* Grid kartu produk bergambar dengan chip spek otomatis & Quick View */
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, idx) => {
            const imageSrc = resolveProductImage(
              product.name,
              product.image_url
            );
            const formattedPrice = formatRupiah(product.price);
            const specBadges = extractSpecBadges(
              product.name,
              product.description
            );
            const waUrl = buildWhatsAppUrl(product.name, formattedPrice);

            return (
              <li
                key={product.id}
                style={{ animationDelay: `${Math.min(idx * 60, 360)}ms` }}
                className="animate-fade-up group flex flex-col overflow-hidden rounded-xl border border-[#E5E5E5] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4F46E5]/50 hover:shadow-xl hover:shadow-[#4F46E5]/10 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-500/50 dark:hover:shadow-indigo-950/30"
              >
                {/* Foto Produk Laptop (Klik untuk Quick View) */}
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(product)}
                  aria-label={`Lihat detail ${product.name}`}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#E5E5E5] bg-neutral-100 text-left focus:outline-none dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <ProductImage src={imageSrc} alt={product.name} />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#111111] shadow-md">
                      Lihat Detail
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Ready Stock
                  </span>
                </button>

                {/* Detail Nama, Harga, Chip Spesifikasi, & Aksi */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="text-left focus:outline-none"
                    >
                      <h3 className="text-base font-semibold leading-snug text-[#111111] transition-colors group-hover:text-[#4F46E5] dark:text-neutral-100 dark:group-hover:text-indigo-300">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-1 text-base font-bold tabular-nums text-[#4F46E5] dark:text-indigo-400">
                      {formattedPrice}
                    </p>

                    {/* Chip Spesifikasi Kunci Otomatis */}
                    {specBadges.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {specBadges.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2 py-0.5 text-[11px] font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}

                    {product.description ? (
                      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {product.description}
                      </p>
                    ) : (
                      <p className="mt-2.5 text-sm italic text-neutral-400 dark:text-neutral-500">
                        Spesifikasi lengkap tersedia di toko.
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E5E5E5]/70 pt-3 dark:border-neutral-800">
                    <ProductCardActions product={product} />

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-emerald-600/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
                    >
                      Tanya WA →
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Modal Detail Laptop (Quick View) */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
