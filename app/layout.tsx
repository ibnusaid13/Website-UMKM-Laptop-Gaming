import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "IbnuTech — Katalog Laptop Gaming",
  description: "Laptop gaming pilihan, spesifikasi jelas, harga bersahabat.",
};

// Skrip ringan sebelum render awal agar tema gelap/terang tidak berkedip (no FOUC)
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ibnutech-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-[#111111] antialiased transition-colors duration-200 selection:bg-[#4F46E5]/15 selection:text-[#4F46E5] dark:bg-neutral-950 dark:text-neutral-100">
        {children}
      </body>
    </html>
  );
}
