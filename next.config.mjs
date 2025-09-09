/** @type {import('next').NextConfig} */
// /next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      
    ],
  },

  webpack: (config, { isServer }) => {
    // keep your Konva fixes
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "konva/lib/index-node.js": "konva/lib/index.js",
    };
    if (isServer) {
      config.externals = [...(config.externals || []), "canvas"];
    }
    config.resolve.fallback = { ...(config.resolve.fallback || {}), canvas: false };
    return config;
  },
};

export default nextConfig;
