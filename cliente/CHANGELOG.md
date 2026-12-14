## Hito 1

| Prioridad | Funcionalidad | Descripción |
| --- | --- | --- |
| **Alta** | **Estructura base y navegación** | Maquetación del HTML desde `main.js` para 4 páginas. |
| **Alta** | **Modelo de datos (`datos.js`)** | Definición y exportación de los arrays de `categorias`, `productos`, `pedidos`, `accesosRapidos` e `historialCaja`. |
| **Alta** | **Listado de stock por categorías** | Renderizado dinámico en `stock.html` agrupado por categoría con el numero de unidades disponibles. |
| **Alta** | **Aviso visual de bajo stock** | Resaltado automático en rojo para los productos con menos del stock minimo establecido. |
| **Alta** | **Pedidos previstos para hoy** | Carga dinámica en `index.html` de los pedidos de la fecha actual con proveedor, hora y estado. |
| **Media** | **Modal con detalle de pedido** | Ventana emergente al pulsar una tarjeta de pedido con sus datos completos, listado de productos y botón de cierre. |
| **Media** | **Alerta rápida en Menú Principal** | Tarjeta dinámica en `index.html` que muestra el total de productos por debajo del stock mínimo. |
| **Media** | **Sección «Pedir dentro de poco»** | Listado en `pedidos.html` con los productos cuyo `stock <= stockMinimo` (similar a los que se pintan en rojo en `stock.html`). |
| **Media** | **Pedidos agrupados por fecha** | Creación dinámica en `pedidos.html` de una tarjeta por cada fecha distinta con los productos solicitados. |
| **Media** | **Histórico de cierres de caja** | Renderizado dinámico en `caja.html` de días anteriores con tarjeta, efectivo, gastos y balance neto calculado. |
| **Baja** | **Formulario de cierre diario** | Input en `caja.html` para registrar los movimientos de la jornada actual. |
| **Baja** | **Formulario de perfil de usuario** | Input en `perfil.html` para editar correo, contraseña, nombre y teléfono del responsable.

---

## Hito 2

| Estado | Prioridad | Funcionalidad | Descripción |
| --- | --- | --- | --- |
| **Realizado** | **Alta** | **Capa de datos (`almacen.js`)** | Módulo genérico para gestionar `localStorage` con `obtenerTodos`, `obtenerPorId`, `crear`, `actualizar` y `borrar`. |
| **Realizado** | **Alta** | **Módulo de validación (`validacion.js`)** | Funciones reutilizables que devuelven el mensaje de error o `null`, junto con listeners en `blur` e `input`. |
| **Realizado** | **Alta** | **Formulario de registro (`perfil.html`)** | Validación de nombre, correo (regex), contraseña (`minlength="8"`, mayúscula y número), repetición de contraseña, fecha de nacimiento (+18 años y no futura) y aceptación de condiciones. |
| **Realizado** | **Alta** | **CRUD de usuarios sin contraseña en claro** | Persistencia en `localStorage` omitiendo la contraseña, listado en «Usuarios registrados», edición en el mismo formulario y borrado con `confirm()`. |
| **Realizado** | **Alta** | **Formulario de contacto (`contacto.html`)** | Nueva vista integrada en el menú con validación de nombre, correo, teléfono, motivo y mensaje. |
| **Realizado** | **Alta** | **Validación cruzada y contador de caracteres** | Teléfono obligatorio al marcar *«Prefiero que me llaméis»* y control de longitud mínima/máxima del mensaje con contador en tiempo real. |
| **Realizado** | **Alta** | **Vista «Mensajes enviados»** | Guardado de mensajes en `localStorage` y listado dinámico en pantalla con botón de borrado confirmado. |
| **Realizado** | **Alta** | **Accesibilidad y gestión del foco** | Formularios con `novalidate`, atributos `aria-invalid` y `aria-describedby`, foco automático en el primer error y delegación de eventos. |

Considero que cada una de las piezas requieren una prioridad **Alta** ya que se solicitan explicitamente para poder completar la práctica.

## Hito 3

| Estado | Prioridad | Funcionalidad | Descripción |
| --- | --- | --- | --- |
| **Realizado** | **Alta** | **Servidor REST (`json-server` + `db.json`)** | Sustitución de `datos.js` y `localStorage` por una API REST falsa en `http://localhost:3000` con todas las colecciones del proyecto. |
| **Realizado** | **Alta** | **Capa de datos asíncrona (`almacen.js`)** | Reescritura de `obtenerTodos`, `obtenerPorId`, `crear`, `actualizar` y `borrar` con `fetch`, `async/await`, cabeceras JSON y control de errores HTTP (`response.ok`). |
| **Realizado** | **Alta** | **Estados de red y control de errores** | Indicadores visibles de carga, lista vacía y error de conexión en listado, creación, edición y borrado sin perder los datos del formulario si falla el guardado. |
| **Realizado** | **Alta** | **Carga de fichero de texto (`ayuda.txt`)** | Lectura mediante `fetch` y `response.text()` para mostrar información de ayuda en `contacto.html`. |
| **Realizado** | **Alta** | **Búsqueda, filtro y ordenación en servidor (`stock.html`)** | Combinación de búsqueda por texto (`q`), filtro por `categoriaId` y ordenación por stock (`_sort` y `_order`) construida con `URLSearchParams`. |
| **Realizado** | **Alta** | **Inicio de sesión simulado (`perfil.html`)** | Formulario de acceso con nombre y correo validado con `validacion.js` (`novalidate`, `blur`/`input`, `aria-invalid`) y verificado contra `json-server`. |
| **Realizado** | **Alta** | **Gestión de sesión en `sessionStorage` y cabecera dinámica** | Persistencia del usuario activo en `sessionStorage`, actualización en tiempo real de la barra lateral con botón de cierre de sesión y restricción de edición/borrado de usuarios. |

Igual que en el hito 2, considero que cada una de las piezas tiene una prioridad alta ya que se exigen en la practica

## Hito 4

| Estado | Prioridad | Funcionalidad | Descripción |
| --- | --- | --- | --- |
| **Realizado** | **Alta** | **Enrutador propio por hash (`enrutador.js`)** | Clase `Enrutador` que interpreta rutas `#/...`, resuelve parámetros (`/pedidos/:id`), gestiona `hashchange` y mantiene la vista al recargar o pegar la URL. |
| **Realizado** | **Alta** | **Carga dinámica de vistas en `#app`** | Un único `index.html` con shell (`aside` + `<main id="app">`) que carga fragmentos HTML desde `src/vistas/` y ejecuta el montaje de cada pantalla. |
| **Realizado** | **Alta** | **Protección de rutas con sesión y `#/login`** | Las vistas privadas redirigen a `#/login?destino=...` si no hay `usuarioActivo` en `sessionStorage`; el login redirige al destino y el cierre de sesión vuelve siempre a `#/login`. |
| **Realizado** | **Alta** | **Detalle de pedido sincronizado con `#/pedidos/:id`** | El popup `#pedido-bimbo-popup` se conserva y se abre automáticamente al entrar/recargar en `#/pedidos/:id`; al cerrarlo la URL vuelve a `#/pedidos`. |
| **Realizado** | **Alta** | **Guardado real del cierre de caja en API** | El formulario de caja valida importes, crea el registro con `POST /historialCaja` mediante `almacen.js` y recarga el historial en orden descendente. |
| **Realizado** | **Alta** | **Configuración de ESLint** | Configuración de ESLint para `src/` y script `npm run lint` en `package.json` para revisar el código del proyecto. |
