"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface ShowcaseSlide {
  badge: string;
  title: string;
  tagline: string;
  spec: string;
  image: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    badge: "🔥 Favorit Gamer & Mahasiswa",
    title: "Siap Libas Game AAA & Tugas Berat",
    tagline: "Kartu grafis NVIDIA GeForce RTX membuat gaming, coding, hingga render 3D jauh lebih ngebut.",
    spec: "GeForce RTX Series • SSD NVMe Gen4",
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1000&q=80",
  },
  {
    badge: "⚡ Visual Tajam 144Hz–165Hz",
    title: "Layar Mulus, Warna Akurat, Mata Nyaman",
    tagline: "Cocok untuk kompetitif esports sekaligus editing foto & video tanpa patah-patah.",
    spec: "IPS Full HD / WUXGA • High Refresh Rate",
    image:
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    badge: "❄️ Pendingin Optimal & Tangguh",
    title: "Performa Stabil Walau Dipakai Seharian",
    tagline: "Semua unit di IbnuTech sudah melewati uji suhu beban penuh sebelum sampai ke tangan Anda.",
    spec: "Dual-Fan Cooling • Lulus Stress Test QC",
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1000&q=80",
  },
];

interface HeroShowcaseProps {
  productCount: number;
}

/**
 * Showcase foto laptop gaming beranimasi otomatis (carousel + efek melayang) untuk bagian Beranda.
 */
export function HeroShowcase({ productCount }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const current = SHOWCASE_SLIDES[activeIndex];

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Bingkai Utama Foto Laptop Melayang Halus */}
      <div className="animate-float relative">
        {/* Badge Mengambang Kiri Atas */}
        <div className="absolute -left-2 -top-3 z-20 rounded-full border border-[#4F46E5]/30 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#111111] shadow-lg backdrop-blur-md transition-all duration-300 dark:border-indigo-400/30 dark:bg-neutral-900/95 dark:text-neutral-100">
          {current.badge}
        </div>

        {/* Badge Mengambang Kanan Atas */}
        <div className="absolute -right-2 top-8 z-20 hidden rounded-xl border border-emerald-500/30 bg-emerald-500/95 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg sm:block">
          ✓ Bergaransi & Siap Pakai
        </div>

        {/* Kontainer Gambar Laptop dengan Crossfade */}
        <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#E5E5E5] bg-neutral-900 shadow-xl shadow-[#4F46E5]/10 dark:border-neutral-700">
          {SHOWCASE_SLIDES.map((slide, idx) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                idx === activeIndex
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-105 opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                unoptimized
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 580px"
                className="object-cover"
              />
            </div>
          ))}

          {/* Overlay Gradasi & Kata-kata Highlight di Atas Foto */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <span className="inline-block rounded-md bg-[#4F46E5] px-2 py-0.5 text-[11px] font-medium text-white">
              {current.spec}
            </span>
            <p className="mt-1.5 text-base font-bold leading-snug text-white sm:text-lg">
              {current.title}
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-200">
              {current.tagline}
            </p>

            {/* Indikator Slide Interaktif */}
            <div className="mt-3 flex items-center gap-1.5">
              {SHOWCASE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  aria-label={`Tampilkan slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bar Statistik Singkat Kepercayaan Pelanggan di Bawah Foto */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-[#E5E5E5] bg-white/90 px-3 py-2.5 text-center backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-neutral-900/90">
          <p className="text-lg font-bold tabular-nums text-[#4F46E5] dark:text-indigo-400">
            {productCount}
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
            Unit Ready
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E5E5] bg-white/90 px-3 py-2.5 text-center backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-neutral-900/90">
          <p className="text-lg font-bold text-[#111111] dark:text-neutral-100">
            100%
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
            Lulus Uji QC
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E5E5] bg-white/90 px-3 py-2.5 text-center backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-neutral-900/90">
          <p className="text-lg font-bold text-[#111111] dark:text-neutral-100">
            4.9★
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
            Ulasan Pembeli
          </p>
        </div>
      </div>
    </div>
  );
}
