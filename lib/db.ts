import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

// Error khusus ketika environment variable database belum dikonfigurasi
export class DatabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DatabaseConfigError";
  }
}

/**
 * Mengembalikan klien SQL Neon khusus sisi server.
 * Kredensial hanya dibaca dari process.env (DATABASE_URL / POSTGRES_URL)
 * yang otomatis dibuat oleh integrasi Neon di Vercel Marketplace.
 */
export function getSql(): NeonQueryFunction<false, false> {
  const databaseUrl = (
    process.env.DATABASE_URL || process.env.POSTGRES_URL
  )?.trim();

  if (
    !databaseUrl ||
    databaseUrl.includes("user:password@ep-example") ||
    databaseUrl === "your-neon-database-url"
  ) {
    throw new DatabaseConfigError(
      "Environment variable DATABASE_URL belum dikonfigurasi. Hubungkan database Neon Postgres melalui menu Storage / Marketplace di dashboard Vercel atau atur pada file .env.local."
    );
  }

  return neon(databaseUrl);
}

let initPromise: Promise<void> | null = null;

/**
 * Memastikan tabel products tersedia di Neon Postgres.
 * Jika database masih baru (tabel belum ada), otomatis membuat tabel
 * beserta 5 data awal laptop gaming IbnuTech.
 */
export async function ensureProductsTable(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      const sql = getSql();

      const existing = await sql`
        SELECT to_regclass('public.products') AS tbl
      `;
      const isNewTable = !existing[0]?.tbl;

      await sql`
        CREATE TABLE IF NOT EXISTS public.products (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          name text NOT NULL,
          price integer NOT NULL CHECK (price > 0),
          description text,
          image_url text,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `;

      await sql`
        ALTER TABLE public.products
        ADD COLUMN IF NOT EXISTS image_url text
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_products_created_at
        ON public.products (created_at DESC)
      `;

      if (isNewTable) {
        await sql`
          INSERT INTO public.products (name, price, description, image_url, created_at)
          VALUES
            (
              'Acer Nitro V 15 ANV15',
              12499000,
              'Intel Core i5-13420H, RTX 2050 4GB, RAM 8GB DDR5, SSD 512GB NVMe, 15.6" FHD 144Hz',
              'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
              now() - interval '4 minutes'
            ),
            (
              'HP Victus 15 fb2082AX',
              14299000,
              'AMD Ryzen 5 8645HS, RTX 3050 6GB, RAM 16GB DDR5, SSD 512GB, 15.6" FHD IPS 144Hz',
              'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
              now() - interval '3 minutes'
            ),
            (
              'ASUS TUF Gaming F15 FX507ZC4',
              16499000,
              'Intel Core i7-12700H, RTX 3050 4GB, RAM 16GB, SSD 512GB, Military-Grade Durability',
              'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
              now() - interval '2 minutes'
            ),
            (
              'Lenovo LOQ 15IRX9',
              18750000,
              'Intel Core i7-13650HX, RTX 4050 6GB (TGP 105W), RAM 16GB DDR5, SSD 512GB, 100% sRGB 144Hz',
              'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=800&q=80',
              now() - interval '1 minute'
            ),
            (
              'ASUS ROG Zephyrus G16 GU603',
              24999000,
              'Intel Core i7-13620H, RTX 4060 8GB, RAM 16GB, SSD 1TB PCIe 4.0, 16" WUXGA 165Hz',
              'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80',
              now()
            )
        `;
      }
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }

  return initPromise;
}
