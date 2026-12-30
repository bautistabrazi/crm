/**
 * Formulario para cargar o editar un egreso general (alquiler, luz, sueldos…).
 * Se muestra dentro de la ventana que abre "Nuevo egreso".
 */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { NumberField } from "@/components/ui/number-field";
import { SelectField } from "@/components/ui/select-field";
import { paymentMethodLabels } from "@/config/labels";
import { fromDateInputValue, toDateInputValue } from "@/lib/dates";
import type { NewEntity } from "@/lib/local-collection";
import type { Contact } from "@/modules/contactos";
import type { PaymentMethod } from "@/types/common";
import { expenseCategories, expenseCategoryLabels } from "../labels";
import type { Expense, ExpenseCategory } from "../types";

/** Lo que devuelve el formulario: un egreso sin id ni fechas de creación (las pone el store). */
export type ExpenseFormValues = NewEntity<Expense>;

/** Datos que recibe el formulario desde la pantalla que lo abre ("props"). */
interface ExpenseFormProps {
  /** Si se pasa, el formulario edita ese egreso; si no, crea uno nuevo. */
  expense?: Expense;
  /** Clientes y proveedores; se usan los proveedores para el desplegable. */
  contacts: Contact[];
  /** Se llama con los datos ya validados al tocar el botón de guardar. */
  onSubmit: (values: ExpenseFormValues) => void;
  /** Se llama al tocar "Cancelar". */
  onCancel: () => void;
}

/** Mensaje de error de cada campo que lo necesite (vacío = sin error). */
type Errors = Partial<Record<"date" | "amount", string>>;

// Opciones de los desplegables, armadas una sola vez a partir de las listas de textos.
const categoryOptions = expenseCategories.map((value) => ({
  value,
  label: expenseCategoryLabels[value],
}));

const paymentOptions = (Object.keys(paymentMethodLabels) as PaymentMethod[]).map((value) => ({
  value,
  label: paymentMethodLabels[value],
}));

/** Valor del desplegable de proveedor cuando no se elige ninguno. */
const NO_SUPPLIER = "";

/**
 * Formulario de egreso. Guarda lo que se escribe en su propio estado y,
 * al tocar el botón, valida y le pasa los datos a `onSubmit`.
 * No guarda nada por sí mismo: eso lo hace la pantalla que lo abre.
 */
export function ExpenseForm({ expense, contacts, onSubmit, onCancel }: ExpenseFormProps) {
  // Un estado por campo. Al editar arranca con los valores del egreso; al crear, con valores por defecto.
  const [date, setDate] = useState(toDateInputValue(expense?.date));
  const [category, setCategory] = useState<ExpenseCategory>(expense?.category ?? "servicios");
  const [amount, setAmount] = useState<number | undefined>(expense?.amount);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    expense?.paymentMethod ?? "transferencia",
  );
  const [supplierId, setSupplierId] = useState(expense?.supplierId ?? NO_SUPPLIER);
  const [description, setDescription] = useState(expense?.description ?? "");
  const [errors, setErrors] = useState<Errors>({});

  const suppliers = contacts.filter((c) => c.kind === "proveedor");
  const supplierOptions = [
    { value: NO_SUPPLIER, label: "Sin proveedor" },
    ...suppliers.map((s) => ({ value: s.id, label: s.name })),
  ];
  // Si el proveedor se eliminó, se sigue mostrando para no perder el dato sin querer.
  if (supplierId && !suppliers.some((s) => s.id === supplierId)) {
    supplierOptions.push({ value: supplierId, label: "Proveedor eliminado" });
  }

  /**
   * Se ejecuta al enviar el formulario: revisa que haya fecha y monto,
   * muestra los errores si faltan y, si está todo bien, entrega los datos limpios.
   */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Evita que el navegador recargue la página, que es lo que hace un <form> por defecto.
    event.preventDefault();

    const newErrors: Errors = {};
    if (!date) newErrors.date = "Elegí la fecha.";
    if (!amount) newErrors.amount = "Ingresá el monto.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0 || !amount) return;

    onSubmit({
      date: fromDateInputValue(date),
      category,
      amount,
      paymentMethod,
      supplierId: supplierId || undefined,
      description: description.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Fecha"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          error={errors.date}
        />
        <div className="flex flex-col gap-1.5">
          <NumberField
            label="Monto"
            prefix="$"
            value={amount}
            onCommit={setAmount}
            autoFocus
            autoComplete="off"
          />
          {errors.amount && <p className="text-sm text-danger">{errors.amount}</p>}
        </div>
        <SelectField
          label="Rubro"
          value={category}
          onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
          options={categoryOptions}
        />
        <SelectField
          label="Medio de pago"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
          options={paymentOptions}
        />
      </div>
      <Field
        label="Detalle (opcional)"
        placeholder="Ej: luz de noviembre"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        autoComplete="off"
      />
      <SelectField
        label="Proveedor (opcional)"
        value={supplierId}
        onChange={(e) => setSupplierId(e.target.value)}
        options={supplierOptions}
      />
      <p className="-mt-2 text-sm text-muted">
        Las compras de mercadería y de insumos se van a cargar aparte, para que actualicen el stock y
        el costo.
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">{expense ? "Guardar cambios" : "Agregar egreso"}</Button>
      </div>
    </form>
  );
}
