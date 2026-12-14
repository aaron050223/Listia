# DECISIONES

## 2026-12-13 · Hito 4 / Trozo 1-2 (SPA y sesión) · Enrutado por hash y back-office protegido

**Decisión de la persona:** usar enrutado por hash en servidor estático; proteger todo el back-office (`#/`, `#/stock`, `#/pedidos`, `#/pedidos/:id`, `#/caja`, `#/perfil`) y dejar públicas solo `#/login` y `#/contacto`; separar `#/login` de `#/perfil` y hacer que el cierre de sesión lleve siempre a `#/login`.

### Qué te propuse y qué me pediste

Te propuse convertir la app en una SPA con un enrutador propio basado en hash (`#/stock`, `#/caja`, etc.) porque la web se sirve de forma estática y así, al recargar o pegar una URL, el navegador sigue pidiendo `index.html` y la vista se mantiene sin configurar el servidor. También te propuse separar la sesión en dos niveles: `#/login` como ruta pública para entrar y el resto del back-office como rutas protegidas, de forma que el enrutador compruebe la sesión antes de montar una vista privada.

Me pediste mantener la protección del back-office (menú, stock, pedidos, caja y perfil) y dejar públicas solo `#/login` y `#/contacto`. También me pediste separar login y perfil, y que al cerrar sesión se navegue siempre a `#/login`.

**Ayuda de la IA:** comparó hash frente a History API para un servidor estático, localizó dónde se comprobaba la sesión en `ui.js` y propuso el diseño de la clase `Enrutador` y la carga de fragmentos desde `src/vistas/`.

## 2026-12-13 · Hito 4 / Trozo 3 (detalle y caja) · Mantener el popup sincronizado con `#/pedidos/:id`

**Decisión de la persona:** conservar el popup `#pedido-bimbo-popup` y sincronizarlo con la ruta `#/pedidos/:id` en lugar de sustituirlo por una vista de detalle separada.

### Qué decidí cambiar yo y por qué

Durante la implementación del detalle de pedidos, la opción más directa era eliminar el popup y convertir el detalle en una vista nueva separada. Decidí no eliminarlo: mantuve el popup `#pedido-bimbo-popup` en la vista de pedidos y lo sincronizé con la ruta `#/pedidos/:id`.

Lo hice así para no perder funcionalidad obligatoria de hitos anteriores. El popup ya mostraba proveedor, estado, fecha/hora y productos del pedido, y además seguía siendo útil desde la vista de inicio. Con la sincronización, el detalle cumple el requisito del Hito 4 (URL propia y recarga en la misma vista) sin romper el comportamiento que ya existía: si se entra o se recarga en `#/pedidos/3`, se carga la vista de pedidos y se abre el popup de ese pedido; al cerrarlo, la URL vuelve a `#/pedidos` con `replace` para no dejar una navegación rara en el historial.

También mantuve el formulario de contacto como vista pública, pero oculté el bloque de mensajes enviados cuando no hay sesión, porque esos mensajes contienen datos personales y acciones de borrado.

**Ayuda de la IA:** detectó el conflicto entre el requisito de ruta de detalle y el popup ya existente, propuso sincronizar URL/popup con `replace` al cerrar y verificó la conexión del guardado de caja con la API.

## Características de orientación a objetos en la clase `Enrutador`

La clase `Enrutador` (`src/js/enrutador.js`) aplica varias características de orientación a objetos de JavaScript:

- **Clase y encapsulación**: la lógica del enrutado está agrupada en una clase. Sus datos internos (`#rutas`, `#plantillas`, `#rutaActual`, `#contenedor`, etc.) son campos privados (`#`), así que solo la propia clase puede modificarlos.
- **Constructor e instancia**: `constructor({ contenedor, estaAutenticado })` recibe las dependencias necesarias y crea el estado inicial de cada objeto enrutador. Cada instancia guarda su propia configuración y su propio estado.
- **Métodos públicos y privados**: la API pública es pequeña (`registrar`, `iniciar`, `navegar`) y los detalles quedan en métodos privados (`#resolver`, `#decidirAcceso`, `#cargarPlantilla`, `#montar`, etc.). Esto separa lo que se puede usar desde fuera de cómo se implementa por dentro.
- **Getters**: `get rutaActual()` y `get rutaActualEsProtegida()` exponen información de solo lectura sobre el estado actual sin permitir cambiarla directamente desde fuera.
- **Métodos y propiedades estáticas**: `static RUTA_POR_DEFECTO` y `static RUTA_LOGIN` definen valores comunes de la clase, compartidos por toda la lógica del enrutador.
- **Herencia**: `class Enrutador extends EventTarget` hereda de `EventTarget`. Gracias a eso el enrutador reutiliza `addEventListener` y `dispatchEvent` para emitir el evento `rutacambiada` cuando cambia la vista.
- **Polimorfismo por interfaz común**: el enrutador no conoce los detalles de cada pantalla; solo espera que una vista pueda tener `montar()` y `desmontar()`. Cada ruta registra su propia implementación y el enrutador las trata de la misma forma.
- **Composición/inyección de dependencias**: en lugar de leer la sesión o tocar el DOM por su cuenta en todas partes, el enrutador recibe `contenedor` y `estaAutenticado`. Esto hace que la clase tenga una responsabilidad clara y sea más fácil de probar.
