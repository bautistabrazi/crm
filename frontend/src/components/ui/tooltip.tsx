import { useId } from "react";

interface TooltipProps {
  /** Texto breve que aparece al pasar el mouse o al enfocar con el teclado. */
  content: string;
  /** Elemento sobre el que se pasa el mouse. */
  children: React.ReactNode;
}

/**
 * Muestra una descripción corta al costado del elemento.
 * Se abre hacia la derecha para que no la corte una tabla con scroll, y oculta
 * no ocupa lugar (así no agrega barras de scroll).
 */
export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();

  return (
    <span className="group relative inline-flex">
      <span tabIndex={0} aria-describedby={id} className="cursor-help rounded outline-none focus-visible:ring-3 focus-visible:ring-accent/25">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute top-1/2 left-full z-10 ml-2 -translate-y-1/2 rounded-md bg-foreground px-2 py-1 text-xs font-normal whitespace-nowrap hidden text-background shadow-sm group-hover:block group-focus-within:block"
      >
        {content}
      </span>
    </span>
  );
}
