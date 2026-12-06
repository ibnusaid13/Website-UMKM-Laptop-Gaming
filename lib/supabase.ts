import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Tipe data baris tabel products di Supabase
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string | null;
  image_url?: string | null;
  created_at: string;
}

// Error khusus ketika environment variable belum dikonfigurasi dengan benar
export class SupabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConfigError";
  }
}

/**
 * Mengecek apakah key yang dimasukkan adalah key publik (anon / publishable)
 * yang tidak memiliki izin melewati Row Level Security (RLS) di sisi server.
 */
function isPublicAnonKey(key: string): boolean {
  if (key.startsWith("sb_publishable_")) {
    return true;
  }

  // Cek payload JWT lama jika formatnya 3 segmen (header.payload.signature)
  const parts = key.split(".");
  if (parts.length === 3) {
    try {
      const payloadJson = Buffer.from(parts[1], "base64url").toString("utf8");
      const payload = JSON.parse(payloadJson) as { role?: string };
      return payload.role === "anon";
    } catch {
      return false;
    }
  }

  return false;
}

/**
 * Membuat instance Supabase client khusus sisi server menggunakan Service Role / Secret Key.
 * Key ini melewati RLS dan TIDAK PERNAH dikirim ke browser karena proteksi "server-only".
 */
export function getSupabaseServerClient(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
  )?.trim();

  const missingVars: string[] = [];

  if (
    !supabaseUrl ||
    supabaseUrl === "https://your-project-id.supabase.co"
  ) {
    missingVars.push("NEXT_PUBLIC_SUPABASE_URL");
  }

  if (
    !serviceRoleKey ||
    serviceRoleKey === "your-service-role-secret-key"
  ) {
    missingVars.push("SUPABASE_SERVICE_ROLE_KEY");
  }

  if (missingVars.length > 0 || !supabaseUrl || !serviceRoleKey) {
    throw new SupabaseConfigError(
      `Environment variable belum dikonfigurasi: ${missingVars.join(", ")}. Silakan atur pada file .env.local atau pengaturan proyek Vercel.`
    );
  }

  if (isPublicAnonKey(serviceRoleKey)) {
    throw new SupabaseConfigError(
      "SUPABASE_SERVICE_ROLE_KEY saat ini masih berisi Publishable/Anon Key publik. Ganti dengan Secret Key (sb_secret_...) atau service_role key dari menu Project Settings -> API Keys di Supabase, lalu restart server."
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
