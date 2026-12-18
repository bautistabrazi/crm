import { SettingsButton } from "@/components/layout/settings-button";
import { Sidebar } from "@/components/layout/sidebar";
import { AppearanceSync } from "@/modules/configuracion";

/** Estructura común a todas las pantallas del CRM: menú lateral + contenido. */
export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col md:flex-row">
      <AppearanceSync />
      <Sidebar />
      {/* Abajo queda lugar para que el botón de Configuración no tape el contenido. */}
      <main className="w-full min-w-0 flex-1 px-4 pt-6 pb-24 md:px-10 md:pt-10">{children}</main>
      <SettingsButton />
    </div>
  );
}
