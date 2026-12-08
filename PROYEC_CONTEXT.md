# Contexto del Proyecto - ZAMLI PWA

## Descripción del Software

**ZAMLI PWA** es una aplicación web progresiva (PWA) desarrollada con React y TypeScript que funciona como un panel de administración para la gestión de productos y punto de venta. La aplicación permite a los usuarios autenticarse, gestionar productos (crear, listar, eliminar), y acceder a diferentes módulos como Dashboard, Punto de Venta (POS) y Gestión de Productos.

### Características principales:
- Sistema de autenticación con tokens JWT
- Gestión de productos (CRUD)
- Interfaz de usuario moderna con Tailwind CSS
- Rutas protegidas
- Estado global con Zustand
- Integración con API REST
- Diseño responsivo

---

## Stack Tecnológico

### Dependencias principales:
- **React** (v19.2.0): Biblioteca para construir interfaces de usuario
- **React DOM** (v19.2.0): Renderizado de React en el navegador
- **React Router DOM** (v7.9.6): Enrutamiento y navegación
- **Zustand** (v5.0.8): Gestión de estado global
- **Axios** (v1.13.2): Cliente HTTP para peticiones API
- **Tailwind CSS** (v4.1.17): Framework CSS utility-first

### Herramientas de desarrollo:
- **Vite** (v7.2.2): Build tool y dev server
- **TypeScript** (v5.9.3): Tipado estático
- **ESLint**: Linter para calidad de código
- **PostCSS**: Procesador CSS
- **Autoprefixer**: Compatibilidad CSS

---

## Estructura del Proyecto

```
zamli-pwa/
├── public/                  # Archivos estáticos públicos
│   └── vite.svg
├── src/                     # Código fuente principal
│   ├── assets/              # Recursos estáticos (imágenes, iconos)
│   │   └── react.svg
│   ├── components/          # Componentes reutilizables
│   │   ├── layout/          # Componentes de layout
│   │   │   ├── Header.tsx
│   │   │   ├── MainLayout.tsx
│   │   │   └── Sidebar.tsx
│   │   └── ui/              # Componentes UI reutilizables
│   │       └── Modal.tsx
│   ├── features/            # Módulos funcionales organizados por feature
│   │   └── auth/            # Módulo de autenticación
│   │       ├── components/  # Componentes específicos de auth
│   │       │   └── LoginForm.tsx
│   │       └── services/    # Servicios específicos de auth
│   │           └── auth.service.ts
│   ├── lib/                 # Utilidades y configuraciones compartidas
│   │   └── api.ts           # Configuración de Axios e interceptores
│   ├── pages/               # Componentes de páginas (vistas principales)
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── PosPage.tsx
│   │   └── ProductsPage.tsx
│   ├── router/              # Configuración de rutas
│   │   ├── AppRouter.tsx
│   │   └── ProtectedRoute.tsx
│   ├── services/            # Servicios de negocio
│   │   └── productService.ts
│   ├── store/               # Estado global (Zustand stores)
│   │   └── auth.store.ts
│   ├── App.tsx              # Componente raíz de la aplicación
│   ├── App.css              # Estilos globales de App
│   ├── index.css            # Estilos globales (Tailwind imports)
│   └── main.tsx             # Punto de entrada de la aplicación
├── index.html               # Template HTML principal
├── package.json             # Dependencias y scripts
├── tsconfig.json            # Configuración TypeScript (referencias)
├── tsconfig.app.json        # Configuración TypeScript para aplicación
├── tsconfig.node.json       # Configuración TypeScript para Node
├── vite.config.ts           # Configuración de Vite
├── postcss.config.cjs       # Configuración de PostCSS
└── eslint.config.js         # Configuración de ESLint
```

---

## Organización de Carpetas y Descripción de Contenidos

### `/src/components`
Componentes reutilizables organizados por tipo:

#### `/src/components/layout`
Componentes estructurales del layout principal:

- **`MainLayout.tsx`**: Layout principal de la aplicación que incluye Sidebar, Header y área de contenido principal. Utiliza `<Outlet />` de React Router para renderizar las rutas hijas.

- **`Sidebar.tsx`**: Barra lateral de navegación con enlaces a las diferentes secciones (Dashboard, Punto de Venta, Productos). Muestra el estado activo de cada ruta usando `useLocation`.

