// Tipe data baris tabel products di database Neon PostgreSQL
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string | null;
  image_url?: string | null;
  created_at: string;
}
