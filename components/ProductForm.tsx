"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { addProductAction, type ActionState } from "@/app/actions";

const initialState: ActionState = {
  status: "idle",
  message: "",
  submissionId: 0,
};

/**
 * Formulir sisi klien yang mendukung unggah foto produk (file atau URL)
 * dan terhubung langsung ke Server Action addProductAction.
 */
export function ProductForm() {
  const [state, formAction, isPending] = useActionState(
    addProductAction,
    initialState
  );
  const [photoMode, setPhotoMode] = useState<"upload" | "url">("upload");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  }

  return (
    <section
      id="tambah-produk"
      aria-labelledby="form-heading"
      className="animate-fade-up rounded-xl border border-[#E5E5E5] bg-white p-5 transition-shadow duration-300 hover:shadow-lg hover:shadow-[#4F46E5]/5 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="mb-5">
        <span className="inline-block rounded-md bg-[#4F46E5]/10 px-2.5 py-1 text-xs font-medium text-[#4F46E5] dark:bg-[#4F46E5]/20 dark:text-indigo-300">
          Panel Katalog
        </span>
        <h2
          id="form-heading"
          className="mt-2 text-lg font-semibold tracking-tight text-[#111111] dark:text-neutral-100"
        >
          Tambah produk
        </h2>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Masukkan unit laptop gaming baru beserta foto dan spesifikasinya.
        </p>
      </div>

      <form
        key={state.submissionId}
        action={(formData) => {
          setPreviewUrl(null);
          formAction(formData);
        }}
        className="space-y-4"
      >
        {/* Nama Produk */}
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-[#111111] dark:text-neutral-200"
          >
            Nama produk <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={120}
            defaultValue={state.values?.name ?? ""}
            placeholder="ASUS TUF Gaming F15"
            className="min-h-[44px] w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] placeholder:text-neutral-400 transition-colors focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-[#4F46E5] dark:focus:bg-neutral-900"
          />
        </div>

        {/* Harga (Rp) */}
        <div>
          <label
            htmlFor="price"
            className="mb-1.5 block text-sm font-medium text-[#111111] dark:text-neutral-200"
          >
            Harga (Rp) <span className="text-red-500">*</span>
          </label>
          <input
            id="price"
            name="price"
            type="number"
            inputMode="numeric"
            min={1}
            max={2000000000}
            step={1}
            required
            defaultValue={state.values?.price ?? ""}
            placeholder="18000000"
            className="min-h-[44px] w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] placeholder:text-neutral-400 transition-colors focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-[#4F46E5] dark:focus:bg-neutral-900"
          />
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Ketik angka saja tanpa titik atau koma, contoh: 18000000
          </p>
        </div>

        {/* Foto Produk (Opsional: Upload File atau Link URL) */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="block text-sm font-medium text-[#111111] dark:text-neutral-200">
              Foto laptop
            </label>
            <div className="inline-flex rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-0.5 text-xs dark:border-neutral-800 dark:bg-neutral-950">
              <button
                type="button"
                onClick={() => setPhotoMode("upload")}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  photoMode === "upload"
                    ? "bg-white text-[#111111] shadow-sm dark:bg-neutral-800 dark:text-neutral-100"
                    : "text-neutral-500 hover:text-[#111111] dark:text-neutral-400"
                }`}
              >
                Upload File
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhotoMode("url");
                  setPreviewUrl(null);
                }}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  photoMode === "url"
                    ? "bg-white text-[#111111] shadow-sm dark:bg-neutral-800 dark:text-neutral-100"
                    : "text-neutral-500 hover:text-[#111111] dark:text-neutral-400"
                }`}
              >
                Link URL
              </button>
            </div>
          </div>

          {photoMode === "upload" ? (
            <div className="space-y-2.5">
              <input
                id="imageFile"
                name="imageFile"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleFileChange}
                className="block min-h-[44px] w-full cursor-pointer rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-sm text-neutral-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#4F46E5]/10 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#4F46E5] hover:file:bg-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:file:bg-[#4F46E5]/25 dark:file:text-indigo-300"
              />
              {previewUrl && (
                <div className="relative h-36 w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950">
                  <Image
                    src={previewUrl}
                    alt="Pratinjau foto laptop"
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              )}
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Opsional • JPG, PNG, atau WebP (maks. 1,5 MB).
              </p>
            </div>
          ) : (
            <div>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                defaultValue={state.values?.imageUrl ?? ""}
                placeholder="https://images.unsplash.com/photo-..."
                className="min-h-[44px] w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] placeholder:text-neutral-400 transition-colors focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-[#4F46E5] dark:focus:bg-neutral-900"
              />
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Opsional • Kosongkan bila ingin memakai foto ilustrasi otomatis.
              </p>
            </div>
          )}
        </div>

        {/* Deskripsi (Opsional) */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-[#111111] dark:text-neutral-200"
            >
              Deskripsi
            </label>
            <span className="text-xs text-neutral-400 dark:text-neutral-500">
              Opsional
            </span>
          </div>
          <textarea
            id="description"
            name="description"
            rows={3}
            maxLength={500}
            defaultValue={state.values?.description ?? ""}
            placeholder="Core i7, RTX 4050, RAM 16GB, SSD 512GB"
            className="min-h-[88px] w-full resize-y rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-base text-[#111111] placeholder:text-neutral-400 transition-colors focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-[#4F46E5] dark:focus:bg-neutral-900"
          />
        </div>

        {/* Pesan Umpan Balik Validasi / Simpan */}
        {state.status === "error" && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
          >
            {state.message}
          </div>
        )}

        {state.status === "success" && (
          <div
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            {state.message}
          </div>
        )}

        {/* Tombol Simpan */}
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-base font-medium text-white shadow-sm shadow-[#4F46E5]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4338CA] hover:shadow-md hover:shadow-[#4F46E5]/30 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-neutral-900"
        >
          {isPending && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          )}
          {isPending ? "Menyimpan..." : "Simpan produk"}
        </button>
      </form>
    </section>
  );
}
