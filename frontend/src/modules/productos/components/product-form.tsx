/** Formulario para cargar o editar un producto, con su comisión propia por canal. */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { NumberField } from "@/components/ui/number-field";
import { TextareaField } from "@/components/ui/textarea-field";
import { channelLabels } from "@/config/labels";
import { formatCurrency } from "@/lib/format";
import { useSettings } from "@/modules/configuracion";
import type { ProductChannelFee, SalesChannel } from "@/types/common";
import type { Product } from "../types";

/** Comisiones propias del producto, por canal. */
type ProductFees = NonNullable<Product["channelFees"]>;

/** Saca los canales que quedaron sin valores, para no guardar objetos vacíos. */
function cleanFees(fees: ProductFees): ProductFees | undefined {
  const entries = Object.entries(fees).filter(
    ([, fee]) => fee && (fee.percent !== undefined || fee.perUnit !== undefined),
  );
  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

/** Lo que devuelve el formulario al guardar. */
export interface ProductFormValues {
  name: string;
  price: number;
  /** Vacío = sin costo cargado (distinto de costo 0). */
  cost?: number;
  stock: number;
  notes?: string;
  /** Vacío = usa las comisiones generales de Configuración. */
  channelFees?: ProductFees;
}

interface ProductFormProps {
  /** Si se pasa, el formulario edita ese producto; si no, crea uno nuevo. */
  product?: Product;
  /** Se llama con los datos ya validados al guardar. */
  onSubmit: (values: ProductFormValues) => void;
  /** Se llama al tocar "Cancelar". */
  onCancel: () => void;
}

/** Mensaje de error de cada campo que lo necesite. */
type Errors = Partial<Record<"name" | "price" | "cost" | "stock", string>>;

/**
 * Formulario de producto. Muestra en vivo la ganancia por unidad cuando hay
 * precio y costo, y permite cargar una comisión distinta por canal.
 */
export function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  // Los inputs se manejan como texto y se convierten a número al guardar.
  const [name, setName] = useState(product?.name ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [cost, setCost] = useState(product?.cost !== undefined ? String(product.cost) : "");
  const [stock, setStock] = useState(product ? String(product.stock) : "");
  const [notes, setNotes] = useState(product?.notes ?? "");
  const [channelFees, setChannelFees] = useState<ProductFees>(product?.channelFees ?? {});
  const settings = useSettings();

  /**
   * Cambia un valor de la comisión propia de un canal.
   *
   * @param channel Canal que se está editando.
   * @param field Porcentaje o fijo por unidad.
   * @param value Valor nuevo (vacío = usar el general del canal).
   */
  function changeFee(channel: SalesChannel, field: keyof ProductChannelFee, value: number | undefined) {
    setChannelFees((current) => ({ ...current, [channel]: { ...current[channel], [field]: value } }));
  }

  // Canales habilitados, más los que este producto ya tenía cargados aunque después se quitaran.
  const feeChannels = [...new Set([...settings.channels, ...(Object.keys(channelFees) as SalesChannel[])])];
  const customFees = feeChannels.filter((c) => channelFees[c]?.percent !== undefined || channelFees[c]?.perUnit !== undefined);
  const [errors, setErrors] = useState<Errors>({});

  // Ganancia por unidad en vivo, solo si precio y costo son números válidos.
  const priceValue = Number(price.replace(",", "."));
  const costValue = Number(cost.replace(",", "."));
  const margin =
    price.trim() !== "" && cost.trim() !== "" && priceValue > 0 && costValue >= 0
      ? {
          amount: priceValue - costValue,
          percent: Math.round(((priceValue - costValue) / priceValue) * 100),
        }
      : null;

  /** Convierte los textos a números, valida y, si está todo bien, entrega los datos. */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Evita que el navegador recargue la página, que es lo que hace un <form> por defecto.
    event.preventDefault();

    const values: ProductFormValues = {
      name: name.trim(),
      price: Number(price.replace(",", ".")),
      // El costo es opcional: vacío = sin cargar (no es lo mismo que costo 0).
      cost: cost.trim() === "" ? undefined : Number(cost.replace(",", ".")),
      stock: Number(stock),
      notes: notes.trim() || undefined,
      channelFees: cleanFees(channelFees),
    };

    const newErrors: Errors = {};
    if (!values.name) newErrors.name = "Ingresá el nombre del producto.";
    if (price.trim() === "" || !Number.isFinite(values.price) || values.price < 0) {
      newErrors.price = "Ingresá un precio válido (0 o más).";
    }
    if (values.cost !== undefined && (!Number.isFinite(values.cost) || values.cost < 0)) {
      newErrors.cost = "Ingresá un costo válido (0 o más) o dejalo vacío.";
    }
    if (stock.trim() === "" || !Number.isInteger(values.stock) || values.stock < 0) {
      newErrors.stock = "Ingresá una cantidad entera (0 o más).";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Field
        label="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        autoFocus
        autoComplete="off"
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          label="Precio"
          inputMode="decimal"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          error={errors.price}
          placeholder="0"
          prefix="$"
        />
        <Field
          label="Costo (opcional)"
          inputMode="decimal"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          error={errors.cost}
          placeholder="Sin cargar"
          prefix="$"
        />
        <Field
          label="Stock"
          inputMode="numeric"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          error={errors.stock}
          placeholder="0"
        />
      </div>
      {margin !== null && (
        <p className="-mt-1 text-sm text-muted">
          {margin.amount >= 0
            ? `Ganás ${formatCurrency(margin.amount)} por unidad (${margin.percent}% del precio).`
            : `Perdés ${formatCurrency(-margin.amount)} por unidad: el costo supera al precio.`}
        </p>
      )}
      <details open={customFees.length > 0} className="group rounded-xl border border-border px-4 py-3">
        <summary className="cursor-pointer text-sm font-medium select-none">
          Comisión distinta por canal (opcional)
          {customFees.length > 0 && (
            <span className="ml-1 font-normal text-muted">
              · {customFees.map((c) => channelLabels[c]).join(", ")}
            </span>
          )}
        </summary>
        <p className="mt-2 mb-3 text-sm text-muted">
          Solo si en algún canal este producto paga otra comisión (por ejemplo, otra categoría de Mercado
          Libre). Lo que dejes vacío usa la comisión general del canal, que se ve en gris y se cambia en
          Configuración.
        </p>
        <div className="grid grid-cols-[8rem_1fr_1fr] gap-2 pb-1 text-xs text-muted max-sm:hidden">
          <span>Canal</span>
          <span>Porcentaje</span>
          <span>Fijo por unidad</span>
        </div>
        <div className="flex flex-col gap-2">
          {feeChannels.map((channel) => {
            const general = settings.channelFees[channel];
            const label = channelLabels[channel];
            return (
              <div key={channel} className="grid grid-cols-[8rem_1fr_1fr] items-center gap-2 max-sm:grid-cols-2">
                <span className="text-sm max-sm:col-span-2">{label}</span>
                <NumberField
                  aria-label={`Porcentaje de ${label} para este producto`}
                  suffix="%"
                  max={100}
                  placeholder={String(general?.percent ?? 0)}
                  value={channelFees[channel]?.percent}
                  onCommit={(v) => changeFee(channel, "percent", v)}
                />
                <NumberField
                  aria-label={`Monto fijo por unidad en ${label} para este producto`}
                  prefix="$"
                  placeholder={String(general?.perUnit ?? 0)}
                  value={channelFees[channel]?.perUnit}
                  onCommit={(v) => changeFee(channel, "perUnit", v)}
                />
              </div>
            );
          })}
        </div>
      </details>
      <TextareaField
        label="Observaciones"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Lo que quieras anotar sobre este producto"
      />
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">{product ? "Guardar cambios" : "Agregar producto"}</Button>
      </div>
    </form>
  );
}