- **`Header.tsx`**: Cabecera de la aplicación que muestra información del usuario autenticado y botón de cierre de sesión. Utiliza el store de autenticación para obtener los datos del usuario.

#### `/src/components/ui`
Componentes de interfaz de usuario reutilizables:

- **`Modal.tsx`**: Componente modal genérico con overlay, título y contenido personalizable. Utilizado para formularios y diálogos.

---

### `/src/features`
Organización por funcionalidades (feature-based architecture):

#### `/src/features/auth`
Módulo completo de autenticación:

- **`components/LoginForm.tsx`**: Formulario de inicio de sesión que maneja email y password. Integra con el servicio de autenticación y el store de Zustand. Incluye manejo de errores y estados de carga.

- **`services/auth.service.ts`**: Servicio que realiza peticiones de autenticación al backend. Mapea la respuesta del backend (`accessToken`) al formato esperado por el store (`token`).

---

### `/src/pages`
Componentes de página (vistas principales de rutas):

- **`HomePage.tsx`**: Página principal del dashboard. Actualmente muestra un título y descripción básica (placeholder).

- **`LoginPage.tsx`**: Página de inicio de sesión que envuelve el `LoginForm` en un layout centrado con diseño de tarjeta.

- **`PosPage.tsx`**: Página del módulo de Punto de Venta. Actualmente muestra un placeholder (pendiente de implementación).

- **`ProductsPage.tsx`**: Página completa de gestión de productos con:
  - Listado de productos en tabla
  - Búsqueda por nombre, SKU o categoría
  - Modal para crear nuevos productos
  - Funcionalidad de eliminación
  - Estados de carga con skeleton loaders
  - Manejo de errores
  - Validación de formularios
  - Indicadores de stock con colores

---

### `/src/router`
Configuración de enrutamiento:

- **`AppRouter.tsx`**: Define todas las rutas de la aplicación:
  - `/login`: Ruta pública para autenticación
  - `/`: Ruta protegida que envuelve `MainLayout` y contiene rutas hijas:
    - `/` (index): Dashboard (HomePage)
    - `/pos`: Punto de Venta (PosPage)
    - `/products`: Gestión de Productos (ProductsPage)

- **`ProtectedRoute.tsx`**: Componente wrapper que protege rutas verificando la existencia de un token de autenticación. Redirige a `/login` si no hay token.

---

### `/src/store`
Stores de Zustand para estado global:

- **`auth.store.ts`**: Store de autenticación que gestiona:
  - `token`: Token JWT del usuario autenticado
  - `user`: Datos del usuario
  - `login()`: Función para establecer token y usuario
  - `logout()`: Función para limpiar la sesión
  - Utiliza persistencia con `persist` middleware de Zustand para mantener la sesión en localStorage

---

### `/src/services`
Servicios de negocio para comunicación con la API:

- **`productService.ts`**: Servicio para gestión de productos:
  - `getProducts()`: Obtiene lista de productos
  - `createProduct()`: Crea un nuevo producto
  - `deleteProduct()`: Elimina un producto
  - Maneja la estructura de respuesta del backend `{ status, data }`
  - Define interfaces TypeScript: `Product`, `CreateProductDto`, `BackendResponse<T>`

---

### `/src/lib`
Utilidades y configuraciones compartidas:

- **`api.ts`**: Configuración centralizada de Axios:
  - Base URL: `http://localhost:3000/api`
  - Interceptor de requests: Añade token de autorización Bearer automáticamente
  - Interceptor de responses: Maneja errores 401 (no autorizado) y redirige al login, limpia el token del store

---

### `/src/assets`
Recursos estáticos como imágenes, iconos, etc.

---

### Archivos raíz de `/src`:

- **`main.tsx`**: Punto de entrada de la aplicación. Renderiza el componente `App` en el DOM, envuelve con `BrowserRouter` para habilitar el enrutamiento.

- **`App.tsx`**: Componente raíz que renderiza el `AppRouter`.

- **`index.css`**: Importa Tailwind CSS (`@import "tailwindcss"`).

- **`App.css`**: Estilos adicionales para el componente App (si existen).

---

## Sistema de Rutas

### Rutas Públicas:
- **`/login`**: Página de inicio de sesión (acceso sin autenticación)

### Rutas Protegidas:
Todas las rutas protegidas requieren autenticación y se renderizan dentro del `MainLayout`:

