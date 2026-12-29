/**
 * Pantalla Configuración (/configuracion): nombre, logo, apariencia, canales y
 * comisiones. No tiene botón de guardar: cada cambio se guarda al instante.
 */
"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { CheckIcon } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { channelLabels } from "@/config/labels";
import { cn } from "@/lib/cn";
import type { SalesChannel } from "@/types/common";
import { accents, themes } from "../appearance";
import { prepareLogo } from "../logo";
import { settingsStore, useSettings } from "../store";
import { BusinessLogo } from "./business-logo";
import { ChannelFeesPanel } from "./channel-fees-panel";

/** Todos los canales que existen, estén habilitados o no. */
const allChannels = Object.keys(channelLabels) as SalesChannel[];

/** Clases de los botones tipo "ficha" (tema, color, canal), según estén elegidos o no. */
const chip = (selected: boolean) =>
  cn(
    "flex h-10 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    selected
      ? "border-accent bg-accent-soft text-accent-strong"
      : "border-border text-muted hover:border-muted/40 hover:text-foreground",
  );

/** Pantalla de Configuración. */
export function ConfiguracionView() {
  const settings = useSettings();
  const update = settingsStore.update;

  // Mientras se escribe el nombre se guarda en cada tecla; si queda vacío no se guarda.
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const name = nameDraft ?? settings.businessName;
  const nameError = nameDraft !== null && !nameDraft.trim() ? "Poné el nombre de tu negocio." : undefined;

  // Selector de archivos oculto: el botón "Subir logo" lo abre.
  const fileInput = useRef<HTMLInputElement>(null);
  const [logoError, setLogoError] = useState<string>();

  /**
   * Se ejecuta al elegir una imagen: la achica, la guarda como logo o muestra el error.
   * Al final vacía el selector para poder volver a elegir el mismo archivo.
   */
  async function onLogoChange(file: File | undefined) {
    if (!file) return;
    setLogoError(undefined);
    try {
      update({ logo: await prepareLogo(file) });
    } catch (error) {
      setLogoError(error instanceof Error ? error.message : "No se pudo cargar la imagen.");
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  /** Habilita o deshabilita un canal, manteniendo el orden original. Siempre queda al menos uno. */
  function toggleChannel(channel: SalesChannel) {
    const enabled = settings.channels.includes(channel);
    const next = allChannels.filter((c) => (c === channel ? !enabled : settings.channels.includes(c)));
    if (next.length > 0) update({ channels: next });
  }

  /** Pide confirmación y vuelve toda la configuración a la de fábrica. */
  function reset() {
    if (window.confirm("¿Volver a la configuración original? Se pierden el nombre, el logo, los canales, las comisiones y los colores que elegiste.")) {
      setNameDraft(null);
      setLogoError(undefined);
      settingsStore.reset();
    }
  }

  return (
    <>
      <PageHeader
        title="Configuración"
        description="Personalizá el CRM para tu negocio. Los cambios se guardan solos."
      />

      <div className="grid max-w-5xl gap-4 lg:grid-cols-2">
        <Panel title="Tu negocio" description="Aparece en el menú y en la pantalla de inicio.">
          <div className="flex flex-col gap-5">
            <Field
              label="Nombre"
              value={name}
              maxLength={40}
              error={nameError}
              onChange={(e) => {
                setNameDraft(e.target.value);
                if (e.target.value.trim()) update({ businessName: e.target.value });
              }}
              onBlur={() => {
                if (name.trim()) update({ businessName: name.trim() });
                setNameDraft(null);
              }}
            />

            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">Logo</span>
              <div className="flex flex-wrap items-center gap-3">
                <BusinessLogo className="size-14 rounded-xl text-2xl" />
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  aria-label="Elegir logo"
                  tabIndex={-1}
                  onChange={(e) => onLogoChange(e.target.files?.[0])}
                />
                <Button variant="secondary" onClick={() => fileInput.current?.click()}>
                  {settings.logo ? "Cambiar logo" : "Subir logo"}
                </Button>
                {settings.logo && (
                  <Button variant="danger" onClick={() => update({ logo: undefined })}>
                    Quitar
                  </Button>
                )}
              </div>
              <p className={cn("text-sm", logoError ? "text-danger" : "text-muted")}>
                {logoError ?? "PNG o JPG, idealmente cuadrado. Si no subís uno, se usa la inicial del nombre."}
              </p>
            </div>
          </div>
        </Panel>

        <Panel title="Apariencia" description="Cómo se ve el CRM en este navegador.">
          <div className="flex flex-col gap-5">
            <fieldset>
              <legend className="mb-1.5 text-sm font-medium">Tema</legend>
              <div className="flex flex-wrap gap-2">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    aria-pressed={settings.theme === theme.id}
                    onClick={() => update({ theme: theme.id })}
                    className={chip(settings.theme === theme.id)}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1.5 text-sm font-medium">Color principal</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {accents.map((accent) => {
                  const selected = settings.accent === accent.id;
                  return (
                    <button
                      key={accent.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => update({ accent: accent.id })}
                      className={chip(selected)}
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-5 shrink-0 place-items-center rounded-full text-white"
                        style={{ background: accent.swatch }}
                      >
                        {selected && <CheckIcon className="size-3" />}
                      </span>
                      {accent.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        </Panel>

        <Panel
          className="lg:col-span-2"
          title="Canales de venta"
          description="Los que elijas aparecen al cargar una venta. Las ventas ya cargadas no cambian."
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {allChannels.map((channel) => {
              const enabled = settings.channels.includes(channel);
              const last = enabled && settings.channels.length === 1;
              return (
                <button
                  key={channel}
                  type="button"
                  aria-pressed={enabled}
                  disabled={last}
                  title={last ? "Tiene que quedar al menos un canal." : undefined}
                  onClick={() => toggleChannel(channel)}
                  className={cn(chip(enabled), "disabled:cursor-not-allowed")}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-4 shrink-0 place-items-center rounded border",
                      enabled ? "border-accent bg-accent text-accent-foreground" : "border-muted/50",
                    )}
                  >
                    {enabled && <CheckIcon className="size-3" />}
                  </span>
                  {channelLabels[channel]}
                </button>
              );
            })}
          </div>
        </Panel>

        <ChannelFeesPanel className="lg:col-span-2" />

        <Panel
          className="lg:col-span-2"
          title="Restablecer"
          description="Vuelve el nombre, el logo, los canales, las comisiones y los colores a como venían."
        >
          <p className="mb-4 text-sm text-muted">
            No borra tus ventas, productos ni contactos.
          </p>
          <Button variant="secondary" onClick={reset}>
            Restablecer configuración
          </Button>
        </Panel>
      </div>
    </>
  );
}
