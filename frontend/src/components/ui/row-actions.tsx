import { Button } from "./button";
import { PencilIcon, TrashIcon } from "./icons";

interface RowActionsProps {
  /** Nombre del elemento, para los textos de accesibilidad (ej: "Editar Juan Pérez"). */
  name: string;
  /** Se llama al tocar el lápiz. */
  onEdit: () => void;
  /** Se llama al tocar el tacho. */
  onDelete: () => void;
}

/** Botones de editar y eliminar de una fila de tabla. */
export function RowActions({ name, onEdit, onDelete }: RowActionsProps) {
  return (
    <div className="flex justify-end gap-1">
      <Button variant="ghost" size="icon" onClick={onEdit} aria-label={`Editar ${name}`} title="Editar">
        <PencilIcon />
      </Button>
      <Button
        variant="danger"
        size="icon"
        onClick={onDelete}
        aria-label={`Eliminar ${name}`}
        title="Eliminar"
      >
        <TrashIcon />
      </Button>
    </div>
  );
}
