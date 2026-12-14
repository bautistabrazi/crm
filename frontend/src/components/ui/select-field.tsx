import { useId } from "react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Si se omite, el campo se muestra sin etiqueta visible (usar `aria-label`). */
  label?: string;
  error?: string;
  options: SelectOption[];
}

/** Lista desplegable con el mismo estilo que `Field`. */
export function SelectField({ label, error, options, className, ...props }: SelectFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
      )}
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error?.trim() ? errorId : undefined}
        className={cn(
          "h-11 w-full min-w-0 rounded-lg border bg-surface px-3 outline-none transition-colors",
          "focus:border-accent focus:ring-3 focus:ring-accent/15",
          error ? "border-danger" : "border-border",
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {/* Un error de solo espacios marca el campo en rojo sin mostrar texto. */}
      {error?.trim() && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
