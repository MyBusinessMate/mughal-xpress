import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/devils-den", destination: "/", permanent: true },
      { source: "/devils-den/menu", destination: "/drinks", permanent: true },
      {
        source: "/devils-den/menu/:category",
        destination: "/drinks/:category",
        permanent: true,
      },
      {
        source: "/devils-den/drinks/:slug",
        destination: "/drinks/:slug",
        permanent: true,
      },
      { source: "/devils-den/about", destination: "/about", permanent: true },
      { source: "/devils-den/contact", destination: "/contact", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
