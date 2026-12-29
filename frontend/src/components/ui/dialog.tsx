"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "./icons";

interface DialogProps {
  /** Título de la ventana. */
  title: string;
  /** Se llama al cerrar con Escape, con el botón de cerrar o al hacer clic afuera. */
  onClose: () => void;
  /** "lg" para formularios con más campos (ej: una venta). */
  size?: "md" | "lg";
  /** Contenido de la ventana (normalmente un formulario). */
  children: React.ReactNode;
}

/**
 * Ventana modal basada en <dialog>. Se abre al montarse: para mostrarla,
 * renderizala condicionalmente (`{abierto && <Dialog ... />}`).
 */
export function Dialog({ title, onClose, size = "md", children }: DialogProps) {
  // Referencia al <dialog> real del navegador, para poder abrirlo y cerrarlo.
  const ref = useRef<HTMLDialogElement>(null);

  // Al aparecer en pantalla, se abre como ventana modal (bloquea lo de atrás).
  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      // Un clic en el fondo oscuro (fuera del contenido) cierra la ventana.
      onClick={(event) => {
        if (event.target === ref.current) ref.current.close();
      }}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto ${size === "lg" ? "max-w-2xl" : "max-w-md"} rounded-2xl bg-surface p-0 text-foreground shadow-2xl shadow-black/20 backdrop:bg-sidebar/50 backdrop:backdrop-blur-[2px]`}
    >
      <div className="p-6 md:p-7">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold tracking-tight">{title}</h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Cerrar"
            className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
          >
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
