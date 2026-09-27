# Baby Bliss PV — Panel de Rentas

Panel administrativo (SPA) para gestionar las **rentas de equipo de bebé** de [Baby Bliss PV](https://babyblisspv.com): calendario, reservas, catálogo de productos y recibos imprimibles.

Hecho con **React + Vite + Tailwind** y montado bajo la ruta **`/admin/`**. Consume la **API REST de WordPress** del sitio (`/wp-json/srp/v1`).

## Funcionalidades

- **Login** de administrador.
- **Dashboard** con dos vistas: **calendario mensual** (reservas por rango de fechas) y **lista** en tabla.
- **Nueva reserva**: cliente, propiedad/hotel, fecha de entrega y de recolección, servicios (tipo, cantidad, importe y moneda **MXN/USD**), observaciones y totales por moneda.
- **Editar / eliminar** reservas existentes.
- **Catálogo de productos** (Configuración): alta y baja de tipos de servicio con nombre en **español e inglés**.
- **Recibo imprimible bilingüe (ES/EN)** con la opción de imprimir desde el navegador.

## Rutas

La app usa `basename="/admin"`, así que en producción todas cuelgan de `/admin`:

| Ruta | Pantalla | Protegida |
|---|---|---|
| `/login` | Inicio de sesión | No |
| `/` | Dashboard (calendario / lista) | Sí |
| `/nuevo` | Nueva reserva | Sí |
| `/editar/:id` | Editar reserva | Sí |
| `/configuracion` | Catálogo de productos | Sí |
| `/print/:id` | Recibo imprimible | Sí |

## API (WordPress REST)

La URL base se configura en `src/config.js`:

```js
export const API_URL = 'https://babyblisspv.com/wp-json/srp/v1';
```

| Método | Endpoint | Uso |
|---|---|---|
| `POST` | `/auth/login` | Iniciar sesión (`{ username, password }`). |
| `GET` | `/servicios` | Listar reservas. |
| `POST` | `/servicios` | Crear reserva. |
| `GET` | `/servicios/:id` | Ver una reserva. |
| `PUT` | `/servicios/:id` | Actualizar reserva. |
| `DELETE` | `/servicios/:id` | Eliminar reserva. |
| `GET` | `/config/tipos` | Listar tipos de servicio. |
| `POST` | `/config/tipos` | Crear tipo (`{ nombre_es, nombre_en }`). |
| `DELETE` | `/config/tipos/:id` | Eliminar tipo. |

## Requisitos

- **Node.js 18+** y npm.
- El backend de WordPress accesible (para que la app tenga datos y login).

## Desarrollo local

```bash
npm install
npm run dev      # Vite; abre http://localhost:5173/admin/
```

> Como `base` es `/admin/`, el dev server sirve la app en `http://localhost:5173/admin/`.

Otros scripts:

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo (Vite + HMR). |
| `npm run build` | Genera el build estático en `dist/`. |
| `npm run preview` | Previsualiza el build. |
| `npm run lint` | ESLint. |

## Deploy

Es una app **estática**: `npm run build` y sube `dist/` a una carpeta `/admin/` del dominio (o a donde sirva el backend). El backend sigue viviendo en WordPress.

## Estructura

```
src/
  main.jsx
  App.jsx                 Rutas (basename /admin) + AuthProvider
  config.js               API_URL del backend
  context/AuthContext.jsx Login/logout y estado del usuario (localStorage)
  components/
    Layout.jsx            Navbar + <Outlet/>
    Navbar.jsx            Navegación + cerrar sesión
    ProtectedRoute.jsx    Redirige a /login si no hay usuario
    Calendar.jsx          Calendario mensual (date-fns, locale es)
  pages/
    Login.jsx
    Dashboard.jsx         Calendario / lista, crear, editar, eliminar
    NewService.jsx        Formulario de nueva reserva
    EditService.jsx       Formulario de edición
    Settings.jsx          Catálogo de productos (ES/EN)
    PrintView.jsx         Recibo imprimible bilingüe
```

## Stack

- **React 19** · **Vite 7** · **React Router 7** · **Tailwind CSS 3**
- **date-fns** (calendario, `locale es`)
- **lucide-react** (iconos) — ver nota abajo
- **WordPress REST API** como backend

## Notas / problemas conocidos

- ⚠️ **Falta la dependencia `lucide-react`.** Se importa en `Navbar`, `Calendar`, `Dashboard`, `NewService`, `EditService`, `Settings`, `Login` y `PrintView`, pero **no está en `package.json` ni en `package-lock.json`**. En un `npm ci` limpio el build falla (`Failed to resolve import "lucide-react"`). Solución: `npm install lucide-react`.
- La sesión se guarda en **`localStorage`** y `ProtectedRoute` solo comprueba que exista un usuario guardado; no hay validación de token ni expiración, así que la protección es **solo del lado del cliente** (el backend debe ser el que realmente autorice).
- Los `fetch` no envían `credentials`; si el backend exige cookie de sesión, habría que añadirlo.
- La app apunta a la **API de producción** por defecto; para desarrollo conviene un entorno de WordPress de pruebas.
- El recibo (`PrintView`) carga el logo y enlaza a `babyblisspv.com` directamente.

## Licencia

Proyecto privado. `package.json` lo marca como `"private": true`.
