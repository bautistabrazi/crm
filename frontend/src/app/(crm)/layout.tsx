/** Diseño compartido por todas las pantallas del CRM (la carpeta (crm) no aparece en la dirección). */
import { Sidebar } from "@/components/layout/sidebar";
import { AppearanceSync } from "@/modules/configuracion";

/** Estructura común a todas las pantallas del CRM: menú lateral + contenido. */
export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col md:flex-row">
      <AppearanceSync />
      <Sidebar />
      <main className="w-full min-w-0 flex-1 px-4 py-6 md:px-10 md:py-10">{children}</main>
    </div>
  );
}
