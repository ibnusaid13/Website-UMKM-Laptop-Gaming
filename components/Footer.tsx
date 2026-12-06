import { STUDENT_NAME, STUDENT_NIM } from "@/lib/constants";

/**
 * Footer wajib tugas Cloud Computing dalam tata letak layar penuh.
 * Ubah nama dan NIM mahasiswa pada file lib/constants.ts.
 */
export function Footer() {
  return (
    <footer className="mt-20 w-full border-t border-[#E5E5E5] bg-white py-8 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12 dark:text-neutral-400">
        <p>
          Dibuat oleh{" "}
          <span className="font-medium text-[#111111] dark:text-neutral-200">
            {STUDENT_NAME}
          </span>
          , NIM{" "}
          <span className="font-medium text-[#111111] dark:text-neutral-200">
            {STUDENT_NIM}
          </span>
        </p>
        <p>Tugas Cloud Computing, di-deploy di Vercel</p>
      </div>
    </footer>
  );
}
