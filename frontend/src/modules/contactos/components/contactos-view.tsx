/** Pantalla Clientes y proveedores (/contactos): resumen, filtro, tabla y formulario. */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { PlusIcon } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/cn";
import { contactsStore, loadDemoContacts, useContacts } from "../store";
import type { Contact, ContactKind } from "../types";
import { ContactForm, type ContactFormValues } from "./contact-form";
import { ContactsSummary } from "./contacts-summary";
import { ContactsTable } from "./contacts-table";

/** null = cerrado, "new" = creando, Contact = editando ese contacto. */
type FormState = null | "new" | Contact;
/** Qué contactos se muestran. */
type Filter = "todos" | ContactKind;

/** Botones del filtro, con su texto. */
const filters: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "cliente", label: "Clientes" },
  { value: "proveedor", label: "Proveedores" },
];

/** Pantalla de Clientes y proveedores. */
export function ContactosView() {
  const contacts = useContacts();
  const [form, setForm] = useState<FormState>(null);
  const [filter, setFilter] = useState<Filter>("todos");

  // El contacto que se está editando (si la ventana está abierta en modo edición).
  const editing = form !== null && form !== "new" ? form : undefined;
  // Contactos del filtro elegido, en orden alfabético.
  const visible = (filter === "todos" ? contacts : contacts.filter((c) => c.kind === filter))
    .toSorted((a, b) => a.name.localeCompare(b.name, "es"));

  /** Guarda lo que devolvió el formulario (crea o edita) y cierra la ventana. */
  function handleSubmit(values: ContactFormValues) {
    if (editing) contactsStore.update(editing.id, values);
    else contactsStore.create(values);
    setForm(null);
  }

  /** Pide confirmación y, si se acepta, elimina el contacto. */
  function handleDelete(contact: Contact) {
    if (window.confirm(`¿Eliminar a "${contact.name}"? Esta acción no se puede deshacer.`)) {
      contactsStore.remove(contact.id);
    }
  }

  return (
    <>
      <PageHeader
        title="Clientes y proveedores"
        description="Administrá tu cartera de clientes y proveedores."
        actions={
          <Button onClick={() => setForm("new")}>
            <PlusIcon />
            Nuevo contacto
          </Button>
        }
      />

      {contacts.length === 0 ? (
        <EmptyState
          message="Todavía no hay contactos cargados."
          actions={
            <>
              <Button onClick={() => setForm("new")}>
                <PlusIcon />
                Agregar contacto
              </Button>
              <Button variant="secondary" onClick={loadDemoContacts}>
                Cargar contactos de ejemplo
              </Button>
            </>
          }
        />
      ) : (
        <>
          <ContactsSummary contacts={contacts} />

          <div role="group" aria-label="Filtrar por tipo" className="mb-4 flex gap-1">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "h-9 rounded-lg px-3.5 text-sm font-medium transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  filter === f.value
                    ? "bg-foreground text-background"
                    : "text-muted hover:bg-surface hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <EmptyState
              message={
                filter === "cliente" ? "No hay clientes cargados." : "No hay proveedores cargados."
              }
            />
          ) : (
            <ContactsTable contacts={visible} onEdit={setForm} onDelete={handleDelete} />
          )}
        </>
      )}

      {form !== null && (
        <Dialog
          title={editing ? "Editar contacto" : "Nuevo contacto"}
          size="lg"
          onClose={() => setForm(null)}
        >
          <ContactForm
            contact={editing}
            defaultKind={filter === "todos" ? "cliente" : filter}
            onSubmit={handleSubmit}
            onCancel={() => setForm(null)}
          />
        </Dialog>
      )}
    </>
  );
}
