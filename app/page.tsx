import {
  getSupabaseServerClient,
  SupabaseConfigError,
  type Product,
} from "@/lib/supabase";
import { Navbar } from "@/components/Navbar";
import { HeroShowcase } from "@/components/HeroShowcase";
import {
  BrandMarquee,
  StoreHighlights,
  OrderGuideSection,
} from "@/components/StoreHighlights";
import { ProductForm } from "@/components/ProductForm";
import { ProductList } from "@/components/ProductList";
import { TestimonialsAndFaq } from "@/components/TestimonialsAndFaq";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";

// Render dinamis di setiap request agar daftar produk selalu menampilkan data terbaru
export const dynamic = "force-dynamic";

async function getProducts(): Promise<{
  products: Product[];
  errorMessage: string | null;
}> {
  try {
    const supabase = getSupabaseServerClient();

    let { data, error } = await supabase
      .from("products")
      .select("id, name, price, description, image_url, created_at")
      .order("created_at", { ascending: false });

    // Kompatibilitas mundur jika kolom image_url belum ditambahkan ke tabel lama
    if (error && (error.code === "42703" || error.code === "PGRST204")) {
      const fallback = await supabase
        .from("products")
        .select("id, name, price, description, created_at")
        .order("created_at", { ascending: false });
      data = fallback.data as typeof data;
      error = fallback.error;
    }

    if (error) {
      if (error.code === "42501") {
        return {
          products: [],
          errorMessage:
            "Role service_role belum diberi hak akses tabel products. Jalankan perintah GRANT pada supabase/schema.sql di SQL Editor Supabase.",
        };
      }

      return {
        products: [],
        errorMessage:
          "Gagal memuat data katalog dari Supabase. Pastikan script supabase/schema.sql sudah dijalankan di SQL Editor.",
      };
    }

    return {
      products: (data as Product[]) ?? [],
      errorMessage: null,
    };
  } catch (err) {
    if (err instanceof SupabaseConfigError) {
      return {
        products: [],
        errorMessage: err.message,
      };
    }

    return {
      products: [],
      errorMessage: "Tidak dapat terhubung ke layanan database saat ini.",
    };
  }
}

export default async function HomePage() {
  const { products, errorMessage } = await getProducts();

  return (
    <div id="beranda" className="flex min-h-screen w-full flex-col">
      {/* Navigasi Atas UMKM Full-Width */}
      <Navbar />

      {/* Hero Beranda Full-Width dari ujung kiri ke kanan layar */}
      <header className="bg-dot-grid relative w-full overflow-hidden border-b border-[#E5E5E5] bg-white dark:border-neutral-800 dark:bg-neutral-900/75">
        {/* Efek cahaya lembut beranimasi di latar belakang hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 h-96 w-96 animate-blob rounded-full bg-[#4F46E5]/15 blur-3xl dark:bg-[#4F46E5]/25"
        />
        <div
          aria-hidden="true"
          style={{ animationDelay: "3s" }}
          className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 animate-blob rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/15"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
          {/* Kolom Kiri: Header Wajib + Copywriting Pemikat Pelanggan */}
          <div className="md:col-span-7">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#4F46E5]/25 bg-[#4F46E5]/10 px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4F46E5] dark:text-indigo-300">
                KATALOG PRODUK
              </p>
            </div>

            <h1
              style={{ animationDelay: "70ms" }}
              className="animate-fade-up mt-4 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl dark:text-neutral-50"
            >
              IbnuTech
              <span className="mt-2 block text-2xl font-bold text-[#4F46E5] sm:text-3xl lg:text-4xl dark:text-indigo-400">
                Performa Gahar, Harga Tetap Bersahabat.
              </span>
            </h1>

            <p
              style={{ animationDelay: "140ms" }}
              className="animate-fade-up mt-4 text-base font-medium text-neutral-700 sm:text-xl dark:text-neutral-200"
            >
              Laptop gaming pilihan, spesifikasi jelas, harga bersahabat.
            </p>

            <p
              style={{ animationDelay: "200ms" }}
              className="animate-fade-up mt-3 max-w-2xl text-sm leading-relaxed text-neutral-500 sm:text-base dark:text-neutral-400"
            >
              Temukan laptop impian untuk libas game AAA, coding, desain grafis,
              hingga render tugas kuliah tanpa hambatan. Semua unit sudah lulus
              uji performa, bergaransi jelas, dan gratis bonus aksesoris gaming!
            </p>

            {/* Poin Keuntungan Cepat Pemikat Pembeli */}
            <div
              style={{ animationDelay: "250ms" }}
              className="animate-fade-up mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-neutral-600 sm:text-sm dark:text-neutral-300"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-500">✓</span> Gratis Tas & Mouse Gaming
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-500">✓</span> Siap Pakai Windows Original
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-500">✓</span> Bisa Cek Unit Sepuasnya
              </span>
            </div>

            {/* Tombol Aksi Utama */}
            <div
              style={{ animationDelay: "310ms" }}
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#katalog"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#4F46E5]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4338CA] hover:shadow-lg hover:shadow-[#4F46E5]/35 active:scale-[0.98]"
              >
                Pilih Laptop Sekarang →
              </a>
              <a
                href="#cara-pesan"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-6 py-3 text-sm font-medium text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F46E5]/40 hover:bg-white active:scale-[0.98] dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-indigo-400/50 dark:hover:bg-neutral-900"
              >
                Konsultasi Sesuai Budget
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Showcase Foto Laptop Gaming Beranimasi */}
          <div
            style={{ animationDelay: "180ms" }}
            className="animate-fade-up md:col-span-5"
          >
            <HeroShowcase productCount={products.length} />
          </div>
        </div>
      </header>

      {/* Ticker Seri Laptop Gaming Full-Width */}
      <BrandMarquee />

      {/* Area Konten Lebar (hingga 1440px) */}
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-5 pt-12 sm:px-8 lg:px-12">
        {/* Keunggulan Toko UMKM */}
        <StoreHighlights />

        {/* Konten Utama Katalog: Form sticky di kiri (4/3 kolom), Grid kartu laptop lebar di kanan (8/9 kolom) */}
        <main
          id="katalog"
          className="scroll-mt-20 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start"
        >
          <div className="md:col-span-5 lg:col-span-4 xl:col-span-3 md:sticky md:top-24">
            <ProductForm />
          </div>

          <div className="md:col-span-7 lg:col-span-8 xl:col-span-9">
            <ProductList products={products} errorMessage={errorMessage} />
          </div>
        </main>

        {/* Panduan Pemesanan & Lokasi Toko */}
        <OrderGuideSection />

        {/* Testimoni Pembeli & FAQ Interaktif */}
        <TestimonialsAndFaq />
      </div>

      {/* Tombol Chat WhatsApp Mengambang */}
      <FloatingWhatsApp />

      {/* Footer Wajib Full-Width */}
      <Footer />
    </div>
  );
}
