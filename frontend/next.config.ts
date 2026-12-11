import type { NextConfig } from "next";

/**
 * GitHub Pages sirve el sitio bajo /<nombre-del-repo> (ej: /crm).
 * El workflow de deploy define PAGES_BASE_PATH; en desarrollo queda vacío
 * y la app corre en la raíz (http://localhost:3000).
 */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Exportación estática: `next build` genera la carpeta `out/` con HTML/CSS/JS.
  output: "export",
  basePath,
  // GitHub Pages resuelve /ruta/ -> /ruta/index.html
  trailingSlash: true,
  // La optimización de imágenes necesita un servidor; en export se desactiva.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
