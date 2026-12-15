# Pau's Tiny Universe

Catálogo web y tienda de cotización directa por WhatsApp para tejidos artesanales a crochet y amigurumis hechos a mano, construido con **React + Vite + Tailwind CSS**, **Supabase** y desplegado en **Vercel**, con cumplimiento legal peruano (INDECOPI / Ley N° 29733).

---

## Características principales

### Vitrina pública (`/`)
- **Catálogo interactivo** con buscador en tiempo real y filtros multicategoría desde la barra de navegación.
- **Portada Hero personalizable** desde el panel administrativo (`store_settings`).
- **Galería de múltiples imágenes con Lightbox** (carrusel táctil, flechas, indicadores y soporte para botón/gesto "Atrás" en móviles mediante sincronización con `window.history`).
- **Opciones de personalización múltiple** (colores, tamaños, detalles) y tiempo estimado de elaboración.
- **Cotización directa por WhatsApp** con mensaje prellenado estructurado (nombre del producto, código corto y personalizaciones elegidas) y botón flotante que se oculta automáticamente al llegar al footer (`IntersectionObserver`).
- **Scrollbars personalizados** y diseño responsive *mobile-first* acorde a la paleta pastel de la marca.

### Panel de Administración (`/admin`)
- **Autenticación protegida** con Supabase Auth y verificación de rol administrador (`profiles` + `is_admin()`).
- **Gestión de Productos:** creación, edición, eliminación, múltiples imágenes con selección de portada y **conversión automática a WebP** en el navegador (`src/lib/imageToWebp.js`) antes de subir a Supabase Storage.
- **Gestión de Categorías:** CRUD completo con bloqueo de eliminación si la categoría tiene productos asignados.
- **Libro de Reclamaciones:** bandeja con filtros por estado (`Pendiente`, `En Proceso`, `Respondido`, `Cerrado`), vista detallada y registro de respuesta oficial.
- **Configuración de la Tienda:** edición dinámica de WhatsApp, saludo, portada Hero, horarios, cobertura, plazos de entrega, política de devoluciones, razón social, RUC, domicilio fiscal y correo de contacto.

### Cumplimiento Legal Perú (INDECOPI & Ley N° 29733)
- **`/terminos`:** Términos y Condiciones de uso y cotización.
- **`/privacidad`:** Política de Privacidad y Tratamiento de Datos Personales (Ley N° 29733 y derechos ARCO).
- **`/envios-devoluciones`:** Cobertura, plazos de elaboración artesanal, cambios y devoluciones.
- **`/libro-reclamaciones`:** Libro de Reclamaciones Virtual conforme al Reglamento de INDECOPI (D.S. N° 011-2011-PCM), con selector `Reclamo` vs `Queja`, tipo de documento (`DNI`, `CE`, `Pasaporte`, `RUC`), bloque condicional para menor de edad (padre/madre/apoderado), código correlativo único (`LR-YYYY-XXXXX`) y constancia imprimible.

---

## Stack tecnológico

- **Frontend:** React 19, Vite 8, Tailwind CSS 3, React Router DOM 7, Framer Motion, Lucide React, React Hot Toast.
- **Backend & Base de Datos:** Supabase (PostgreSQL con RLS, Supabase Auth, Supabase Storage).
- **Hosting & CI/CD:** Vercel (con `vercel.json` para rewrites SPA).

---

## Seguridad en Supabase (RLS)

- `productos`, `categorias` y `store_settings`: lectura pública; escritura (`INSERT`, `UPDATE`, `DELETE`) restringida exclusivamente a administradores (`public.is_admin()`).
- `complaints` (Libro de Reclamaciones): inserción pública validada mediante función `SECURITY DEFINER` (`public.submit_complaint`) y política `INSERT` con `status = 'Pendiente'` y `admin_response IS NULL`; lectura (`SELECT`) y actualización (`UPDATE`) restringidas únicamente a administradores para proteger los datos personales (PII).
- **Storage (`productos`):** límite de 5 MB y tipos MIME permitidos (`image/webp`, `image/jpeg`, `image/png`).

---

## Estructura del proyecto

```text
src/
├── components/
│   ├── UI/                 # Button, Input, Modal, ImageLightbox
│   ├── FloatingWhatsApp.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── features/
│   ├── admin/              # ProductTable, ProductFormModal, CategoryManager,
│   │                       # StoreSettingsManager, ComplaintsManager
│   └── catalog/            # Hero, SearchBar, ProductGrid, ProductCard, ProductDetailModal
├── hooks/                  # useAuth, useProducts, useCategories, useImageUpload,
│                           # useStoreSettings, useComplaints, useHistoryBackClose
├── lib/
│   ├── imageToWebp.js      # Conversor y escalado automático a WebP vía Canvas
│   └── supabaseClient.js
├── pages/
│   ├── legal/              # LegalLayout, TermsPage, PrivacyPage,
│   │                       # ShippingReturnsPage, ComplaintsBookPage
│   ├── AdminDashboardPage.jsx
│   ├── AdminLoginPage.jsx
│   └── PublicCatalogPage.jsx
├── App.jsx
└── index.css
```

---

## Instalación y desarrollo local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Aldo-Canegalli/pau-tiny-universe.git
   cd "pau´s tiny universe"
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env` a partir de `.env.example`:
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-supabase-anon-key
   ```
   > Nunca expongas `SUPABASE_SERVICE_ROLE_KEY` en variables `VITE_*` ni en el repositorio.

4. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

---

## Scripts disponibles

- `npm run dev` — Inicia el servidor local de desarrollo con Vite.
- `npm run build` — Genera el bundle optimizado de producción en `dist/`.
- `npm run preview` — Previsualiza el build de producción localmente.
- `npm run lint` — Ejecuta `oxlint` sobre el código fuente.

---

## Despliegue en Vercel

1. Conecta el repositorio de GitHub en Vercel.
2. Configura las variables de entorno `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en **Settings → Environment Variables**.
3. El archivo `vercel.json` ya incluye los rewrites necesarios para las rutas de React Router (`/admin`, `/terminos`, `/privacidad`, `/envios-devoluciones`, `/libro-reclamaciones`).
