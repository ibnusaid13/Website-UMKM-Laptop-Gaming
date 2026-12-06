"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

const TESTIMONIALS = [
  {
    name: "Rizky Pratama",
    role: "Mahasiswa Teknik Informatika",
    unit: "Lenovo LOQ 15IRX9",
    quote:
      "Unit mulus banget sesuai penjelasan admin, dipakai ngoding Android Studio sambil buka emulator dan main Valorant rata kanan tetap adem. Bonus tas & mouse-nya juga mantap!",
  },
  {
    name: "Nadia Putri",
    role: "Freelance Video Editor",
    unit: "ASUS ROG Zephyrus G16",
    quote:
      "Suka banget karena speknya ditulis jujur dan bisa minta video cek layar sebelum dikirim. Packing kayunya rapi tebal, sampai rumah langsung siap dipakai kerja Premiere Pro.",
  },
  {
    name: "Dimas Saputra",
    role: "Pelajar & Gamer",
    unit: "ASUS TUF Gaming F15",
    quote:
      "Harga paling bersahabat dibanding toko sebelah, pelayanannya ramah buat yang baru pertama beli laptop gaming. Dijelasin detail bedanya tiap seri GPU RTX.",
  },
];

const FAQS = [
  {
    q: "Apakah semua laptop di IbnuTech bergaransi?",
    a: "Ya, seluruh unit dilengkapi garansi resmi pabrikan maupun garansi toko IbnuTech. Tim kami siap membantu proses klaim apabila terjadi kendala pabrik.",
  },
  {
    q: "Apakah bisa sekalian upgrade RAM atau tambah SSD saat membeli?",
    a: "Bisa! Anda dapat request upgrade kapasitas RAM DDR4/DDR5 maupun penambahan SSD NVMe sebelum unit diambil atau dikirim, gratis biaya pemasangan.",
  },
  {
    q: "Apakah boleh datang dan cek unit langsung di toko?",
    a: "Sangat boleh. Silakan kunjungi Galeri IbnuTech setiap hari pukul 09.00–21.00 WIB untuk mencoba keyboard, layar, dan cek performa langsung sepuasnya.",
  },
  {
    q: "Bagaimana keamanan pengiriman laptop ke luar kota?",
    a: "Setiap pengiriman luar kota wajib menggunakan bubble wrap berlapis, packing kayu, dan asuransi penuh ekspedisi sehingga aman sampai tujuan.",
  },
];

/**
 * Bagian Testimoni Pembeli & FAQ Buka-Tutup (Accordion) untuk meningkatkan kepercayaan pelanggan UMKM.
 */
export function TestimonialsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-16 space-y-16">
      {/* Bagian Testimoni Pembeli */}
      <Reveal>
        <section id="testimoni" className="scroll-mt-20">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4F46E5] dark:text-indigo-400">
              ULASAN PELANGGAN
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#111111] dark:text-neutral-100">
              Dipercaya Mahasiswa, Kreator, & Gamer
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-[#E5E5E5] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/40 hover:shadow-lg hover:shadow-[#4F46E5]/5 dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      aria-label="Rating 5 dari 5 bintang"
                      className="text-sm tracking-widest text-amber-400"
                    >
                      ★★★★★
                    </span>
                    <span className="rounded-md bg-[#4F46E5]/10 px-2 py-0.5 text-[11px] font-medium text-[#4F46E5] dark:bg-indigo-500/15 dark:text-indigo-300">
                      {item.unit}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-[#E5E5E5]/70 pt-3.5 dark:border-neutral-800">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4F46E5]/15 text-xs font-bold text-[#4F46E5] dark:bg-indigo-500/20 dark:text-indigo-300">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111111] dark:text-neutral-100">
                      {item.name}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Bagian Tanya Jawab (FAQ Accordion) */}
      <Reveal>
        <section
          id="faq"
          className="scroll-mt-20 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start"
        >
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4F46E5] dark:text-indigo-400">
              TANYA JAWAB (FAQ)
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#111111] dark:text-neutral-100">
              Pertanyaan yang Sering Ditanyakan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Masih punya pertanyaan soal spesifikasi atau ketersediaan unit?
              Klik tombol Chat Admin WA di pojok kanan bawah kapan saja.
            </p>
          </div>

          <div className="space-y-3 md:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white transition-colors dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-[#111111] transition-colors hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-800/60"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`shrink-0 text-neutral-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#4F46E5]" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E5E5E5]/70 px-5 py-3.5 text-sm leading-relaxed text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
