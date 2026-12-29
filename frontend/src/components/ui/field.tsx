import { useId } from "react";
import { cn } from "@/lib/cn";

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Si se omite, el campo se muestra sin etiqueta visible (usar `aria-label`). */
  label?: string;
  error?: string;
  /** Texto fijo antes del valor, por ejemplo "$". */
  prefix?: string;
  /** Texto fijo después del valor, por ejemplo "%". */
  suffix?: string;
}

/**
 * Input con su etiqueta y mensaje de error.
 * Acepta todo lo de un <input> común (value, onChange, type…).
 */
export function Field({ label, error, prefix, suffix, className, ...props }: FieldProps) {
  // Id único para unir la etiqueta y el mensaje de error con el input (accesibilidad).
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
      )}
      <div
        className={cn(
          "flex h-11 items-center rounded-lg border bg-surface transition-colors",
          "focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/15",
          error ? "border-danger" : "border-border",
        )}
      >
        {prefix && <span className="pl-3 text-muted">{prefix}</span>}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error?.trim() ? errorId : undefined}
          className="h-full w-full min-w-0 bg-transparent px-3 outline-none placeholder:text-muted/60"
          {...props}
        />
        {suffix && <span className="pr-3 text-muted">{suffix}</span>}
      </div>
      {/* Un error de solo espacios marca el campo en rojo sin mostrar texto. */}
      {error?.trim() && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
