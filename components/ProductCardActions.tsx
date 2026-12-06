"use client";

import { useActionState, useEffect, useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/supabase";
import {
  updateProductAction,
  deleteProductAction,
  type ActionState,
} from "@/app/actions";

const initialActionState: ActionState = {
  status: "idle",
  message: "",
  submissionId: 0,
};

interface ProductCardActionsProps {
  product: Product;
}

/**
 * Tombol Edit & Hapus untuk setiap kartu produk lengkap dengan modal dialog.
 */
export function ProductCardActions({ product }: ProductCardActionsProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [photoMode, setPhotoMode] = useState<"upload" | "url">("upload");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [editState, editFormAction, isEditPending] = useActionState(
    updateProductAction,
    initialActionState
  );

  const [deleteState, deleteFormAction, isDeletePending] = useActionState(
    deleteProductAction,
    initialActionState
  );

  // Tutup modal edit otomatis setelah perubahan berhasil disimpan
  useEffect(() => {
    if (editState.submissionId > 0 && editState.status === "success") {
      setIsEditOpen(false);
      setPreviewUrl(null);
    }
  }, [editState.submissionId, editState.status]);

  // Tutup dialog dengan tombol Escape
  useEffect(() => {
    if (!isEditOpen && !isDeleteOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsEditOpen(false);
        setIsDeleteOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isEditOpen, isDeleteOpen]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    setPreviewUrl(URL.createObjectURL(file));
  }

  return (
    <>
      {/* Baris tombol aksi Edit & Hapus */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setPhotoMode("upload");
            setPreviewUrl(null);
            setIsEditOpen(true);
          }}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-3.5 w-3.5"
          >
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
          Edit
        </button>

        <button
          type="button"
          onClick={() => setIsDeleteOpen(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:border-red-300 hover:bg-red-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-950/40"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-3.5 w-3.5"
          >
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          Hapus
        </button>
      </div>

      {/* Modal Edit Produk */}
      {isEditOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`edit-title-${product.id}`}
          className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => !isEditPending && setIsEditOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-2xl sm:p-6 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3
                  id={`edit-title-${product.id}`}
                  className="text-lg font-semibold text-[#111111] dark:text-neutral-100"
                >
                  Edit produk
                </h3>
                <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                  Perbarui informasi harga, spesifikasi, atau foto laptop.
                </p>
              </div>
              <button
                type="button"
                disabled={isEditPending}
                onClick={() => setIsEditOpen(false)}
                aria-label="Tutup dialog"
                className="rounded-lg p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              >
                ✕
              </button>
            </div>

            <form action={editFormAction} className="space-y-4">
              <input type="hidden" name="id" value={product.id} />
              <input
                type="hidden"
                name="existingImageUrl"
                value={product.image_url ?? ""}
              />
              <input type="hidden" name="photoMode" value={photoMode} />

              <div>
                <label
                  htmlFor={`edit-name-${product.id}`}
                  className="mb-1.5 block text-sm font-medium text-[#111111] dark:text-neutral-200"
                >
                  Nama produk <span className="text-red-500">*</span>
                </label>
                <input
                  id={`edit-name-${product.id}`}
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  defaultValue={product.name}
                  className="min-h-[44px] w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:bg-neutral-900"
                />
              </div>

              <div>
                <label
                  htmlFor={`edit-price-${product.id}`}
                  className="mb-1.5 block text-sm font-medium text-[#111111] dark:text-neutral-200"
                >
                  Harga (Rp) <span className="text-red-500">*</span>
                </label>
                <input
                  id={`edit-price-${product.id}`}
                  name="price"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={2000000000}
                  step={1}
                  required
                  defaultValue={product.price}
                  className="min-h-[44px] w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:bg-neutral-900"
                />
              </div>

              {/* Opsi Ganti Foto */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-sm font-medium text-[#111111] dark:text-neutral-200">
                    Foto laptop
                  </label>
                  <div className="inline-flex rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-0.5 text-xs dark:border-neutral-800 dark:bg-neutral-950">
                    <button
                      type="button"
                      onClick={() => setPhotoMode("upload")}
                      className={`rounded-md px-2.5 py-1 font-medium ${
                        photoMode === "upload"
                          ? "bg-white text-[#111111] shadow-sm dark:bg-neutral-800 dark:text-neutral-100"
                          : "text-neutral-500 dark:text-neutral-400"
                      }`}
                    >
                      Upload Baru
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoMode("url");
                        setPreviewUrl(null);
                      }}
                      className={`rounded-md px-2.5 py-1 font-medium ${
                        photoMode === "url"
                          ? "bg-white text-[#111111] shadow-sm dark:bg-neutral-800 dark:text-neutral-100"
                          : "text-neutral-500 dark:text-neutral-400"
                      }`}
                    >
                      Link URL
                    </button>
                  </div>
                </div>

                {photoMode === "upload" ? (
                  <div className="space-y-2">
                    <input
                      name="imageFile"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleFileChange}
                      className="block min-h-[44px] w-full cursor-pointer rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-neutral-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#4F46E5]/10 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#4F46E5] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:file:bg-[#4F46E5]/25 dark:file:text-indigo-300"
                    />
                    {previewUrl && (
                      <div className="relative h-32 w-full overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-neutral-800">
                        <Image
                          src={previewUrl}
                          alt="Pratinjau foto baru"
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Biarkan kosong jika tidak ingin mengganti foto saat ini.
                    </p>
                  </div>
                ) : (
                  <input
                    name="imageUrl"
                    type="url"
                    defaultValue={product.image_url ?? ""}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="min-h-[44px] w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:bg-neutral-900"
                  />
                )}
              </div>

              <div>
                <label
                  htmlFor={`edit-desc-${product.id}`}
                  className="mb-1.5 block text-sm font-medium text-[#111111] dark:text-neutral-200"
                >
                  Deskripsi
                </label>
                <textarea
                  id={`edit-desc-${product.id}`}
                  name="description"
                  rows={3}
                  maxLength={500}
                  defaultValue={product.description ?? ""}
                  className="min-h-[88px] w-full resize-y rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:bg-neutral-900"
                />
              </div>

              {editState.status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                >
                  {editState.message}
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={isEditPending}
                  onClick={() => setIsEditOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isEditPending}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#4F46E5] px-5 py-2 text-sm font-medium text-white hover:bg-[#4338CA] disabled:opacity-60"
                >
                  {isEditPending ? "Menyimpan..." : "Simpan perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dialog Konfirmasi Hapus Produk */}
      {isDeleteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`delete-title-${product.id}`}
          className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => !isDeletePending && setIsDeleteOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop w-full max-w-md rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
          >
            <h3
              id={`delete-title-${product.id}`}
              className="text-lg font-semibold text-[#111111] dark:text-neutral-100"
            >
              Hapus produk dari katalog?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Unit{" "}
              <span className="font-semibold text-[#111111] dark:text-neutral-200">
                {product.name}
              </span>{" "}
              akan dihapus permanen dari database IbnuTech.
            </p>

            {deleteState.status === "error" && (
              <div
                role="alert"
                className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                {deleteState.message}
              </div>
            )}

            <form
              action={deleteFormAction}
              className="mt-6 flex items-center justify-end gap-2.5"
            >
              <input type="hidden" name="id" value={product.id} />
              <button
                type="button"
                disabled={isDeletePending}
                onClick={() => setIsDeleteOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isDeletePending}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                {isDeletePending ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
