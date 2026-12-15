"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { TextareaField } from "@/components/ui/textarea-field";
import { formatCurrency } from "@/lib/format";
import type { Product } from "../types";

export interface ProductFormValues {
  name: string;
  price: number;
  cost?: number;
  stock: number;
  notes?: string;
}

interface ProductFormProps {
  /** Si se pasa, el formulario edita ese producto; si no, crea uno nuevo. */
  product?: Product;
  onSubmit: (values: ProductFormValues) => void;
  onCancel: () => void;
}

type Errors = Partial<Record<"name" | "price" | "cost" | "stock", string>>;

export function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  // Los inputs se manejan como texto y se convierten a número al guardar.
  const [name, setName] = useState(product?.name ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [cost, setCost] = useState(product?.cost !== undefined ? String(product.cost) : "");
  const [stock, setStock] = useState(product ? String(product.stock) : "");
  const [notes, setNotes] = useState(product?.notes ?? "");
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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const values: ProductFormValues = {
      name: name.trim(),
      price: Number(price.replace(",", ".")),
      // El costo es opcional: vacío = sin cargar (no es lo mismo que costo 0).
      cost: cost.trim() === "" ? undefined : Number(cost.replace(",", ".")),
      stock: Number(stock),
      notes: notes.trim() || undefined,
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
