## Hito 1

1. **Menú Principal (`index.html`)**
* **Cabecera y resumen mensual:** Fecha de la jornada actual, ingresos acumulados del mes, comparativa porcentual respecto al mes anterior y progreso hacia el objetivo mensual.
* **Panel:** Número de tickets emitidos, ticket medio, total de cobros en efectivo y total de cobros con tarjeta.
* **Pedidos de hoy:** Tarjetas dinámicas filtradas por la fecha actual con nombre del proveedor, hora estimada y estado (*Entregado* en verde / *Pendiente* en amarillo), además de enlace directo a la vista completa de pedidos.
* **Ventana emergente con detalles del pedido:** Proveedor, estado, fecha y hora completas, listado de productos incluidos con sus cantidades y botón para cerrar.
* **Accesos rápidos:** Tarjeta de alerta que muestra el recuento dinámico de productos en bajo stock.

2. **Stock (`stock.html`)**
* **Cabecera:** Título de sección y fecha de la jornada.
* **Tarjetas por categoría:** Una sección por cada categoría registrada indicando entre paréntesis el número total de productos que contiene.
* **Listado de productos:** Nombre de cada artículo y su cantidad actual en almacén. Los artículos con stock inferior al mínimo establedico se muestran destacados en color rojo como aviso visual.

3. **Pedidos (`pedidos.html`)**
* **Cabecera:** Título de seccion y fecha de la jornada.
* **Bloque "Pedir dentro de poco":** Lista dinámica de productos cuyo stock actual es menor o igual al stock mínimo, junto con las unidades restantes.
* **Bloques agrupados por fecha:** Una tarjeta por cada fecha de entrega registrada (23/07/2026, 24/07/2026, 25/07/2026) con el listado de todos los productos que llegan ese día y las unidades pedidas de cada uno.

4. **Caja (`caja.html`)**
* **Cabecera:** Título de sección y fecha de la jornada.
* **Formulario de cierre diario:** Fecha de la jornada actual y campos de entrada obligatorios para registrar los cobros en tarjeta, cobros en efectivo y gastos menores.
* **Historial de días anteriores:** Tarjetas dinámicas de jornadas pasadas (22/07, 21/07, 20/07) que muestran el desglose de tarjeta, efectivo, gastos y el total neto calculado automáticamente (tarjeta + efectivo - gastos).

5. **Perfil de usuario (`perfil.html`)**
* **Cabecera:** Título de sección y fecha de la jornada.
* **Formulario de datos personales:** Campos para gestionar el correo electronico, contraseña, nombre del usuario y teléfono de contacto (opcional).

## Hito 2

1. **Perfil de usuario (`perfil.html`)**
* **Formulario de registro validado:** Campos para nombre de usuario, correo electrónico, contraseña (mínimo 8 caracteres, una mayúscula y un número), repetir contraseña, fecha de nacimiento (no futura y mayor de 18 años) y casilla de aceptación de condiciones.
* **Validación y accesibilidad:** Comprobación en tiempo real (`blur` e `input`), atributos `aria-invalid` y `aria-describedby` en cada campo y envío automático del foco al primer campo con error al intentar guardar.
* **Persistencia segura en `localStorage`:** Guardado de usuarios a través de `almacen.js` omitiendo la contraseña en claro y convirtiendo los datos a su tipo correspondiente.
* **Vista «Usuarios registrados»:** Listado dinámico con delegación de eventos para editar (cargando los datos previos en el mismo formulario) y borrar usuarios previa confirmación (`confirm()`).

2. **Contacto (`contacto.html`)**
* **Navegación integrada:** Enlace a la nueva vista añadido en la barra lateral de toda la aplicación.
* **Formulario de contacto con validación cruzada:** Campos para nombre, correo electrónico, teléfono (opcional, pero obligatorio si se marca la casilla *«Prefiero que me llaméis»*), selector de motivo adaptado a la tienda y área de texto para el mensaje con longitud mínima/máxima y contador de caracteres en tiempo real.
* **Vista «Mensajes enviados»:** Guardado de mensajes en `localStorage` y renderizado dinámico en pantalla con botón para borrar cada mensaje previa confirmación.

## Hito 3

1. **Stock (`stock.html`)**
* **Barra de búsqueda, filtro y ordenación en servidor:** Buscador por texto en tiempo real (`q`), desplegable dinámico de categorías (`categoriaId`) y selector de ordenación por unidades en stock (`_sort=stock&_order=asc/desc`), combinados mediante `URLSearchParams` contra `json-server`.
* **Estado de lista vacía:** Aviso en pantalla cuando ninguna combinación de filtros devuelve resultados.

2. **Perfil de usuario (`perfil.html`) y barra lateral**
* **Formulario de inicio de sesión:** Acceso mediante nombre de usuario y correo electrónico validados con `validacion.js` y comprobados contra `/usuarios` en el servidor.
* **Estado de sesión en barra lateral:** Indicador dinámico en la esquina inferior izquierda de todas las vistas que muestra el usuario conectado y el botón *«Cerrar sesión»* sin necesidad de recargar la página.
* **Control de permisos en interfaz y edición sin contraseña:** Ocultación de botones de edición/borrado y bloqueo de registro cuando no hay sesión iniciada; ocultación de los campos de contraseña al editar un usuario existente.

3. **Contacto (`contacto.html`)**
* **Ayuda cargada desde fichero de texto:** Lectura asíncrona de `ayuda.txt` con `fetch` y `response.text()`.

## Hito 4

1. **Shell SPA (`index.html` + `src/vistas/`)**
* **Página única:** `index.html` queda como shell con la barra lateral y `<main id="app">`; el contenido de cada pantalla se carga como fragmento HTML desde `src/vistas/`.
* **Navegación sin recarga:** El enrutador por hash cambia de vista al pulsar el menú o enlaces internos, actualiza la sección activa y mantiene la pantalla al recargar o pegar la URL.

2. **Inicio de sesión (`#/login`)**
* **Nueva pantalla de acceso:** Formulario de login separado de perfil para entrar con nombre y correo.
* **Redirección por sesión:** Si una ruta privada se abre sin sesión, redirige a `#/login?destino=...`; al iniciar sesión vuelve a la ruta solicitada. La ruta de login es solo para invitados.

3. **Pedidos (`#/pedidos` y `#/pedidos/:id`)**
* **Detalle sincronizado con URL:** Se mantiene el popup `#pedido-bimbo-popup`; al pulsar un pedido navega a `#/pedidos/:id` y al entrar/recargar con ese ID se abre automáticamente.
* **Cierre del detalle:** Al cerrar el popup, la URL vuelve a `#/pedidos` sin romper la navegación.

4. **Caja (`#/caja`)**
* **Guardado real del cierre:** El formulario de cierre diario valida los importes y guarda el registro en la API mediante `almacen.js`.
* **Historial actualizado:** Tras guardar, el historial de días anteriores se recarga y se muestra en orden descendente (el cierre más reciente arriba).

5. **Perfil (`#/perfil`) y contacto (`#/contacto`)**
* **Back-office protegido:** Las vistas internas requieren sesión; `#/perfil` queda centrada en la gestión de usuarios.
* **Contacto público con control de sesión:** El formulario de contacto sigue siendo público, pero el bloque de mensajes enviados solo se muestra cuando hay sesión iniciada.
