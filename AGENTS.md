<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Reglas Obligatorias de Arquitectura y Diseño — EMES Operations Frontend

## 0. Regla de Oro (Análisis Previo)
- **Siempre analiza, explica tu propuesta y espera la confirmación explícita del usuario ("ejecutar")** antes de crear o modificar archivos o ejecutar comandos.

## 1. Uso Exclusivo de los Colores del Theme en `src/app/globals.css` (Shadcn UI + Tailwind v4)
- **ESTÁ ESTRICTAMENTE PROHIBIDO** utilizar colores arbitrarios o hardcodeados en los componentes o páginas (ej. `bg-[#1f1b17]`, `text-[#f59e0b]`, `bg-zinc-900`, `text-slate-400`, `bg-orange-600`).
- **Todos los colores de fondos, textos, bordes, alertas, tarjetas, inputs, botones y badges** deben provenir **únicamente** de las variables semánticas del theme configuradas en `src/app/globals.css`:
  - **Fondos y Superficies**: `bg-background` (fondo principal `#161310`), `bg-card` (tarjetas de zonas y KPIs `#1f1b17`), `bg-popover`, `bg-secondary` / `bg-input` (controles, inputs y botones secundarios `#15120f`), `bg-muted` (`#28221d`).
  - **Textos**: `text-foreground` (texto primario cálido `#f4efea`), `text-card-foreground`, `text-secondary-foreground` (`#e6dfd7`), `text-muted-foreground` (subtítulos, métricas secundarias y firmas de ejecución `#9a8f82`).
  - **Acentos y Acciones Principales**:
    - **Botones de Guardar / Crear / Enviar**: `bg-primary` (`#e0562b`) y `text-primary-foreground` (`#ffffff`).
    - **Botones de Menú Seleccionado / Activo**: `bg-nav-active` (`#712c15`), `text-nav-active-foreground` (`#f4efea`) y `border-nav-active-border` (`#e0562b`).
  - **Títulos de Sección / Zonas y Hora**: `text-warning` o `text-accent` (Ámbar dorado `#f59e0b`).
  - **Estados y Alertas**:
    - Vencidas / Críticas: `text-destructive` (`#ef4444`), `bg-destructive-surface` (`#2d1618`), `border-destructive-border` (`#6e282b`).
    - Completadas / Éxito: `text-success` (`#22c55e`), `bg-success-surface` (`#13261c`), `border-success-border` (`#234e37`).
  - **Badges Operativos**:
    - Catering: `bg-badge-catering` (`#261e47`), `text-badge-catering-foreground` (`#b9adff`), `border-badge-catering-border` (`#4c3d8a`).
    - Extra / Plan del día: `bg-badge-extra` (`#122b3d`), `text-badge-extra-foreground` (`#67b7f7`), `border-badge-extra-border` (`#22577a`).
  - **Bordes y Focus**: `border-border` (`#332b24`), `ring-ring` (`#e0562b`).

## 2. Manejo Obligatorio de Formularios con `react-hook-form` y `zod`
- **Todos los formularios del proyecto** (creación, edición, login por PIN, filtros, programación de catering, agregar tarea extra, edición rápida en línea, etc.) **deben manejarse obligatoriamente con `react-hook-form` (`useForm`) y esquemas de validación `zod` conectados mediante `zodResolver` (`@hookform/resolvers/zod`)**.
- **Prohibido** construir formularios controlados únicamente con `useState` sueltos o recolectar datos manualmente fuera de `react-hook-form`.
- **Interacciones o campos altamente dinámicos** (selectores personalizados, botones de acción rápida, cambios de hora o zona, listas dinámicas de tareas):
  - Cuando un control sea muy dinámico o personalizado, su valor **debe actualizarse dentro del estado del formulario usando `setValue('campo', valor, { shouldValidate: true, shouldDirty: true })`** (o `useFieldArray` en arreglos dinámicos).
  - **Al momento de viajar la data hacia el backend (submit / mutación con Axios y TanStack Query)**, los datos **siempre** deben enviarse a través del flujo de **`handleSubmit` de `react-hook-form`**, garantizando que toda la data haya pasado por el esquema de `zod`.

