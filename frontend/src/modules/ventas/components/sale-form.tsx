/**
 * Formulario para registrar o editar una venta: cliente, productos, descuento,
 * envío, comisión (calculada sola), medio de pago y estado. Muestra los totales
 * en vivo y revisa que haya stock antes de guardar.
 */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { CloseIcon, PlusIcon } from "@/components/ui/icons";
import { SelectField } from "@/components/ui/select-field";
import { TextareaField } from "@/components/ui/textarea-field";
import { channelLabels, paymentMethodLabels } from "@/config/labels";
import { fromDateInputValue, toDateInputValue } from "@/lib/dates";
import { formatCurrency } from "@/lib/format";
import { useSettings } from "@/modules/configuracion";
import type { Contact } from "@/modules/contactos";
import type { Product } from "@/modules/productos";
import type { PaymentMethod, SalesChannel } from "@/types/common";
import { itemsSubtotal, saleNet, stockUsage } from "../calc";
import { estimateFees } from "../fees";
import { saleStatuses, saleStatusLabels } from "../labels";
import type { SaleInput } from "../store";
import type { Sale, SaleItem, SaleStatus } from "../types";

interface SaleFormProps {
  /** Si se pasa, el formulario edita esa venta; si no, crea una nueva. */
  sale?: Sale;
  /** Catálogo, para elegir productos y revisar el stock. */
  products: Product[];
  /** Para elegir el cliente. */
  contacts: Contact[];
  /** Se llama con los datos ya validados al guardar. */
  onSubmit: (values: SaleInput) => void;
  /** Se llama al tocar "Cancelar". */
  onCancel: () => void;
}

/** Fila de producto tal como se edita (texto) antes de convertirla a número. */
interface ItemRow {
  /** Id interno de la fila, para que React no las confunda al agregar o quitar. */
  key: string;
  /** "" = todavía no se eligió producto. */
  productId: string;
  quantity: string;
  unitPrice: string;
  /** Costo copiado del producto al elegirlo; no se edita en la venta. */
  unitCost?: number;
}

/** Errores de una fila de producto. */
interface RowErrors {
  product?: string;
  quantity?: string;
  unitPrice?: string;
}

/** Errores de todo el formulario; `rows` tiene los de cada fila por su `key`. */
interface Errors {
  date?: string;
  customerName?: string;
  items?: string;
  rows?: Record<string, RowErrors>;
  discount?: string;
  shippingCost?: string;
  fees?: string;
}

/** Valor de la lista de clientes para "Otro": se escribe el nombre a mano. */
const OTHER_CUSTOMER = "__otro__";

/** Fila vacía para un producto nuevo (cantidad 1). */
const newRow = (): ItemRow => ({
  key: crypto.randomUUID(),
  productId: "",
  quantity: "1",
  unitPrice: "",
});

/** Convierte un renglón guardado en una fila editable (al editar una venta). */
const toRow = (item: SaleItem): ItemRow => ({
  key: crypto.randomUUID(),
  productId: item.productId ?? "",
  quantity: String(item.quantity),
  unitPrice: String(item.unitPrice),
  unitCost: item.unitCost,
});

/** Convierte un monto escrito por el usuario ("1500,50") a número; vacío = 0. */
const parseAmount = (value: string) => (value.trim() === "" ? 0 : Number(value.replace(",", ".")));
/** true si es un número válido y no negativo. */
const isValidAmount = (n: number) => Number.isFinite(n) && n >= 0;

// Opciones de los desplegables, armadas una sola vez.
const paymentOptions = (Object.keys(paymentMethodLabels) as PaymentMethod[]).map((value) => ({
  value,
  label: paymentMethodLabels[value],
}));

const statusOptions = saleStatuses.map((value) => ({ value, label: saleStatusLabels[value] }));

/**
 * Formulario de venta. Cada campo vive en su propio estado; los totales, la
 * comisión y los errores se recalculan en cada cambio.
 */
