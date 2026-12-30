/**
 * Esqueleto de todo el sitio: la etiqueta <html>, las fuentes y el tema.
 * Next.js lo usa para todas las páginas; cada página se dibuja en `children`.
 */
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { appearanceScript } from "@/modules/configuracion/appearance";
import "./globals.css";

/**
 * Inter: la única fuente del CRM, para textos, títulos y montos.
 * Es de ancho variable, así que se cargan todos los grosores (400 a 700) en un solo archivo.
 * Next.js la descarga al compilar y la sirve junto con el sitio (no depende de Google al abrir la página).
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/** Título de la pestaña del navegador ("Ventas | CRM") y descripción del sitio. */
export const metadata: Metadata = {
  title: { template: "%s | CRM", default: "CRM" },
  description:
    "CRM para administrar tu negocio: ventas, clientes, productos, métricas y contabilidad.",
};

/** Estructura base del HTML; `children` es la página que se está viendo. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full antialiased`}
      // El script de abajo pone el tema y el color antes de que cargue React.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: appearanceScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
