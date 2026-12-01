# Bergen Perfumes | Frontend

Aplicación web de comercio electrónico especializada en la venta de perfumes, desarrollada como proyecto académico de la asignatura Desarrollo Fullstack II (DSY1104), Duoc UC.

La aplicación integra una interfaz desarrollada en React con una API REST construida en Spring Boot y una base de datos PostgreSQL alojada en Neon.

## Enlaces del proyecto

| Recurso | Enlace |
|---|---|
| Aplicación en Vercel | https://bergen-perfumes-react.vercel.app |
| Aplicación en Render | https://bergen-perfumes.onrender.com |
| Backend | https://bergen-backend.onrender.com |
| Swagger | https://bergen-backend.onrender.com/swagger-ui/index.html |
| Repositorio frontend | https://github.com/francfernandeza-alt/bergen-perfumes-react |
| Repositorio backend | https://github.com/Xelosky13/bergen-backend |

## Tecnologías utilizadas

- React
- JavaScript
- Vite
- React Router
- Bootstrap
- Bootstrap Icons
- HTML5 y CSS3
- Fetch API
- Context API
- Jasmine
- Karma
- React Testing Library
- Docker y Nginx
- Git y GitHub
- Vercel y Render

## Funcionalidades del sistema

### Invitado

- Visualización del catálogo de perfumes.
- Búsqueda y filtrado de productos.
- Visualización del detalle de productos.
- Carrito de compras temporal.
- Registro e inicio de sesión.

### Cliente

- Funcionalidades de la tienda.
- Carrito de compras persistente.
- Sincronización del carrito de invitado al iniciar sesión.
- Registro y selección de direcciones de despacho.
- Selección de métodos de pago y envío.
- Confirmación de pedidos.
- Consulta del historial y detalle de pedidos.

### Administrador

- Acceso al panel administrativo.
- Creación, edición y desactivación de productos.
- Gestión de precios y stock.
- Carga de imágenes mediante ImgBB.
- Consulta de pedidos y sus detalles.

### Vendedor

- Acceso al panel de vendedor.
- Consulta del listado y detalle de productos.
- Consulta del listado y detalle de pedidos.
- Acceso restringido a operaciones administrativas.

## Arquitectura del frontend

El proyecto utiliza Atomic Design para organizar los componentes de interfaz, favoreciendo su reutilización, mantenimiento y separación de responsabilidades.

```text
src/
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── context/
├── hooks/
├── pages/
│   ├── admin/
│   ├── clientes/
│   ├── publicas/
│   └── vendedor/
├── scripts/
├── services/
├── styles/
├── test/
├── App.jsx
└── main.jsx
```

### Atomic Design

| Nivel | Responsabilidad | Ejemplos |
|---|---|---|
| Átomos | Elementos básicos reutilizables | Boton, Input, Texto, Imagen, Select |
| Moléculas | Combinación de elementos básicos | CampoFormulario, Buscador, ControlCantidad, MenuCuenta |
| Organismos | Componentes con funcionalidades completas | Header, Footer, FormularioProducto, TarjetaProducto |
| Templates | Estructuras generales de navegación | LayoutPrincipal, LayoutAdmin |
| Páginas | Vistas asociadas a rutas | Inicio, Catalogo, Carrito, ProductosAdmin |

## Integración con el backend

La comunicación se realiza mediante solicitudes HTTP utilizando Fetch API y servicios JavaScript.

Los servicios consumen los endpoints versionados bajo `/api/v2`.

```text
Usuario
   ↓
Página y componentes React
   ↓
Servicios JavaScript
   ↓
API REST - Spring Boot
   ↓
PostgreSQL - Neon
```

Los servicios centralizan las solicitudes HTTP, el procesamiento de respuestas y la adaptación de los datos recibidos desde el backend.

## Autenticación y gestión de sesiones

La autenticación utiliza sesiones HTTP administradas por Spring Security y cookies de sesión.

El frontend utiliza AuthContext para:

- Mantener el estado de autenticación.
- Identificar el usuario y su rol.
- Recuperar la sesión al recargar la página.
- Gestionar el inicio y cierre de sesión.
- Controlar el acceso a funcionalidades protegidas.

Las solicitudes autenticadas incluyen las credenciales de sesión. Las operaciones que modifican datos incorporan protección CSRF.

La implementación de sesiones HTTP en lugar de JWT corresponde a una alternativa autorizada por el docente.

## Restricciones de acceso

Las rutas protegidas y la interfaz se adaptan al rol del usuario autenticado.

La seguridad no depende únicamente del frontend. El backend verifica nuevamente los permisos antes de ejecutar operaciones protegidas.

## Gestión del carrito

CarritoContext centraliza el estado y las operaciones del carrito.

Para los invitados se utiliza almacenamiento local. Para los clientes autenticados, el carrito se administra mediante la API REST y se almacena en la base de datos.

Al iniciar sesión se realiza la sincronización de los productos agregados previamente como invitado.

## Instalación y ejecución local

### Requisitos

- Node.js
- npm
- Git
- Backend disponible

### Instalar dependencias

```bash
npm ci
```

### Ejecutar en desarrollo

```bash
npm run dev
```

El archivo `.env.development` define la URL de la API para el entorno de desarrollo.

```env
VITE_API_URL=http://localhost:8081/api/v2
```

### Compilar para producción

```bash
npm run build
```

En producción se utiliza una ruta relativa:

```env
VITE_API_URL=/api/v2
```

## Ejecución con Docker

Desde el directorio que contiene el archivo `compose.yaml` y ambos proyectos:

```bash
docker compose up -d --build
```

Servicios locales:

- Frontend: http://localhost:8080
- Backend: http://localhost:8081
- Swagger: http://localhost:8081/swagger-ui/index.html

## Despliegue

El frontend se encuentra desplegado en Vercel y Render.

Vercel utiliza reglas de reescritura definidas en `vercel.json`, mientras que el despliegue mediante Docker utiliza Nginx como servidor web y proxy hacia el backend.

Ambos despliegues consumen la misma API REST y comparten los datos almacenados en Neon.

Se utiliza UptimeRobot para monitorear la disponibilidad de los servicios publicados.

## Pruebas automatizadas

Las pruebas del frontend utilizan Jasmine, Karma y React Testing Library.

Se incluyen pruebas de:

- Componentes reutilizables.
- Formularios y validaciones.
- Páginas de la aplicación.
- Servicios de comunicación con la API.
- Comportamiento de componentes asociados a los contextos.

Para ejecutar las pruebas:

```bash
npm test
```

Se requiere un navegador Chrome compatible con ChromeHeadless.

## Documentación complementaria

- [Administración de productos](docs/admin-productos.md)
- [Integración de pedidos](docs/integracion-pedidos.md)
- [Documentación de pruebas](src/test/README.md)

## Control de versiones

El desarrollo se realiza colaborativamente mediante Git y GitHub, utilizando ramas de trabajo, commits y pull requests para integrar los cambios en la rama principal.

## Alcance académico

Bergen Perfumes es un proyecto académico. La selección de métodos de pago y la generación de pedidos no implican el procesamiento de transacciones bancarias reales.

---

Duoc UC | Desarrollo Fullstack II | 2026