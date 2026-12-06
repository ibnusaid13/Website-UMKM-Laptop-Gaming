"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient, SupabaseConfigError } from "@/lib/supabase";

export interface ActionState {
  status: "idle" | "success" | "error";
  message: string;
  submissionId: number;
  values?: {
    name: string;
    price: string;
    description: string;
    imageUrl: string;
  };
}

const MAX_POSTGRES_INT = 2_000_000_000;
const MAX_IMAGE_BYTES = 3.5 * 1024 * 1024; // 3.5 MB (aman untuk batas payload Vercel Hobby)
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const STORAGE_BUCKET = "product-images";

/**
 * Mengunggah file gambar ke Supabase Storage (membuat bucket publik otomatis jika belum ada).
 */
async function uploadProductImage(file: File): Promise<string> {
  const supabase = getSupabaseServerClient();

  const { data: bucket } = await supabase.storage.getBucket(STORAGE_BUCKET);
  if (!bucket) {
    await supabase.storage.createBucket(STORAGE_BUCKET, {
      public: true,
      fileSizeLimit: 4 * 1024 * 1024,
    });
  }

  const extFromName = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeExt = /^[a-z0-9]{2,5}$/.test(extFromName) ? extFromName : "jpg";
  const filePath = `laptops/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    throw new Error("UPLOAD_FAILED");
  }

  const { data: publicUrlData } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(filePath);

  return publicUrlData.publicUrl;
}

/**
 * Validasi input produk bersama untuk tambah & edit.
 */
function validateProductFields(formData: FormData): {
  errorMessage: string | null;
  name: string;
  price: number;
  priceStr: string;
  description: string;
  imageUrlInput: string;
  imageFile: File | null;
} {
  const rawName = formData.get("name");
  const rawPrice = formData.get("price");
  const rawDescription = formData.get("description");
  const rawImageUrl = formData.get("imageUrl");
  const rawImageFile = formData.get("imageFile");

  const name = typeof rawName === "string" ? rawName.trim() : "";
  const priceStr = typeof rawPrice === "string" ? rawPrice.trim() : "";
  const description =
    typeof rawDescription === "string" ? rawDescription.trim() : "";
  const imageUrlInput =
    typeof rawImageUrl === "string" ? rawImageUrl.trim() : "";
  const imageFile =
    rawImageFile instanceof File && rawImageFile.size > 0 ? rawImageFile : null;

  if (!name) {
    return {
      errorMessage: "Nama produk wajib diisi.",
      name,
      price: 0,
      priceStr,
      description,
      imageUrlInput,
      imageFile,
    };
  }

  if (name.length > 120) {
    return {
      errorMessage: "Nama produk maksimal 120 karakter.",
      name,
      price: 0,
      priceStr,
      description,
      imageUrlInput,
      imageFile,
    };
  }

  if (!priceStr || !/^\d+$/.test(priceStr)) {
    return {
      errorMessage:
        "Harga wajib berupa angka bulat lebih dari 0 (tanpa titik/koma).",
      name,
      price: 0,
      priceStr,
      description,
      imageUrlInput,
      imageFile,
    };
  }

  const price = Number(priceStr);
  if (!Number.isSafeInteger(price) || price <= 0) {
    return {
      errorMessage: "Harga harus lebih besar dari Rp0.",
      name,
      price: 0,
      priceStr,
      description,
      imageUrlInput,
      imageFile,
    };
  }

  if (price > MAX_POSTGRES_INT) {
    return {
      errorMessage:
        "Harga melebihi batas maksimum yang diizinkan (Rp2.000.000.000).",
      name,
      price: 0,
      priceStr,
      description,
      imageUrlInput,
      imageFile,
    };
  }

  if (description.length > 500) {
    return {
      errorMessage: "Deskripsi maksimal 500 karakter.",
      name,
      price,
      priceStr,
      description,
      imageUrlInput,
      imageFile,
    };
  }

  if (imageUrlInput.length > 0) {
    try {
      const parsed = new URL(imageUrlInput);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return {
          errorMessage: "Link URL foto harus diawali https:// atau http://.",
          name,
          price,
          priceStr,
          description,
          imageUrlInput,
          imageFile,
        };
      }
    } catch {
      return {
        errorMessage: "Format link URL foto tidak valid.",
        name,
        price,
        priceStr,
        description,
        imageUrlInput,
        imageFile,
      };
    }
  }

  if (imageFile) {
    if (!ALLOWED_MIME_TYPES.has(imageFile.type)) {
      return {
        errorMessage: "Format foto harus JPG, PNG, WebP, atau AVIF.",
        name,
        price,
        priceStr,
        description,
        imageUrlInput,
        imageFile,
      };
    }

    if (imageFile.size > MAX_IMAGE_BYTES) {
      return {
        errorMessage: "Ukuran file foto maksimal 3,5 MB.",
        name,
        price,
        priceStr,
        description,
        imageUrlInput,
        imageFile,
      };
    }
  }

  return {
    errorMessage: null,
    name,
    price,
    priceStr,
    description,
    imageUrlInput,
    imageFile,
  };
}

/**
 * Server Action untuk menambah produk baru ke Supabase.
 */
export async function addProductAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const validated = validateProductFields(formData);
  const currentValues = {
    name: validated.name,
    price: validated.priceStr,
    description: validated.description,
    imageUrl: validated.imageUrlInput,
  };

  if (validated.errorMessage) {
    return {
      status: "error",
      message: validated.errorMessage,
      submissionId: prevState.submissionId,
      values: currentValues,
    };
  }

  try {
    const supabase = getSupabaseServerClient();

    let finalImageUrl: string | null =
      validated.imageUrlInput.length > 0 ? validated.imageUrlInput : null;

    if (validated.imageFile) {
      finalImageUrl = await uploadProductImage(validated.imageFile);
    }

    const payload: Record<string, unknown> = {
      name: validated.name,
      price: validated.price,
      description:
        validated.description.length > 0 ? validated.description : null,
    };

    if (finalImageUrl) {
      payload.image_url = finalImageUrl;
    }

    let { error } = await supabase.from("products").insert(payload);

    if (
      error &&
      (error.code === "42703" || error.code === "PGRST204") &&
      finalImageUrl
    ) {
      return {
        status: "error",
        message:
          "Kolom image_url belum ada di tabel products. Jalankan perintah ALTER TABLE di SQL Editor Supabase terlebih dahulu.",
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    if (error && (error.code === "42703" || error.code === "PGRST204")) {
      delete payload.image_url;
      const retry = await supabase.from("products").insert(payload);
      error = retry.error;
    }

    if (error) {
      const msg =
        error.code === "42501"
          ? "Role service_role belum memiliki izin tabel products. Jalankan perintah GRANT pada supabase/schema.sql di SQL Editor."
          : "Gagal menyimpan produk ke database. Pastikan skema tabel products sudah dijalankan.";

      return {
        status: "error",
        message: msg,
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    revalidatePath("/");

    return {
      status: "success",
      message: "Produk berhasil disimpan ke katalog.",
      submissionId: prevState.submissionId + 1,
    };
  } catch (err) {
    if (err instanceof SupabaseConfigError) {
      return {
        status: "error",
        message: err.message,
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    if (err instanceof Error && err.message === "UPLOAD_FAILED") {
      return {
        status: "error",
        message: "Gagal mengunggah file foto ke Supabase Storage.",
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    return {
      status: "error",
      message: "Terjadi kendala koneksi ke server database.",
      submissionId: prevState.submissionId,
      values: currentValues,
    };
  }
}

/**
 * Server Action untuk memperbarui (edit) data produk yang sudah ada.
 */
export async function updateProductAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawId = formData.get("id");
  const id = typeof rawId === "string" ? rawId.trim() : "";

  if (!id) {
    return {
      status: "error",
      message: "ID produk tidak valid.",
      submissionId: prevState.submissionId,
    };
  }

  const rawExistingImage = formData.get("existingImageUrl");
  const existingImageUrl =
    typeof rawExistingImage === "string" ? rawExistingImage.trim() : "";
  const photoMode = formData.get("photoMode");

  const validated = validateProductFields(formData);
  const currentValues = {
    name: validated.name,
    price: validated.priceStr,
    description: validated.description,
    imageUrl: validated.imageUrlInput,
  };

  if (validated.errorMessage) {
    return {
      status: "error",
      message: validated.errorMessage,
      submissionId: prevState.submissionId,
      values: currentValues,
    };
  }

  try {
    const supabase = getSupabaseServerClient();

    let nextImageUrl: string | null =
      existingImageUrl.length > 0 ? existingImageUrl : null;

    if (validated.imageFile) {
      nextImageUrl = await uploadProductImage(validated.imageFile);
    } else if (photoMode === "url") {
      nextImageUrl =
        validated.imageUrlInput.length > 0 ? validated.imageUrlInput : null;
    }

    const payload: Record<string, unknown> = {
      name: validated.name,
      price: validated.price,
      description:
        validated.description.length > 0 ? validated.description : null,
      image_url: nextImageUrl,
    };

    let { error } = await supabase
      .from("products")
      .update(payload)
      .eq("id", id);

    // Jika kolom image_url belum dibuat tetapi user hanya mengedit nama/harga/deskripsi
    if (error && (error.code === "42703" || error.code === "PGRST204")) {
      if (validated.imageFile || photoMode === "url") {
        return {
          status: "error",
          message:
            "Kolom image_url belum ada di tabel products. Jalankan perintah ALTER TABLE di SQL Editor Supabase terlebih dahulu.",
          submissionId: prevState.submissionId,
          values: currentValues,
        };
      }
      delete payload.image_url;
      const retry = await supabase
        .from("products")
        .update(payload)
        .eq("id", id);
      error = retry.error;
    }

    if (error) {
      return {
        status: "error",
        message: "Gagal memperbarui data produk di database.",
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    revalidatePath("/");

    return {
      status: "success",
      message: "Perubahan produk berhasil disimpan.",
      submissionId: prevState.submissionId + 1,
    };
  } catch (err) {
    if (err instanceof SupabaseConfigError) {
      return {
        status: "error",
        message: err.message,
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    if (err instanceof Error && err.message === "UPLOAD_FAILED") {
      return {
        status: "error",
        message: "Gagal mengunggah foto baru ke Supabase Storage.",
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    return {
      status: "error",
      message: "Terjadi kendala koneksi ke server database.",
      submissionId: prevState.submissionId,
      values: currentValues,
    };
  }
}

/**
 * Server Action untuk menghapus produk dari katalog berdasarkan ID.
 */
export async function deleteProductAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawId = formData.get("id");
  const id = typeof rawId === "string" ? rawId.trim() : "";

  if (!id) {
    return {
      status: "error",
      message: "ID produk tidak valid.",
      submissionId: prevState.submissionId,
    };
  }

  try {
    const supabase = getSupabaseServerClient();

    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      return {
        status: "error",
        message: "Gagal menghapus produk dari database.",
        submissionId: prevState.submissionId,
      };
    }

    revalidatePath("/");

    return {
      status: "success",
      message: "Produk berhasil dihapus.",
      submissionId: prevState.submissionId + 1,
    };
  } catch (err) {
    if (err instanceof SupabaseConfigError) {
      return {
        status: "error",
        message: err.message,
        submissionId: prevState.submissionId,
      };
    }

    return {
      status: "error",
      message: "Terjadi kendala koneksi ke server database.",
      submissionId: prevState.submissionId,
    };
  }
}
