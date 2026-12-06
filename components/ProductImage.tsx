"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductImageProps {
  src: string;
  alt: string;
}

/**
 * Menampilkan foto laptop dengan fallback ilustrasi rapi bila gambar gagal dimuat.
 */
export function ProductImage({ src, alt }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200 p-4 text-neutral-400 dark:from-neutral-800 dark:to-neutral-900 dark:text-neutral-500">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-10 w-10"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M2 20h20" strokeLinecap="round" />
        </svg>
        <span className="mt-2 text-xs font-medium">IbnuTech Gaming</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
      onError={() => setHasError(true)}
      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}