export function SaleForm({ sale, products, contacts, onSubmit, onCancel }: SaleFormProps) {
  const { channels, channelFees } = useSettings();
  const [date, setDate] = useState(toDateInputValue(sale?.date));
  const [channel, setChannel] = useState<SalesChannel>(
    sale?.channel ?? channels[0] ?? "local",
  );
  // "" = consumidor final, OTHER_CUSTOMER = nombre escrito a mano, otro valor = id del contacto.
  const [customerId, setCustomerId] = useState(
    sale?.customerId ?? (sale?.customerName ? OTHER_CUSTOMER : ""),
  );
  const [customerName, setCustomerName] = useState(sale?.customerName ?? "");
  const [rows, setRows] = useState<ItemRow[]>(sale ? sale.items.map(toRow) : [newRow()]);
  const [discount, setDiscount] = useState(sale?.discount ? String(sale.discount) : "");
  const [shippingCost, setShippingCost] = useState(
    sale?.shippingCost ? String(sale.shippingCost) : "",
  );
  const [fees, setFees] = useState(sale?.fees ? String(sale.fees) : "");
  // La comisión se calcula sola hasta que se escribe a mano. Una venta vieja sin
  // comisión también se calcula; una con comisión escrita la conserva.
  const [feesAuto, setFeesAuto] = useState(sale ? (sale.feesAuto ?? sale.fees === 0) : true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    sale?.paymentMethod ?? "efectivo",
  );
  const [status, setStatus] = useState<SaleStatus>(sale?.status ?? "pagada");
  const [notes, setNotes] = useState(sale?.notes ?? "");
  const [errors, setErrors] = useState<Errors>({});

  const productById = new Map(products.map((p) => [p.id, p]));
  // Stock que esta venta ya tenía tomado: al editarla, vuelve a estar disponible.
  const alreadyTaken = stockUsage(sale);

  // --- Opciones de las listas ---------------------------------------------

  // Si la venta usa un canal que después se quitó de la configuración, lo mantenemos.
  const channelOptions = [...new Set([...channels, channel])].map((value) => ({
    value,
    label: channelLabels[value],
  }));

  const customers = contacts
    .filter((c) => c.kind === "cliente" || c.id === customerId)
    .toSorted((a, b) => a.name.localeCompare(b.name, "es"));
  const customerOptions = [
    { value: "", label: "Consumidor final (sin cliente)" },
    ...customers.map((c) => ({ value: c.id, label: c.name })),
    ...(customerId && customerId !== OTHER_CUSTOMER && !customers.some((c) => c.id === customerId)
      ? [{ value: customerId, label: "Cliente eliminado" }]
      : []),
    { value: OTHER_CUSTOMER, label: "Otro (escribir el nombre)" },
  ];
  const isOtherCustomer = customerId === OTHER_CUSTOMER;

  const productOptions = [
    { value: "", label: "Elegí un producto…" },
    ...products
      .toSorted((a, b) => a.name.localeCompare(b.name, "es"))
      .map((p) => ({
        value: p.id,
        label: `${p.name} · ${p.stock + (alreadyTaken.get(p.id) ?? 0)} en stock`,
      })),
    // Productos de la venta que ya no están en el catálogo.
    ...(sale?.items ?? [])
      .filter((item) => item.productId && !productById.has(item.productId))
      .map((item) => ({ value: item.productId!, label: `${item.description} (eliminado)` })),
  ];

  // --- Filas de productos ---------------------------------------------------

  /** Cambia algunos campos de una fila de producto. */
  function updateRow(key: string, changes: Partial<ItemRow>) {
    setRows((current) => current.map((row) => (row.key === key ? { ...row, ...changes } : row)));
  }

  /** Al elegir un producto, completa su precio de lista y copia su costo. */
  function selectProduct(key: string, productId: string) {
    const product = productById.get(productId);
    updateRow(key, {
      productId,
      ...(product && { unitPrice: String(product.price), unitCost: product.cost }),
    });
  }

  /** Nombre a guardar del producto: el actual, o el que tenía en la venta si ya no existe. */
  function describe(productId: string): string {
    return (
      productById.get(productId)?.name ??
      sale?.items.find((item) => item.productId === productId)?.description ??
      "Producto"
    );
  }

  // Las filas convertidas a renglones de venta (con números), para calcular y guardar.
  const items: SaleItem[] = rows.map((row) => ({
    productId: row.productId || undefined,
    description: describe(row.productId),
    quantity: Number(row.quantity),
    unitPrice: parseAmount(row.unitPrice),
    unitCost: row.unitCost,
  }));

  // --- Totales en vivo ------------------------------------------------------

  // Si algo escrito no es un número, cuenta como 0 en los totales en vivo.
  const safe = (n: number) => (Number.isFinite(n) ? n : 0);
  const subtotal = safe(itemsSubtotal(items));
  const total = subtotal - safe(parseAmount(discount));

  const validItems = items.filter((item) => Number.isFinite(item.quantity) && item.quantity > 0);
  const estimate = estimateFees({ channel, items: validItems, total: Math.max(0, total) }, channelFees, productById);
  // Se usa la calculada si está en automático y hay comisión configurada para este canal.
  const useEstimate = feesAuto && estimate.configured;
  const feesValue = useEstimate ? estimate.amount : safe(parseAmount(fees));

  const net = saleNet({
    total,
    fees: feesValue,
    shippingCost: safe(parseAmount(shippingCost)),
  });

  // --- Guardar --------------------------------------------------------------

  /**
   * Valida todo (fecha, cliente, cada producto, stock y montos), marca los
   * errores y, si no hay ninguno, entrega la venta lista para guardar.
   */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Evita que el navegador recargue la página, que es lo que hace un <form> por defecto.
    event.preventDefault();

    const newErrors: Errors = {};
    const rowErrors: Record<string, RowErrors> = {};
    // Agrega un mensaje de error a un campo de una fila.
    const addRowError = (key: string, field: keyof RowErrors, message: string) => {
      rowErrors[key] = { ...rowErrors[key], [field]: message };
    };

    if (!date) newErrors.date = "Elegí la fecha.";
    if (isOtherCustomer && !customerName.trim()) {
      newErrors.customerName = "Escribí el nombre del cliente.";
    }
    if (rows.length === 0) newErrors.items = "Agregá al menos un producto.";

    rows.forEach((row, index) => {
      const item = items[index];
      if (!row.productId) addRowError(row.key, "product", "Elegí un producto.");
      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        addRowError(row.key, "quantity", "Cantidad entera mayor a 0.");
      }
      if (row.unitPrice.trim() === "" || !isValidAmount(item.unitPrice)) {
        addRowError(row.key, "unitPrice", "Precio válido (0 o más).");
      }
    });

    // Stock: una venta cancelada no lo descuenta, así que no hace falta revisarlo.
    if (status !== "cancelada") {
      const requested = stockUsage({ items, status });
      for (const [productId, quantity] of requested) {
        const product = productById.get(productId);
        if (!product) continue;
        const available = product.stock + (alreadyTaken.get(productId) ?? 0);
        if (quantity > available) {
          const message =
            available <= 0 ? "No hay stock de este producto." : `Solo hay ${available} en stock.`;
          rows
            .filter((row) => row.productId === productId)
            .forEach((row) => addRowError(row.key, "quantity", message));
        }
      }
    }

    const discountValue = parseAmount(discount);
    if (!isValidAmount(discountValue)) newErrors.discount = "Monto válido (0 o más).";
    else if (discountValue > subtotal) newErrors.discount = "No puede superar el subtotal.";
    if (!isValidAmount(parseAmount(shippingCost))) newErrors.shippingCost = "Monto válido (0 o más).";
    if (!useEstimate && !isValidAmount(parseAmount(fees))) newErrors.fees = "Monto válido (0 o más).";

    if (Object.keys(rowErrors).length > 0) newErrors.rows = rowErrors;
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      date: fromDateInputValue(date),
      channel,
      customerId: customerId && !isOtherCustomer ? customerId : undefined,
      customerName: isOtherCustomer ? customerName.trim() : undefined,
      items,
      discount: discountValue,
      fees: useEstimate ? estimate.amount : parseAmount(fees),
      feesAuto: useEstimate,
      shippingCost: parseAmount(shippingCost),
      total: subtotal - discountValue,
      status,
      paymentMethod,
      notes: notes.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          label="Fecha"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          error={errors.date}
        />
        <SelectField
          label="Canal"
          value={channel}
          onChange={(e) => setChannel(e.target.value as SalesChannel)}
          options={channelOptions}
        />
        <SelectField
          label="Cliente"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          options={customerOptions}
        />
        {isOtherCustomer && (
          <Field
            label="Nombre del cliente"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            error={errors.customerName}
            placeholder="Ej: Juan Pérez"
            autoComplete="off"
            autoFocus
            className="sm:col-start-3"
          />
        )}
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1.5 text-sm font-medium">Productos</legend>
        <div className="hidden grid-cols-[1fr_5.5rem_8.5rem_2.25rem] gap-2 text-xs text-muted sm:grid">
          <span>Producto</span>
          <span>Cantidad</span>
          <span>Precio unitario</span>
        </div>
        {rows.map((row, index) => {
          const rowError = errors.rows?.[row.key];
          const messages = [rowError?.product, rowError?.quantity, rowError?.unitPrice].filter(Boolean);
          return (
            <div key={row.key} className="flex flex-col gap-1">
              <div className="grid grid-cols-[1fr_5.5rem_8.5rem_2.25rem] items-start gap-2 max-sm:grid-cols-[1fr_1fr_2.25rem]">
                <SelectField
                  aria-label={`Producto ${index + 1}`}
                  value={row.productId}
                  onChange={(e) => selectProduct(row.key, e.target.value)}
                  options={productOptions}
                  error={rowError?.product ? " " : undefined}
                  className="max-sm:col-span-3"
                />
                <Field
                  aria-label={`Cantidad del producto ${index + 1}`}
                  inputMode="numeric"
                  value={row.quantity}
                  onChange={(e) => updateRow(row.key, { quantity: e.target.value })}
                  error={rowError?.quantity ? " " : undefined}
                />
                <Field
                  aria-label={`Precio unitario del producto ${index + 1}`}
                  inputMode="decimal"
                  prefix="$"
                  value={row.unitPrice}
                  onChange={(e) => updateRow(row.key, { unitPrice: e.target.value })}
                  error={rowError?.unitPrice ? " " : undefined}
                />
                <Button
                  variant="danger"
                  size="icon"
                  className="mt-1"
                  onClick={() => setRows((current) => current.filter((r) => r.key !== row.key))}
                  disabled={rows.length === 1}
                  aria-label={`Quitar producto ${index + 1}`}
                  title="Quitar"
                >
                  <CloseIcon />
                </Button>
              </div>
              {messages.length > 0 && <p className="text-sm text-danger">{messages.join(" ")}</p>}
            </div>
          );
        })}
        {errors.items && <p className="text-sm text-danger">{errors.items}</p>}
        <div>
          <Button variant="secondary" onClick={() => setRows((current) => [...current, newRow()])}>
            <PlusIcon />
            Agregar otro producto
          </Button>
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          label="Descuento"
          inputMode="decimal"
          prefix="$"
          placeholder="0"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          error={errors.discount}
        />
        <Field
          label="Costo de envío"
          inputMode="decimal"
          prefix="$"
          placeholder="0"
          value={shippingCost}
          onChange={(e) => setShippingCost(e.target.value)}
          error={errors.shippingCost}
        />
        <div className="flex flex-col gap-1">
          <Field
            label="Comisión del canal / pago"
            inputMode="decimal"
            prefix="$"
            placeholder="0"
            value={useEstimate ? String(estimate.amount) : fees}
            onChange={(e) => {
              setFeesAuto(false);
              setFees(e.target.value);
            }}
            error={errors.fees}
          />
          {useEstimate && (
            <p className="text-xs text-muted">Calculada con la comisión de {channelLabels[channel]}.</p>
          )}
          {!feesAuto && estimate.configured && (
            <button
              type="button"
              onClick={() => setFeesAuto(true)}
              className="self-start text-xs font-medium text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-accent"
            >
              Usar la calculada ({formatCurrency(estimate.amount)})
            </button>
          )}
        </div>
        <SelectField
          label="Medio de pago"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
          options={paymentOptions}
        />
        <SelectField
          label="Estado"
          value={status}
          onChange={(e) => setStatus(e.target.value as SaleStatus)}
          options={statusOptions}
        />
      </div>

      <TextareaField
        label="Notas"
        rows={2}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <dl className="grid gap-1.5 rounded-xl bg-background px-4 py-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatCurrency(subtotal)}</dd>
        </div>
        <div className="flex justify-between font-display text-lg font-semibold">
          <dt>Total que paga el cliente</dt>
          <dd className="tabular-nums">{formatCurrency(total)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Te queda (descontando envío y comisión)</dt>
          <dd className="tabular-nums">{formatCurrency(net)}</dd>
        </div>
      </dl>

      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">{sale ? "Guardar cambios" : "Registrar venta"}</Button>
      </div>
    </form>
  );
}
