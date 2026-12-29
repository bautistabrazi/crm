# Guía para leer el código del frontend

Cada archivo arranca con un comentario que dice para qué sirve, y cada función
tiene arriba un comentario `/** … */` que explica qué hace. Esta guía cubre los
conceptos que se repiten en todos lados y que no se vuelven a explicar en cada archivo.

## Cómo está organizado

```
src/
├── app/          Las páginas: qué dirección muestra qué pantalla (Next.js).
├── modules/      Un módulo por sección del CRM (ventas, productos, contactos…).
├── components/   Piezas visuales compartidas (botones, campos, menú lateral).
├── config/       Listas y textos fijos (módulos del menú, nombres de canales).
├── lib/          Utilidades (formato de plata y fechas, guardado de datos).
└── types/        Tipos que usan todos los módulos.
```

Todos los módulos siguen el mismo molde:

| Archivo | Qué tiene |
|---|---|
| `types.ts` | La forma de los datos (qué campos tiene una venta, un producto…). |
| `store.ts` | Dónde se guardan y cómo se crean, editan y eliminan. |
| `calc.ts` | Cuentas puras: reciben datos y devuelven un resultado. |
| `labels.ts` | Textos para mostrar ("pagada" → "Pagada"). |
| `demo-data.ts` | Datos de ejemplo. |
| `components/` | Las pantallas y sus partes. La principal termina en `-view.tsx`. |
| `index.ts` | Lo único que otros módulos pueden importar del módulo. |

## Conceptos de TypeScript

- **`interface` y `type`**: describen la forma de un dato. No hacen nada al
  correr la app: sirven para que el editor avise si falta un campo o si se pone
  un texto donde va un número.
- **`campo?: tipo`**: el `?` significa que el campo es opcional.
- **`"a" | "b"`**: el valor solo puede ser uno de esos textos.
- **`export`**: hace que algo se pueda usar desde otro archivo con `import`.
- **`@/`** en un import es un atajo a la carpeta `src/`.

## Conceptos de React

- **Componente**: una función que empieza con mayúscula y devuelve lo que se ve
  en pantalla, escrito en JSX (HTML dentro de JavaScript). Ej: `function Button()`.
- **Props**: los datos que un componente recibe de quien lo usa, como los
  atributos de una etiqueta HTML. `<Panel title="Ventas">` le pasa `title` a `Panel`.
  La `interface …Props` arriba de cada componente lista sus props.
- **`children`**: lo que va entre la etiqueta de apertura y la de cierre.
- **`useState`**: un valor que el componente recuerda entre dibujos.
  `const [nombre, setNombre] = useState("")` da el valor actual y la función
  para cambiarlo; al cambiarlo, el componente se vuelve a dibujar.
- **`useMemo`**: guarda el resultado de una cuenta y solo la rehace si cambian
  los datos de los que depende (la lista del final).
- **`useEffect`**: código que corre después de dibujar, para hablar con algo de
  afuera de React (abrir un `<dialog>`, escuchar al sistema).
- **`useRef`**: una referencia a un elemento real de la página, para poder
  hacer cosas como abrirlo o hacerle clic desde el código.
- **`useSyncExternalStore`**: conecta un componente con datos guardados fuera de
  React (los stores). Es lo que hace que la tabla se actualice sola al guardar.
  Los hooks `useSales`, `useProducts`, etc. lo usan por dentro.
- **Hook**: cualquier función que empieza con `use`. Solo se pueden llamar
  dentro de un componente.
- **`"use client"`**: al principio de un archivo, indica que ese código corre en
  el navegador (tiene botones, estado o usa el localStorage).
- **`{condición && <Algo />}`**: muestra `<Algo />` solo si la condición es verdadera.
- **`lista.map((x) => <Fila key={x.id} />)`**: dibuja un elemento por cada dato.
  `key` le permite a React distinguirlos.

## Los estilos (Tailwind)

Los estilos se escriben como clases directamente en cada elemento:
`className="rounded-lg px-4 text-sm"` = bordes redondeados, relleno horizontal,
texto chico. Los colores (`bg-accent`, `text-muted`…) están definidos en
`src/app/globals.css` y cambian con el tema claro u oscuro. La función `cn()`
junta clases y descarta las que no corresponden.

## Recorrido sugerido

1. `src/app/(crm)/ventas/page.tsx`: la página, de una línea.
2. `src/modules/ventas/components/ventas-view.tsx`: la pantalla completa.
3. `src/modules/ventas/store.ts`: qué pasa al guardar una venta.
4. `src/lib/local-collection.ts`: cómo se escribe en el navegador. Es la pieza
   que se va a reemplazar cuando exista el backend.
