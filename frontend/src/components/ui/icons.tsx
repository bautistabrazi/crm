/**
 * Íconos de trazo, 20×20. Heredan el color del texto.
 * Cada función exportada es un ícono distinto; su nombre dice cuál es.
 * El tamaño se cambia con `className` (por defecto "size-5").
 */

/** Acepta todo lo de un <svg> común. */
type IconProps = React.SVGProps<SVGSVGElement>;

/** Base común de todos los íconos: el <svg> con el grosor y el color de trazo. */
function Icon({ children, className = "size-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

/** Signo + (agregar). */
export function PlusIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Icon className={className} strokeWidth={2} {...props}>
      <path d="M10 4v12M4 10h12" />
    </Icon>
  );
}

/** Casa (inicio). */
export function HomeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 9 10 3.5 16.5 9v7a1 1 0 0 1-1 1h-3v-5h-5v5h-3a1 1 0 0 1-1-1V9Z" />
    </Icon>
  );
}

/** Carrito (Ventas). */
export function CartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 3.5h2l1.8 9h9l1.7-6.5H5.4" />
      <circle cx="7.5" cy="16" r="1" />
      <circle cx="14" cy="16" r="1" />
    </Icon>
  );
}

/** Personas (Clientes y proveedores). */
export function UsersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="7.5" cy="7" r="3" />
      <path d="M2 16.5c.6-2.9 2.8-4.5 5.5-4.5s4.9 1.6 5.5 4.5" />
      <path d="M13 4.2a3 3 0 0 1 0 5.6M15 12.3c1.5.6 2.6 2 3 4.2" />
    </Icon>
  );
}

/** Caja (Productos). */
export function BoxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m10 2.5 6.5 3.5v8L10 17.5 3.5 14V6L10 2.5Z" />
      <path d="M3.5 6 10 9.5 16.5 6M10 9.5v8" />
    </Icon>
  );
}

/** Gráfico de barras (Métricas). */
export function ChartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 16.5h14" />
      <path d="M5.5 13.5v-3M9 13.5V6.5M12.5 13.5v-5M16 13.5V4" />
    </Icon>
  );
}

/** Libro contable (Contabilidad). */
export function LedgerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="2.5" width="12" height="15" rx="1.5" />
      <path d="M7 6.5h6M7 10h6M7 13.5h3.5" />
    </Icon>
  );
}

/** Comprobante (Facturación). */
export function ReceiptIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 2.5h10v15l-2-1.3-1.7 1.3-1.3-1.3-1.3 1.3L7 16.2 5 17.5z" />
      <path d="M7.5 6.5h5M7.5 9.5h5M7.5 12.5h3" />
    </Icon>
  );
}

/** Lápiz (editar). */
export function PencilIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M13.5 3.5 16.5 6.5 7 16H4v-3l9.5-9.5Z" />
    </Icon>
  );
}

/** Tacho (eliminar). */
export function TrashIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M3.5 5.5h13M8 5.5V3.5h4v2M5.5 5.5l.8 11h7.4l.8-11M8.5 8.5v5M11.5 8.5v5" />
    </Icon>
  );
}

/** Cruz (cerrar). */
export function CloseIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Icon className={className} strokeWidth={2} {...props}>
      <path d="m5 5 10 10M15 5 5 15" />
    </Icon>
  );
}

/** Engranaje (Configuración). */
export function SettingsIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={1.9} {...props}>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  );
}

/** Tilde (confirmado). */
export function CheckIcon({ className = "size-4", ...props }: IconProps) {
  return (
    <Icon className={className} strokeWidth={2.2} {...props}>
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </Icon>
  );
}
