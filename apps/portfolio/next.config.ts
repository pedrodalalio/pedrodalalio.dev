import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // um layout raiz por idioma: a página 404 geral precisa ficar fora deles
    globalNotFound: true,
  },
};

export default nextConfig;
