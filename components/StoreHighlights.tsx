import { Reveal } from "@/components/Reveal";

const BRAND_SERIES = [
  "ASUS ROG Series",
  "ASUS TUF Gaming",
  "Lenovo Legion",
  "Lenovo LOQ",
  "Acer Nitro V",
  "HP Victus Gaming",
  "MSI Cyborg",
  "NVIDIA GeForce RTX",
];

/**
 * Ticker berjalan halus (marquee) lini seri laptop gaming populer di IbnuTech.
 */
export function BrandMarquee() {
  const half = [...BRAND_SERIES, ...BRAND_SERIES];
  const doubled = [...half, ...half];

  return (
    <div className="w-full overflow-hidden border-b border-[#E5E5E5] bg-white py-3.5 dark:border-neutral-800 dark:bg-neutral-900/90">
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {doubled.map((brand, idx) => (
          <div
            key={`${brand}-${idx}`}
            className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]/70" />
            <span>{brand}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Bagian Keunggulan UMKM dengan animasi scroll-reveal bertahap & efek hover halus.
 */
export function StoreHighlights() {
  const features = [
    {
      title: "Lulus QC & Stress Test",
      desc: "Setiap laptop dicek kesehatan SSD, baterai, layar, suhu CPU/GPU, dan keyboard sebelum dipajang di etalase.",
    },
    {
      title: "Garansi Jelas & Aman",
      desc: "Tersedia garansi resmi pabrikan maupun garansi toko IbnuTech dengan bantuan klaim tanpa ribet.",
    },
    {
      title: "Siap Pakai Kuliah & Gaming",
      desc: "Gratis instalasi sistem operasi original, driver terbaru, dan konsultasi spesifikasi sesuai kebutuhan.",
    },
  ];

  return (
    <section id="keunggulan" className="mb-12 scroll-mt-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {features.map((item, idx) => (
          <Reveal key={item.title} delayMs={idx * 90}>
            <div className="group h-full rounded-xl border border-[#E5E5E5] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/40 hover:shadow-lg hover:shadow-[#4F46E5]/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-500/40">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#4F46E5]/10 text-[#4F46E5] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#4F46E5] group-hover:text-white dark:bg-[#4F46E5]/20 dark:text-indigo-300 dark:group-hover:bg-[#4F46E5] dark:group-hover:text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 5.29a1 1 0 010 1.42l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.42l2.543 2.544 6.543-6.544a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h2 className="text-sm font-semibold text-[#111111] dark:text-neutral-100">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {item.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function OrderGuideSection() {
  const steps = [
    {
      step: "01",
      title: "Pilih Unit di Katalog",
      desc: "Bandingkan spesifikasi prosesor, GPU RTX, RAM, dan harga langsung dari daftar katalog di atas.",
    },
    {
      step: "02",
      title: "Konsultasi & Cek Unit",
      desc: "Tanyakan ketersediaan stok atau minta video pengecekan fisik unit ke tim teknis IbnuTech.",
    },
    {
      step: "03",
      title: "Kunjungi Toko / Pengiriman",
      desc: "Datang langsung ke toko untuk mencoba unit atau gunakan pengiriman berasuransi dengan packing kayu.",
    },
  ];

  return (
    <Reveal>
      <section
        id="cara-pesan"
        className="mt-16 scroll-mt-20 rounded-xl border border-[#E5E5E5] bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4F46E5] dark:text-indigo-400">
              LAYANAN PELANGGAN UMKM
            </p>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#111111] dark:text-neutral-100">
              Cara Pemesanan & Lokasi Toko IbnuTech
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Belanja aman dan nyaman tanpa biaya tersembunyi.
            </p>
          </div>

          <div className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3 text-sm transition-colors hover:border-[#4F46E5]/40 dark:border-neutral-800 dark:bg-neutral-950">
            <p className="font-semibold text-[#111111] dark:text-neutral-100">
              Galeri IbnuTech Gaming Store
            </p>
            <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
              Jl. Teknologi Raya No. 18, Malang • WA: 0812-0000-1818
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="group rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/40 hover:bg-white dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900"
            >
              <span className="inline-block rounded-md bg-[#4F46E5]/10 px-2 py-0.5 text-xs font-bold text-[#4F46E5] dark:bg-[#4F46E5]/20 dark:text-indigo-400">
                LANGKAH {item.step}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-[#111111] dark:text-neutral-100">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
