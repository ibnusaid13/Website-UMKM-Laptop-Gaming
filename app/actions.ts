"use server";

import { revalidatePath } from "next/cache";
import {
  getSql,
  ensureProductsTable,
  DatabaseConfigError,
} from "@/lib/db";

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
const MAX_IMAGE_BYTES = 1.5 * 1024 * 1024; // 1.5 MB agar cepat disimpan di Postgres
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

/**
 * Mengonversi file gambar yang diunggah menjadi Data URL (base64)
 * agar tersimpan langsung di database Neon Postgres tanpa layanan storage terpisah.
 */
async function fileToDataUrl(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  return `data:${file.type};base64,${buffer.toString("base64")}`;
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
        errorMessage: "Ukuran file foto maksimal 1,5 MB.",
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
 * Server Action untuk menambah produk baru ke Neon PostgreSQL.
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
    await ensureProductsTable();
    const sql = getSql();

    let finalImageUrl: string | null =
      validated.imageUrlInput.length > 0 ? validated.imageUrlInput : null;

    if (validated.imageFile) {
      finalImageUrl = await fileToDataUrl(validated.imageFile);
    }

    const finalDesc =
      validated.description.length > 0 ? validated.description : null;

    await sql`
      INSERT INTO public.products (name, price, description, image_url)
      VALUES (${validated.name}, ${validated.price}, ${finalDesc}, ${finalImageUrl})
    `;

    revalidatePath("/");

    return {
      status: "success",
      message: "Produk berhasil disimpan ke katalog.",
      submissionId: prevState.submissionId + 1,
    };
  } catch (err) {
    if (err instanceof DatabaseConfigError) {
      return {
        status: "error",
        message: err.message,
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    return {
      status: "error",
      message: "Gagal menyimpan produk ke database Neon Postgres.",
      submissionId: prevState.submissionId,
      values: currentValues,
    };
  }
}

/**
 * Server Action untuk memperbarui (edit) data produk di Neon PostgreSQL.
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
    await ensureProductsTable();
    const sql = getSql();

    let nextImageUrl: string | null =
      existingImageUrl.length > 0 ? existingImageUrl : null;

    if (validated.imageFile) {
      nextImageUrl = await fileToDataUrl(validated.imageFile);
    } else if (photoMode === "url") {
      nextImageUrl =
        validated.imageUrlInput.length > 0 ? validated.imageUrlInput : null;
    }

    const finalDesc =
      validated.description.length > 0 ? validated.description : null;

    await sql`
      UPDATE public.products
      SET
        name = ${validated.name},
        price = ${validated.price},
        description = ${finalDesc},
        image_url = ${nextImageUrl}
      WHERE id = ${id}::uuid
    `;

    revalidatePath("/");

    return {
      status: "success",
      message: "Perubahan produk berhasil disimpan.",
      submissionId: prevState.submissionId + 1,
    };
  } catch (err) {
    if (err instanceof DatabaseConfigError) {
      return {
        status: "error",
        message: err.message,
        submissionId: prevState.submissionId,
        values: currentValues,
      };
    }

    return {
      status: "error",
      message: "Gagal memperbarui data produk di database Neon Postgres.",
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
    await ensureProductsTable();
    const sql = getSql();

    await sql`
      DELETE FROM public.products
      WHERE id = ${id}::uuid
    `;

    revalidatePath("/");

    return {
      status: "success",
      message: "Produk berhasil dihapus.",
      submissionId: prevState.submissionId + 1,
    };
  } catch (err) {
    if (err instanceof DatabaseConfigError) {
      return {
        status: "error",
        message: err.message,
        submissionId: prevState.submissionId,
      };
    }

    return {
      status: "error",
      message: "Gagal menghapus produk dari database Neon Postgres.",
      submissionId: prevState.submissionId,
    };
  }
}
