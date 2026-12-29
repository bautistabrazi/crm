/** Botón del CRM con sus variantes de color y tamaño. */
import { cn } from "@/lib/cn";

/** Estilos: principal (color), secundario (con borde), fantasma (sin fondo) y peligro (para eliminar). */
type Variant = "primary" | "secondary" | "ghost" | "danger";
/** Tamaños: normal, o cuadrado para un solo ícono. */
type Size = "md" | "icon";

/** Clases de Tailwind de cada estilo. */
const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-foreground shadow-sm hover:bg-accent-hover",
  secondary:
    "border border-border bg-surface text-foreground hover:border-muted/40 hover:bg-background",
  ghost: "text-muted hover:bg-accent-soft hover:text-accent-strong",
  danger: "text-muted hover:bg-danger-soft hover:text-danger",
};

/** Clases de Tailwind de cada tamaño. */
const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  icon: "size-9",
};

/** Acepta todo lo de un <button> común (onClick, disabled…) más estilo y tamaño. */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Por defecto "primary". */
  variant?: Variant;
  /** Por defecto "md". */
  size?: Size;
}

/**
 * Botón con el estilo del CRM. Por defecto es type="button" para que no envíe
 * un formulario sin querer; el de guardar se marca con type="submit".
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg font-medium transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
