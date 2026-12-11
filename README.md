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
        │       ├── ventas/  contactos/  productos/  metricas/  contabilidad/
        ├── modules/               # Lógica y UI de cada módulo
        │   └── <modulo>/
        │       ├── components/    # Componentes propios del módulo
        │       ├── types.ts       # Modelo de datos del módulo
        │       └── index.ts       # Lo que el módulo expone al resto de la app
        ├── components/
        │   ├── layout/            # Sidebar y estructura general
        │   └── ui/                # Componentes reutilizables (PageHeader, EmptyState…)
        ├── config/
        │   ├── business.ts        # Nombre, moneda y canales del negocio
        │   └── modules.ts         # Registro de módulos (arma el menú y el inicio)
        ├── lib/                   # Utilidades (formato de moneda/fecha, cn)
        └── types/common.ts        # Tipos compartidos (canales, medios de pago…)
```

### Convenciones

- Las páginas en `app/` son finas: importan la vista desde `@/modules/<modulo>`.
- Un módulo no importa archivos internos de otro módulo; usa su `index.ts`.
- Nombres de archivo en `kebab-case`, componentes en `PascalCase`.
- Para adaptar el CRM a un negocio se edita `config/business.ts` y los colores en `globals.css`.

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
