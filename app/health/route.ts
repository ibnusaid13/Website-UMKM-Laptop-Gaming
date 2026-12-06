import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

// Pastikan endpoint /health tidak pernah di-cache secara statis
export const dynamic = "force-dynamic";

/**
 * Endpoint GET /health untuk memeriksa status aplikasi dan koneksi nyata ke Supabase.
 * Tidak pernah membocorkan detail error, URL, atau kredensial ke klien.
 */
export async function GET() {
  try {
    const supabase = getSupabaseServerClient();

    // Query ringan untuk menguji konektivitas ke tabel products
    const { error } = await supabase.from("products").select("id").limit(1);

    if (error) {
      return NextResponse.json(
        {
          status: "error",
          database: "disconnected",
        },
        { status: 503 }
      );
    }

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
