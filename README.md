# CRM

CRM adaptable para cualquier emprendimiento o comercio: vende por Mercado Libre,
Tiendanube, en el local, por WhatsApp o por donde sea.

## Módulos

| Módulo | Ruta | Qué hace |
|---|---|---|
| Ventas | `/ventas` | Ventas de todos los canales, con comisiones y envío |
| Clientes y proveedores | `/contactos` | Cartera de clientes y proveedores |
| Productos | `/productos` | Catálogo, precios, costos y stock |
| Métricas | `/metricas` | Indicadores del negocio |
| Contabilidad | `/contabilidad` | Ingresos, egresos y resultados |

Además, **Configuración** (`/configuracion`, al final del menú) permite cambiar
el nombre y el logo del negocio, los canales de venta y lo que cobra cada uno de comisión
(para calcularla sola en cada venta), el tema claro u oscuro y el color principal.

## Estructura

```
crm/
├── .github/workflows/deploy.yml   # Publica el frontend en GitHub Pages
├── backend/                       # (vacío por ahora)
└── frontend/
    └── src/
        ├── app/                   # Rutas (solo deciden qué se muestra en cada URL)
        │   ├── layout.tsx         # HTML raíz, fuentes, metadatos
        │   ├── globals.css        # Tailwind + tokens de diseño (colores)
        │   └── (crm)/             # Grupo de rutas con el menú lateral
        │       ├── layout.tsx     # Menú + área de contenido
        │       ├── page.tsx       # Inicio
        │       ├── ventas/  contactos/  productos/  metricas/  contabilidad/  configuracion/
        ├── modules/               # Lógica y UI de cada módulo
        │   └── <modulo>/
        │       ├── components/    # Componentes propios del módulo
        │       ├── types.ts       # Modelo de datos del módulo
        │       └── index.ts       # Lo que el módulo expone al resto de la app
        ├── components/
        │   ├── layout/            # Sidebar y estructura general
        │   └── ui/                # Componentes reutilizables (PageHeader, EmptyState…)
        ├── config/
        │   ├── business.ts        # Valores iniciales del negocio (moneda, idioma)
        │   └── modules.ts         # Registro de módulos (arma el menú y el inicio)
        ├── lib/                   # Utilidades (formato de moneda/fecha, cn)
        └── types/common.ts        # Tipos compartidos (canales, medios de pago…)
```

### Convenciones

- Las páginas en `app/` son finas: importan la vista desde `@/modules/<modulo>`.
- Un módulo no importa archivos internos de otro módulo; usa su `index.ts`.
- Nombres de archivo en `kebab-case`, componentes en `PascalCase`.
- Cada negocio se personaliza desde la pantalla Configuración (se guarda en el navegador).
  Las paletas de color están en `globals.css` (`[data-accent]`); el idioma y la moneda, en `config/business.ts`.

## Desarrollo

```bash
cd frontend
npm install
npm run dev
```

## Publicación

Cada push a `main` que toque `frontend/` ejecuta el workflow que publica en
`https://bautistabrazi.github.io/crm/`. Requiere, una sola vez, en GitHub:
**Settings → Pages → Source: GitHub Actions**.
