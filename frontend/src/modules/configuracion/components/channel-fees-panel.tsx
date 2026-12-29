/** Panel de Configuración para cargar la comisión de cada canal de venta. */
"use client";

import { NumberField } from "@/components/ui/number-field";
import { Panel } from "@/components/ui/panel";
import { channelLabels } from "@/config/labels";
import type { ChannelFee, SalesChannel } from "@/types/common";
import { settingsStore, useSettings } from "../store";

/** Comisión vacía: un canal que no cobra nada. */
const EMPTY: ChannelFee = { percent: 0, perUnit: 0, perSale: 0 };

/** Lo que cobra cada canal habilitado, para calcular sola la comisión de cada venta. */
export function ChannelFeesPanel({ className }: { className?: string }) {
  const { channels, channelFees } = useSettings();

  /**
   * Guarda un campo de la comisión de un canal sin tocar los demás.
   *
   * @param channel Canal que se está editando.
   * @param field Qué parte: porcentaje, fijo por unidad o fijo por venta.
   * @param value Valor nuevo (vacío = 0).
   */
  function change(channel: SalesChannel, field: keyof ChannelFee, value: number | undefined) {
    const current = settingsStore.get().channelFees;
    settingsStore.update({
      channelFees: { ...current, [channel]: { ...EMPTY, ...current[channel], [field]: value ?? 0 } },
    });
  }

  // 0 se muestra vacío, así se ve de un vistazo qué canales cobran algo.
  const shown = (n: number | undefined) => (n ? n : undefined);

  return (
    <Panel
      className={className}
      title="Comisiones por canal"
      description="Con esto la comisión de cada venta se calcula sola. Si un producto tiene otra comisión en un canal, se carga en Productos."
    >
      <div className="hidden grid-cols-[9rem_1fr_1fr_1fr] gap-3 pb-2 text-xs text-muted sm:grid">
        <span>Canal</span>
        <span>Porcentaje del precio</span>
        <span>Fijo por unidad</span>
        <span>Fijo por venta</span>
      </div>
      <div className="flex flex-col gap-3">
        {channels.map((channel) => {
          const fee = channelFees[channel];
          const label = channelLabels[channel];
          return (
            <div
              key={channel}
              className="grid grid-cols-[9rem_1fr_1fr_1fr] items-center gap-3 max-sm:grid-cols-3 max-sm:gap-2"
            >
              <span className="text-sm font-medium max-sm:col-span-3">{label}</span>
              <NumberField
                aria-label={`Porcentaje de ${label}`}
                placeholder="0"
                suffix="%"
                max={100}
                value={shown(fee?.percent)}
                onCommit={(v) => change(channel, "percent", v)}
              />
              <NumberField
                aria-label={`Monto fijo por unidad en ${label}`}
                placeholder="0"
                prefix="$"
                value={shown(fee?.perUnit)}
                onCommit={(v) => change(channel, "perUnit", v)}
              />
              <NumberField
                aria-label={`Monto fijo por venta en ${label}`}
                placeholder="0"
                prefix="$"
                value={shown(fee?.perSale)}
                onCommit={(v) => change(channel, "perSale", v)}
              />
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted">
        Ejemplo: si Mercado Libre te cobra 14 % más $ 900 por unidad, poné 14 y 900. El porcentaje se
        calcula sobre lo que paga el cliente, con el descuento aplicado. Al cargar una venta podés
        corregir la comisión a mano.
      </p>
    </Panel>
  );
}
