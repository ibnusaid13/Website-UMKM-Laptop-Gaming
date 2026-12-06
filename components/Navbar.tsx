import { ThemeToggle } from "@/components/ThemeToggle";

/**
 * Navigasi atas layar penuh (full-width) lengkap dengan tombol Light/Dark Mode.
 */
export function Navbar() {
  return (
    <nav className="sticky top-0 z-30 w-full border-b border-[#E5E5E5]/80 bg-[#FAFAFA]/85 backdrop-blur-md transition-colors dark:border-neutral-800/80 dark:bg-neutral-950/85">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#beranda"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white shadow-sm shadow-[#4F46E5]/30 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
            IT
          </span>
          <span className="text-base font-bold tracking-tight text-[#111111] transition-colors group-hover:text-[#4F46E5] dark:text-neutral-100 dark:group-hover:text-indigo-400">
            IbnuTech
          </span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-neutral-600 md:flex dark:text-neutral-400">
          {[
            { href: "#keunggulan", label: "Keunggulan" },
            { href: "#katalog", label: "Katalog" },
            { href: "#testimoni", label: "Testimoni" },
            { href: "#faq", label: "FAQ" },
            { href: "#cara-pesan", label: "Cara Pesan" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors hover:text-[#111111] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#4F46E5] after:transition-all after:duration-300 hover:after:w-full dark:hover:text-neutral-100"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-600 sm:inline-flex dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Toko Buka • 09.00–21.00
          </span>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
