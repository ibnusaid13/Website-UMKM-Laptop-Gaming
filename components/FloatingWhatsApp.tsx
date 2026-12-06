import { buildWhatsAppUrl } from "@/lib/product-helpers";

/**
 * Tombol konsultasi WhatsApp mengambang di pojok kanan bawah ala website UMKM Indonesia.
 */
export function FloatingWhatsApp() {
  const waHref = buildWhatsAppUrl();

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi laptop via WhatsApp IbnuTech"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/40 active:scale-95"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.763.46 3.479 1.334 4.989L2 22l5.188-1.361a9.927 9.927 0 004.843 1.258h.004c5.515 0 9.965-4.452 9.965-9.968A9.907 9.907 0 0019.08 4.92 9.904 9.904 0 0012.031 2zm5.822 14.129c-.246.693-1.434 1.326-1.988 1.41-.508.076-1.152.108-1.858-.117-.429-.136-.979-.318-1.685-.623-2.965-1.28-4.901-4.265-5.049-4.463-.148-.197-1.206-1.605-1.206-3.062 0-1.456.763-2.172 1.034-2.469.271-.296.591-.37.788-.37.197 0 .394.002.566.01.182.009.425-.069.665.508.246.593.837 2.049.911 2.197.074.148.123.321.025.518-.099.198-.148.321-.296.494-.148.173-.311.386-.444.518-.148.148-.302.309-.13.605.173.296.766 1.264 1.645 2.048 1.13 1.008 2.083 1.321 2.379 1.469.296.148.468.123.641-.074.172-.198.739-.864.936-1.16.197-.296.394-.247.665-.148.271.099 1.725.814 2.02.962.296.148.493.222.567.346.074.123.074.716-.172 1.409z" />
      </svg>
      <span className="hidden sm:inline">Chat Admin WA</span>
    </a>
  );
}
