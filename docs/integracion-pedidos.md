# BERGEN PERFUMES - Integración de pedidos y compras

## 1. Información general

- Proyecto: Bergen Perfumes.
- Evaluación: Evaluación Parcial 3.
- Contrato de desarrollo: N.º 03.
- Módulo: Integración frontend de pedidos y compras.
- Rama: feat/integracion-pedidos.

## 2. Objetivo

Integrar el módulo de pedidos del backend con el frontend de Bergen Perfumes, permitiendo que los clientes puedan finalizar sus compras, consultar su historial y visualizar el detalle de sus pedidos.

Además, permitir que los administradores y vendedores consulten los pedidos registrados en la tienda según sus permisos.

## 3. Tecnologías utilizadas

- React.
- JavaScript y JSX.
- Vite.
- Bootstrap.
- React Router.
- Atomic Design.
- Spring Boot.
- Spring Security.
- PostgreSQL mediante Neon.
- Jasmine.
- Karma.
- React Testing Library.

## 4. Funcionalidades implementadas

### 4.1. Finalización de compra

- Consulta de productos del carrito.
- Consulta de regiones y comunas.
- Consulta de direcciones guardadas.
- Registro de nuevas direcciones.
- Selección de método de pago.
- Selección de método de envío.
- Visualización del resumen de compra.
- Confirmación del pedido mediante el backend.
- Visualización del número de pedido y estado.
- Actualización del carrito después de una compra exitosa.
- Prevención de solicitudes duplicadas mientras se procesa la compra.

### 4.2. Historial de pedidos del cliente

- Consulta de pedidos del usuario autenticado.
- Visualización del identificador del pedido.
- Fecha de creación.
- Estado del pedido.
- Total de la compra.
- Acceso al detalle de cada pedido.

### 4.3. Detalle del pedido

- Información general del pedido.
- Productos comprados.
- Cantidades.
- Precios unitarios registrados.
- Subtotal.
- Costo de envío.
- Total.
- Método de pago.
- Método de envío.
- Identificador de dirección cuando corresponda.

### 4.4. Administración y ventas

- Consulta de pedidos registrados.
- Identificación del cliente asociado.
- Visualización del estado y total.
- Acceso al detalle de cada pedido.
- Consulta según los permisos del usuario autenticado.

No se incorporaron operaciones de modificación o eliminación de pedidos.

## 5. Arquitectura del frontend

Se mantuvo la arquitectura existente del proyecto basada en Atomic Design, reutilizando componentes y separando las responsabilidades de las páginas, servicios y componentes visuales.

### 5.1. Servicios

- src/services/pedidoService.js
- src/services/checkoutService.js

Los servicios permiten realizar solicitudes HTTP al backend y manejar las respuestas y errores correspondientes.

### 5.2. Átomos

- src/components/atoms/Select.jsx

### 5.3. Moléculas

- src/components/molecules/CampoSelect.jsx

### 5.4. Organismos

- src/components/organisms/FormularioEnvio.jsx
- src/components/organisms/ResumenPedido.jsx
- src/components/organisms/TablaPedidosCliente.jsx
- src/components/organisms/TablaPedidosAdmin.jsx
- src/components/organisms/DetallePedido.jsx

### 5.5. Páginas de clientes

- src/pages/clientes/Envio.jsx
- src/pages/clientes/MisPedidos.jsx
- src/pages/clientes/DetallePedidoCliente.jsx

### 5.6. Páginas administrativas

- src/pages/admin/PedidosAdmin.jsx
- src/pages/admin/DetallePedidoAdmin.jsx

Las páginas administrativas también son utilizadas por el perfil vendedor según las rutas y permisos establecidos.

## 6. Integración con el backend

Las solicitudes utilizan la variable de entorno VITE_API_URL para establecer la dirección base de la API.

La versión utilizada corresponde a /api/v2.

Para el desarrollo local, el backend utiliza el puerto 8081.

### 6.1. Endpoints de pedidos

| Método | Endpoint | Funcionalidad |
|--------|----------|---------------|
| POST | /api/v2/pedidos | Crear pedido |
| GET | /api/v2/pedidos | Consultar pedidos propios |
| GET | /api/v2/pedidos/{idPedido} | Consultar detalle propio |
| GET | /api/v2/vendedor/pedidos | Consultar pedidos registrados |
| GET | /api/v2/vendedor/pedidos/{idPedido} | Consultar detalle administrativo |

### 6.2. Endpoints complementarios del checkout

