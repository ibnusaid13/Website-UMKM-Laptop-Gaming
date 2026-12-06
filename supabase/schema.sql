-- =========================================================
-- Skema Database Katalog Produk IbnuTech (Supabase Postgres)
-- Jalankan script ini di Supabase Dashboard -> SQL Editor
-- =========================================================

-- 1. Buat tabel products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price integer not null check (price > 0),
  description text,
  image_url text,
  created_at timestamptz not null default now()
);

-- Pastikan kolom image_url tersedia bila tabel sudah dibuat sebelumnya
alter table public.products
  add column if not exists image_url text;

-- Indeks untuk mempercepat pengurutan produk terbaru di atas
create index if not exists idx_products_created_at
  on public.products (created_at desc);

-- 2. Aktifkan Row Level Security (RLS) & berikan hak akses ke service_role
-- Tidak ada policy untuk anon/public karena seluruh akses database
-- hanya dilakukan dari sisi server Next.js memakai SUPABASE_SERVICE_ROLE_KEY.
alter table public.products enable row level security;

grant usage on schema public to service_role;
grant select, insert, update, delete on table public.products to service_role;

-- 3. Data awal (seed) 5 laptop gaming beserta foto (hanya diisi jika tabel masih kosong)
insert into public.products (name, price, description, image_url, created_at)
select *
from (
  values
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
) as seed_data (name, price, description, image_url, created_at)
where not exists (select 1 from public.products limit 1);

-- Isi foto default untuk data lama yang kolom image_url-nya masih kosong
update public.products
set image_url = case
  when name ilike '%Acer%' then 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80'
  when name ilike '%Victus%' or name ilike '%HP%' then 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80'
  when name ilike '%TUF%' then 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80'
  when name ilike '%LOQ%' or name ilike '%Lenovo%' then 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=800&q=80'
  when name ilike '%ROG%' then 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80'
  else null
end
where image_url is null;
