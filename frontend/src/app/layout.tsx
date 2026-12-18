import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { appearanceScript } from "@/modules/configuracion/appearance";
import "./globals.css";

/** Títulos, marca y montos destacados. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

/** Texto de la interfaz. */
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { template: "%s | CRM", default: "CRM" },
  description:
    "CRM para administrar tu negocio: ventas, clientes, productos, métricas y contabilidad.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${instrumentSans.variable} h-full antialiased`}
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
