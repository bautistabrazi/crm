"use client";

import { useState } from "react";
import { Field } from "./field";

type FieldProps = React.ComponentProps<typeof Field>;

interface NumberFieldProps extends Omit<FieldProps, "value" | "onChange" | "error" | "inputMode"> {
  /** undefined = vacío. */
  value: number | undefined;
  /** Se llama en cada tecla con un número válido, o undefined si el campo quedó vacío. */
  onCommit: (value: number | undefined) => void;
  max?: number;
}

/** Convierte lo escrito en número (acepta coma decimal); vacío → undefined. */
const parse = (text: string) => (text.trim() === "" ? undefined : Number(text.replace(",", ".")));

/**
 * Campo numérico que guarda solo mientras se escribe: no necesita botón de guardar.
 * Si lo escrito no es válido, lo marca y no lo guarda; al salir del campo vuelve al último valor bueno.
 */
export function NumberField({ value, onCommit, max, onBlur, ...props }: NumberFieldProps) {
  // Lo que se está escribiendo (null = no se está editando, se muestra el valor guardado).
  const [draft, setDraft] = useState<string | null>(null);
  const parsed = draft === null ? value : parse(draft);
  let error: string | undefined;
  if (draft !== null && parsed !== undefined) {
    if (!Number.isFinite(parsed) || parsed < 0) error = "Número válido.";
    else if (max !== undefined && parsed > max) error = `Hasta ${max}.`;
  }

  return (
    <Field
      {...props}
      inputMode="decimal"
      value={draft ?? (value === undefined ? "" : String(value))}
      error={error}
      onChange={(e) => {
        setDraft(e.target.value);
        const next = parse(e.target.value);
        if (next === undefined || (Number.isFinite(next) && next >= 0 && (max === undefined || next <= max))) {
          onCommit(next);
        }
      }}
      onBlur={(e) => {
        setDraft(null);
        onBlur?.(e);
      }}
    />
  );
}
