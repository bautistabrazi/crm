"use client";

import { useEffect, useRef } from "react";

interface DialogProps {
  title: string;
  /** Se llama al cerrar con Escape, con el botón de cerrar o al hacer clic afuera. */
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Ventana modal basada en <dialog>. Se abre al montarse: para mostrarla,
 * renderizala condicionalmente (`{abierto && <Dialog ... />}`).
 */
export function Dialog({ title, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current.close();
      }}
      className="m-auto w-full max-w-md rounded-lg border border-border bg-surface p-0 text-foreground shadow-xl backdrop:bg-black/40"
    >
      <div className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Cerrar"
            className="rounded-md px-2 text-xl leading-none text-muted hover:text-foreground"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
