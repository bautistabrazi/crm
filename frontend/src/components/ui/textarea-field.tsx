import { useId } from "react";
import { cn } from "@/lib/cn";

/** Acepta todo lo de un <textarea> común más la etiqueta. */
interface TextareaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Etiqueta visible arriba del campo. */
  label: string;
}

/** Texto de varias líneas con el mismo estilo que `Field`. */
export function TextareaField({ label, className, rows = 3, ...props }: TextareaFieldProps) {
  const id = useId();

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        className="w-full resize-y rounded-lg border border-border bg-surface px-3 py-2.5 outline-none transition-colors placeholder:text-muted/60 focus:border-accent focus:ring-3 focus:ring-accent/15"
        {...props}
      />
    </div>
  );
}
