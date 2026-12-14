"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { TextareaField } from "@/components/ui/textarea-field";
import type { NewEntity } from "@/lib/local-collection";
import { contactKindLabels } from "../labels";
import type { Contact, ContactKind } from "../types";

export type ContactFormValues = NewEntity<Contact>;

interface ContactFormProps {
  /** Si se pasa, el formulario edita ese contacto; si no, crea uno nuevo. */
  contact?: Contact;
  /** Tipo preseleccionado al crear (según la pestaña activa). */
  defaultKind?: ContactKind;
  onSubmit: (values: ContactFormValues) => void;
  onCancel: () => void;
}

type Errors = Partial<Record<"name" | "email", string>>;

const kindOptions = (Object.keys(contactKindLabels) as ContactKind[]).map((value) => ({
  value,
  label: contactKindLabels[value],
}));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Devuelve el texto sin espacios de más, o undefined si quedó vacío. */
const optional = (value: string) => value.trim() || undefined;

export function ContactForm({ contact, defaultKind = "cliente", onSubmit, onCancel }: ContactFormProps) {
  const [kind, setKind] = useState<ContactKind>(contact?.kind ?? defaultKind);
  const [name, setName] = useState(contact?.name ?? "");
  const [businessName, setBusinessName] = useState(contact?.businessName ?? "");
  const [taxId, setTaxId] = useState(contact?.taxId ?? "");
  const [phone, setPhone] = useState(contact?.phone ?? "");
  const [email, setEmail] = useState(contact?.email ?? "");
  const [city, setCity] = useState(contact?.city ?? "");
  const [address, setAddress] = useState(contact?.address ?? "");
  const [notes, setNotes] = useState(contact?.notes ?? "");
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: Errors = {};
    if (!name.trim()) newErrors.name = "Ingresá el nombre.";
    if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
      newErrors.email = "Revisá el email (ej: nombre@dominio.com).";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      kind,
      name: name.trim(),
      businessName: optional(businessName),
      taxId: optional(taxId),
      phone: optional(phone),
      email: optional(email),
      city: optional(city),
      address: optional(address),
      notes: optional(notes),
      tags: contact?.tags ?? [],
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
        <SelectField
          label="Tipo"
          value={kind}
          onChange={(e) => setKind(e.target.value as ContactKind)}
          options={kindOptions}
        />
        <Field
          label="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          autoFocus
          autoComplete="off"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Razón social (opcional)"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          autoComplete="off"
        />
        <Field
          label="CUIT / DNI (opcional)"
          value={taxId}
          onChange={(e) => setTaxId(e.target.value)}
          autoComplete="off"
        />
        <Field
          label="Teléfono"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="off"
        />
        <Field
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="off"
        />
        <Field
          label="Ciudad"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          autoComplete="off"
        />
        <Field
          label="Dirección"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          autoComplete="off"
        />
      </div>
      <TextareaField label="Notas" value={notes} onChange={(e) => setNotes(e.target.value)} />
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">{contact ? "Guardar cambios" : "Agregar contacto"}</Button>
      </div>
    </form>
  );
}