| Método | Endpoint | Funcionalidad |
|--------|----------|---------------|
| GET | /api/v2/metodos-pago | Consultar métodos de pago |
| GET | /api/v2/metodos-envio | Consultar métodos de envío |
| GET | /api/v2/regiones | Consultar regiones |
| GET | /api/v2/regiones/{idRegion}/comunas | Consultar comunas |
| GET | /api/v2/direcciones | Consultar direcciones propias |
| POST | /api/v2/direcciones | Registrar dirección |

Los endpoints complementarios fueron implementados en el backend para permitir la integración del formulario de compra con los datos registrados en PostgreSQL.

## 7. Rutas del frontend

| Ruta | Perfil | Funcionalidad |
|------|--------|---------------|
| /envio | CLIENTE | Finalizar compra |
| /mis-pedidos | CLIENTE | Historial de pedidos |
| /mis-pedidos/:idPedido | CLIENTE | Detalle del pedido |
| /admin/pedidos | ADMIN | Listado de pedidos |
| /admin/pedidos/:idPedido | ADMIN | Detalle del pedido |
| /vendedor/pedidos | VENDEDOR | Listado de pedidos |
| /vendedor/pedidos/:idPedido | VENDEDOR | Detalle del pedido |

Se utilizaron las rutas existentes del proyecto, sin modificar la configuración general de navegación.

## 8. Flujo de compra

1. El cliente inicia sesión.
2. Agrega productos al carrito.
3. Ingresa a la página de finalización de compra.
4. Selecciona una dirección guardada o registra una nueva.
5. Selecciona el método de pago.
6. Selecciona el método de envío.
7. Revisa el resumen de compra.
8. Confirma el pedido.
9. El frontend envía la solicitud al backend.
10. El backend valida los datos, precios y disponibilidad de stock.
11. El backend registra el pedido y sus detalles.
12. El backend actualiza el stock y vacía el carrito.
13. El frontend muestra la confirmación del pedido.
14. El frontend solicita la actualización del carrito.
15. El cliente puede consultar el pedido desde su historial.

Para el retiro en tienda no se requiere una dirección de despacho.

## 9. Datos enviados al crear un pedido

Ejemplo de solicitud POST a /api/v2/pedidos:

```json
{
    "idDireccion": 1,
    "idMetodoPago": 3,
    "idMetodoEnvio": 1
}
```

Los identificadores del ejemplo son ilustrativos. Durante el funcionamiento de la aplicación se utilizan los datos obtenidos desde el backend.

El frontend no envía precios, cantidades totales ni identificadores de usuario para determinar el valor definitivo del pedido.

El backend obtiene los productos desde el carrito del usuario autenticado y realiza los cálculos correspondientes.

## 10. Respuesta de confirmación

Ejemplo simplificado de una respuesta exitosa:

```json
{
    "idPedido": 10,
    "estado": "PENDIENTE_PAGO",
    "metodoPago": "Transferencia bancaria",
    "metodoEnvio": "Despacho estándar",
    "subtotal": 64000,
    "costoEnvio": 3990,
    "total": 67990
}
```

El frontend utiliza los valores recibidos para mostrar la confirmación de compra.

El estado PENDIENTE_PAGO indica que el pedido fue registrado, pero no representa un pago procesado.

El proyecto no incorpora una pasarela de pago real.

## 11. Autenticación y seguridad

Se mantuvo el sistema de autenticación existente mediante sesiones HTTP y cookies.

Las solicitudes al backend utilizan:

- credentials: include.
- Token CSRF para solicitudes de escritura.
- Validación de permisos mediante Spring Security.

Se reutilizaron AuthContext y CarritoContext sin modificar su implementación.

El cliente solamente puede consultar sus propios pedidos.

Los administradores y vendedores pueden consultar los pedidos mediante los endpoints autorizados.

Las validaciones definitivas se realizan en el backend.

## 12. Manejo de errores

Se contemplaron los siguientes escenarios:

- Carrito vacío.
- Stock insuficiente.
- Sesión expirada.
- Acceso no autorizado.
- Pedido inexistente.
- Datos de compra inválidos.
- Error de conexión.
- Error al actualizar el carrito.

Cuando la creación del pedido falla, el frontend no elimina los productos del carrito.

Si el pedido se registra correctamente, pero ocurre un problema al actualizar el carrito, se informa al usuario sin volver a crear el pedido.

## 13. Integración con PostgreSQL y Neon

La comunicación con la base de datos se realiza exclusivamente mediante el backend.

El frontend no establece conexiones directas con PostgreSQL.