- **`/`** (Dashboard): Página principal del panel
- **`/pos`**: Módulo de Punto de Venta
- **`/products`**: Gestión de Productos

### Flujo de Navegación:
1. Usuario accede a cualquier ruta protegida sin token → Redirigido a `/login`
2. Usuario inicia sesión exitosamente → Redirigido a `/` (Dashboard)
3. Usuario navega entre rutas protegidas usando la Sidebar
4. Si el token expira (401) → Logout automático y redirección a `/login`

---

## Estado Global (Zustand)

### Store de Autenticación (`auth.store.ts`):
```typescript
{
  token: string | null
  user: User | null
  login: (token: string, user: User) => void
  logout: () => void
}
```

**Características:**
- Persistencia en localStorage con key `auth-store`
- Solo persiste `token` y `user`
- Acceso mediante hook: `useAuthStore((state) => state.token)`

---

## Integración con Backend

### Configuración de API:
- **Base URL**: `http://localhost:3000/api`
- **Formato de respuestas**: El backend devuelve `{ status, data }`
- **Autenticación**: Bearer Token en header `Authorization`

### Endpoints utilizados:
- `POST /auth/login`: Autenticación de usuario
  - Body: `{ email, password }`
  - Response: `{ accessToken, user }`

- `GET /products`: Obtener lista de productos
  - Response: `{ status, data: Product[] }`

- `POST /products`: Crear nuevo producto
  - Body: `CreateProductDto`
  - Response: `{ status, data: Product }`

- `DELETE /products/:id`: Eliminar producto

---

## Estilos y Diseño

### Tailwind CSS:
- Framework CSS utility-first
- Configurado con PostCSS
- Clases personalizadas para:
  - Colores: slate (grises), indigo (azules primarios), red/green/yellow (estados)
  - Layout: Flexbox, Grid
  - Espaciado consistente
  - Diseño responsivo

### Tema de colores:
- Fondo principal: `slate-50`
- Sidebar: `slate-900` (oscuro)
- Botones primarios: `indigo-600/700`
- Estados de error: `red-600/800`
- Estados de éxito: `green-100/800`

---

## TypeScript

### Configuración:
- **Target**: ES2022
- **Modo estricto**: Habilitado
- **JSX**: `react-jsx`
- **Module Resolution**: Bundler (Vite)

### Características:
- Tipado estricto en toda la aplicación
- Interfaces para modelos de datos (Product, User, etc.)
- Type safety en servicios y componentes

---

## Scripts de Desarrollo

```json
{
  "dev": "vite",              // Servidor de desarrollo
  "build": "tsc -b && vite build",  // Build de producción (TypeScript + Vite)
  "lint": "eslint .",         // Linter de código
  "preview": "vite preview"   // Preview del build de producción
}
```

---

## Características de Arquitectura

### Patrones utilizados:
1. **Feature-based organization**: Módulos organizados por funcionalidad
2. **Component composition**: Componentes pequeños y reutilizables
3. **Separation of concerns**: Lógica de negocio en servicios, UI en componentes
4. **Protected routes**: Middleware de protección de rutas
5. **Centralized API configuration**: Configuración única de Axios
6. **State management**: Zustand para estado global mínimo y eficiente
7. **Type safety**: TypeScript en toda la aplicación

### Buenas prácticas implementadas:
- Validación de formularios
- Manejo de errores consistente
- Estados de carga (loading states)
- Skeleton loaders para mejor UX
- Interceptores HTTP para autenticación automática
- Persistencia de sesión
- Logout automático en caso de 401

---

## Estado Actual del Proyecto

### Módulos implementados:
✅ Sistema de autenticación completo
✅ Gestión de productos (listar, crear, eliminar)
✅ Layout principal con Sidebar y Header
✅ Rutas protegidas
✅ Integración con backend

### Módulos pendientes:
⏳ Dashboard con métricas/estadísticas
⏳ Punto de Venta (POS) funcional
⏳ Edición de productos
⏳ Funcionalidades adicionales de gestión

---

## Notas de Desarrollo

- El proyecto está configurado para desarrollo local con backend en `localhost:3000`
- La aplicación utiliza React 19 (versión más reciente)
- Tailwind CSS v4 está en uso
- El proyecto está configurado como PWA (Progressive Web App) según el nombre, aunque el manifiesto PWA aún no está implementado