## 3. Directiva `'use client';` Obligatoria en Todos los Componentes
- **Todos los componentes, páginas (`page.tsx`), layouts de grupos/vistas y módulos de UI** que se creen o modifiquen en el frontend **deben incluir obligatoriamente `'use client';` en la primera línea del archivo**.

## 4. Estructura Modular por Capas Obligatoria (Separación de Responsabilidades)
Todo módulo o vista del frontend (`<modulo>`, ej: `login`, `zona`, `roles`, `catering`, `plan-del-dia`, etc.) **debe construirse respetando estrictamente esta separación de archivos**:

1. **`src/types/<modulo>.types.ts` (y exportado en `src/types/index.ts`)**:
   - Define los esquemas de **`zod`** (`<modulo>Schema`) que se usarán con `zodResolver`.
   - Define los tipos inferidos (`z.infer<typeof <modulo>Schema>`) y las interfaces de request/response del módulo.
   - Todo debe re-exportarse en `src/types/index.ts` para importarse desde `@/types`.
2. **`src/services/<modulo>.service.ts` (y exportado en `src/services/index.ts`)**:
   - Contiene **únicamente** las llamadas HTTP hacia el backend utilizando la instancia configurada de Axios (`@/lib/axios`).
   - Ningún componente, página ni hook debe llamar a `axios` directamente; toda comunicación con la API pasa por su respectivo archivo `.service.ts`.
3. **`src/hooks/use<Modulo>Hook.ts` (y exportado en `src/hooks/index.ts`)**:
   - Centraliza **toda la lógica del módulo**: configuración de `useForm` con `zodResolver`, actualizaciones dinámicas con `setValue`, consultas (`useQuery`) y mutaciones (`useMutation`) de `@tanstack/react-query`, conexión con el store de Zustand (`@/store`), notificaciones con `sonner` y navegación (`useRouter`).
4. **`src/components/<modulo>/`**:
   - Carpeta con el mismo nombre de la vista o módulo que contiene los componentes de UI específicos de esa vista (todos con `'use client';` y usando únicamente los colores del theme en `globals.css`).
5. **`src/app/.../page.tsx` (Páginas Limpias)**:
   - El archivo `page.tsx` **SOLO puede contener UI, el llamado a su hook (`use<Modulo>Hook`) y el llamado a sus respectivos componentes de `src/components/<modulo>/`**.
   - **Prohibido** declarar dentro de `page.tsx` llamadas a Axios, servicios, `useQuery`, `useMutation`, esquemas de Zod o lógica de negocio.
6. **`src/store/slice/` y `src/store/useAppStore.ts`**:
   - Cuando un módulo requiera estado global persistente o compartido en cliente, se crea su slice en `src/store/slice/` y se conecta en `src/store/useAppStore.ts` (exportado por `src/store/index.ts`).

## 5. Diseño Responsive Obligatorio (`sm`, `md`, `lg`, `xl`, `2xl`)
- **Todos los componentes (`src/components/`) y páginas (`src/app/.../page.tsx`, `layout.tsx`) deben ser 100% responsive** y adaptarse de forma fluida a todos los breakpoints de Tailwind CSS:
  - **Base (Móvil / Celular del Manager)**: `< 640px`
  - **`sm`**: `>= 640px`
  - **`md` (Tablet vertical / Pantalla táctil compacta)**: `>= 768px`
  - **`lg` (Tablet horizontal / Pantalla táctil Frente y Cocina)**: `>= 1024px`
  - **`xl` (Consola PC / Laptop Manager)**: `>= 1280px`
  - **`2xl` (Monitores widescreen / Pantallas grandes de cocina)**: `>= 1536px`
- **Lineamientos de implementación responsive**:
  - Usar grillas y contenedores flexibles (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`, `flex-col md:flex-row`) que nunca provoquen desbordamiento horizontal involuntario.
  - Escalar paddings, espaciados (`gap-*`), tamaños de fuente (`text-xs sm:text-sm lg:text-base xl:text-lg`) y alturas de controles táctiles (`h-11 sm:h-12 lg:h-13 2xl:h-14`) según el tamaño de pantalla.



