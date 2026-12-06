/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  experimental: {
    serverActions: {
      // Izinkan unggah foto produk hingga 4MB melalui Server Action
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