Durante las validaciones de integración se comprobaron las consultas de métodos de pago, métodos de envío, regiones, comunas y direcciones.

También se verificó el registro y persistencia de una dirección de prueba en Neon.

Las pruebas automatizadas del frontend utilizan respuestas simuladas para evitar modificaciones en la base de datos compartida.

## 14. Pruebas automatizadas del frontend

Se actualizaron los siguientes archivos:

- src/test/components/organisms/FormularioEnvio.spec.jsx
- src/test/pages/clientes/Envio.spec.jsx

### 14.1. FormularioEnvio

| Prueba | Resultado |
|--------|-----------|
| Visualización de campos | Aprobada |
| Ingreso de datos | Aprobada |
| Consulta de comunas según región | Aprobada |
| Envío de datos del pedido | Aprobada |
| Validación de dirección guardada | Aprobada |
| Retiro en tienda sin dirección | Aprobada |
| Actualización del costo de envío | Aprobada |
| Deshabilitación durante el procesamiento | Aprobada |

Total: 8 pruebas aprobadas.

### 14.2. Envio

| Prueba | Resultado |
|--------|-----------|
| Carrito vacío | Aprobada |
| Visualización del formulario y productos | Aprobada |
| Confirmación del pedido y actualización del carrito | Aprobada |
| Stock insuficiente | Aprobada |
| Sesión expirada | Aprobada |
| Error de conexión | Aprobada |

Total: 6 pruebas aprobadas.

### 14.3. Resultado general del módulo

- Pruebas ejecutadas: 14.
- Pruebas aprobadas: 14.
- Pruebas fallidas: 0.
- Porcentaje de aprobación: 100%.

Las pruebas utilizan Jasmine, Karma y React Testing Library.

Se simularon las respuestas HTTP mediante window.fetch y se utilizaron los proveedores reales de autenticación y carrito en las pruebas de la página Envio.

Estas pruebas verifican el comportamiento del frontend y no reemplazan las pruebas de integración con el backend y la base de datos.

## 15. Pruebas complementarias del backend

Para los endpoints complementarios del checkout se implementaron:

| Tipo de prueba | Cantidad | Resultado |
|----------------|----------|-----------|
| Servicio | 9 | Aprobadas |
| Controlador | 8 | Aprobadas |
| Seguridad y autorización | 22 | Aprobadas |
| Total | 39 | Aprobadas |

La documentación correspondiente se encuentra en el repositorio del backend, dentro de docs/modulo-pedidos.md.

## 16. Validación final

Fecha de validación: 1 de diciembre de 2026.

### 16.1. Ejecución de pruebas

Comando:

```bash
npm.cmd test
```

Resultado general del proyecto:

- Total: 134 pruebas.
- Aprobadas: 112.
- Fallidas: 22.

Las 14 pruebas correspondientes al checkout fueron aprobadas.

### 16.2. Compilación

Comando:

```bash
npm.cmd run build
```

Resultado:

- Compilación exitosa.
- 133 módulos procesados.
- Tiempo de compilación: 722 ms.
- Sin errores de compilación.

### 16.3. Análisis de código

Comando:

```bash
npm.cmd run lint
```

Resultado general:

- 587 errores.
- 2 advertencias.

Se identificaron problemas de configuración relacionados con las funciones globales de Jasmine, además de errores en otros componentes y contextos compartidos.

En los archivos de pruebas del checkout, los errores informados corresponden a funciones globales de Jasmine no reconocidas por ESLint.

No se modificó la configuración global de ESLint ni los componentes fuera del alcance del módulo.

## 17. Observaciones y pendientes

- Revisar las 22 pruebas fallidas de otros módulos.
- Revisar la configuración global de ESLint para Jasmine.
- Corregir los problemas de análisis de código en componentes compartidos.
- Coordinar la integración final mediante Pull Request.
- Mantener las validaciones y permisos establecidos en el backend.
- No se implementó una pasarela de pago real.

## 18. Conclusión

Se implementó la integración del módulo de pedidos entre React y Spring Boot, permitiendo gestionar la finalización de compras, consultar el historial del cliente y visualizar los pedidos desde los perfiles administrativos y de ventas.

Se mantuvo la arquitectura del proyecto y se reutilizaron los servicios de autenticación, seguridad y gestión del carrito.

Las 14 pruebas automatizadas del checkout y las 39 pruebas complementarias del backend fueron aprobadas.

La compilación del frontend se realizó correctamente, quedando pendientes las observaciones generales del proyecto para su revisión por el equipo.