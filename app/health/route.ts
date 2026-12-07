import { NextResponse } from "next/server";
import { getSql, ensureProductsTable } from "@/lib/db";

// Pastikan endpoint /health tidak pernah di-cache secara statis
export const dynamic = "force-dynamic";

/**
 * Endpoint GET /health untuk memeriksa status aplikasi dan koneksi nyata ke Neon Postgres.
 * Tidak pernah membocorkan detail error, URL, atau kredensial ke klien.
 */
export async function GET() {
  try {
    await ensureProductsTable();
    const sql = getSql();

    // Query ringan untuk memastikan koneksi ke tabel products benar-benar hidup
    await sql`SELECT id FROM public.products LIMIT 1`;

    return NextResponse.json(
      {
        status: "ok",
        database: "connected",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
      },
      { status: 503 }
    );
  }
}
