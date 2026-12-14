import { RowActions } from "@/components/ui/row-actions";
import { cn } from "@/lib/cn";
import { contactKindLabels } from "../labels";
import type { Contact } from "../types";

interface ContactsTableProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

const empty = <span className="text-muted/60">—</span>;

export function ContactsTable({ contacts, onEdit, onDelete }: ContactsTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead className="text-left text-muted">
          <tr className="border-b border-border">
            <th className="px-5 py-3 font-medium">Nombre</th>
            <th className="px-5 py-3 font-medium">Tipo</th>
            <th className="px-5 py-3 font-medium">Teléfono</th>
            <th className="px-5 py-3 font-medium">Email</th>
            <th className="px-5 py-3 font-medium">Ciudad</th>
            <th className="relative w-24 px-5 py-3">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr
              key={contact.id}
              className="border-b border-border transition-colors last:border-0 hover:bg-background/70"
            >
              <td className="px-5 py-3.5">
                <span className="block font-medium">{contact.name}</span>
                {contact.businessName && (
                  <span className="block text-xs text-muted">{contact.businessName}</span>
                )}
              </td>
              <td className="px-5 py-3.5">
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
                    contact.kind === "cliente"
                      ? "bg-accent-soft text-accent-strong"
                      : "bg-background text-muted ring-1 ring-border",
                  )}
                >
                  {contactKindLabels[contact.kind]}
                </span>
              </td>
              <td className="px-5 py-3.5 whitespace-nowrap tabular-nums">
                {contact.phone || empty}
              </td>
              <td className="px-5 py-3.5">{contact.email || empty}</td>
              <td className="px-5 py-3.5">{contact.city || empty}</td>
              <td className="px-3 py-2">
                <RowActions
                  name={contact.name}
                  onEdit={() => onEdit(contact)}
                  onDelete={() => onDelete(contact)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
