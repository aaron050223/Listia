# Órbita 3: maquetación de Listia

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | [Clic](https://aaron050223.github.io/Listia/src/html/index.html) |
| Página de componentes | [componentes.html](./src/html/componentes.html) |
| Archivo de Figma (versión "Entrega Órbita 2") | [Prototipo](https://www.figma.com/proto/esyQogkhfjix5dZU9Xqcto/Mockup?node-id=107-2523&sublayer-id=I110-412%3B110-389&viewport=26%2C-679%2C0.34&t=1ANR0KatER46aZzd-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=15%3A50&show-proto-sidebar=1&page-id=0%3A1) y [Mockup](https://www.figma.com/design/esyQogkhfjix5dZU9Xqcto/Mockup?node-id=110-412&sublayer-id=I110-412%3B110-389&t=3oCHKpxS03DFQn9L-1) |

## Decisiones

**Sass.** Qué usas además de los parciales, o por qué no lo has necesitado.

Uso Sass con parciales y módulos (@use) organizados por capas tipo ITCSS: settings/, elements/, components/, tools/. Además, uso:
 - Variables para tokens (colores primitivos/semánticos, tipografías y distancias/radios).
 - Anidamiento para estados (&:hover, &.activo) y estructura de componentes.
 - Un mixin (@mixin flex-cabecera-pagina) en src/scss/tools/_mixins.scss para reutilizar la cabecera.

**Del sistema al código.** Qué token te faltaba o te sobraba, y qué cambiaste también en Figma.

 - **Faltaban tokens de espaciado/radio**: solo tenía tokens de color y tipografía. Añadí src/scss/settings/_distancias.scss ($espacio-3xs…$espacio-xl, $radio-s/m/l) y refactoricé padding/margin/gap/border-radius para usar esa escala.
 - **Faltaba un token de título grande fluido**: añadí $titulo-grande: clamp(1.75rem, 1.2rem + 1.5vw, 2.5rem) en src/scss/settings/_tipografia.scss y lo usé en títulos grandes (.cabecera-titulo, .divisor-seccion).
 - **Ajuste de tokens de color para modo oscuro**: pasé los semánticos a CSS custom properties con light-dark() y color-scheme, definiendo valor claro y oscuro en el mismo token.
 - **Token/ajuste semántico de texto**: detecté textos que dependían del color por defecto y los pasé a color: $color-letter / tokens semánticos para que funcionaran en oscuro.
 - **En Figma**: La mayor diferencia es que hay páginas y algunas funcionalidades que no estaban en el mockup. Esto se debe a que en la asignatura de DWEC hemos tenido que implementar ciertas funcionalidades para evaludar criterios y no eran nada compatibles con mi proyecto (La única implementación que si puede llegar a ser útil es el popup en el index, donde si clicas en el pedido te muestra la información de ese producto). Más allá de esto, hay diferencias esteticas:
    - **En "acciones rapidas" dentro del index**: Mi idea era que aparecian en pequeñas secciones (como los datos que aparecen en la parte superior), pero mientras editaba del scss encontre ese formato y me parecio que esteticamente es mejor ya que hay mas espacio y puedo incluir botones de forma más cómoda.
    - **Tamaño de las tarjetas**: He reducido un poco el tamaño de las tarjetas de los productos. Este cambio lo he hecho porque me parecia que teniendo las tarjetas con un tamaño tan grande tenias que hacer demasiado scroll vertical. Con las tarjetas en un tamaño más reducido no es necesario scrollear tanto.

**Componentes.** Cuáles tienes, con sus variantes y estados.

- **Navegación lateral / menú**: Muestra el logo y las opciones para moverse por la aplicación (menú principal, stock, pedidos, caja, perfil y contacto). También incluye el botón para cambiar entre modo claro y oscuro. En móvil se convierte en una barra superior con un botón de hamburguesa para abrir y cerrar el menú.

- **Cabecera de página**: Muestra el título de la pantalla y la fecha o jornada actual.

- **Contenedor principal**: Es la zona donde se coloca el contenido de cada página.

- **Tarjeta**: Bloque visual que agrupa información relacionada (por ejemplo, un apartado con título y contenido).

- **Lista de productos**: Muestra los productos con su nombre y la cantidad disponible.

- **Bloque de datos resumidos**: Muestra tarjetas pequeñas con información rápida, como tickets emitidos, ticket medio o cobros.

- **Pedidos de hoy**: Muestra los pedidos del día con su información principal y un acceso para ver todos los pedidos.

- **Accesos rápidos**: Muestra tarjetas con avisos o acciones importantes y un botón/enlace para ir a la sección correspondiente.

- **Ventana de detalle de pedido**: Muestra la información completa de un pedido (proveedor, estado, fecha, hora y productos) en una ventana emergente.

- **Bloque de caja del día**: Muestra la fecha y un formulario para introducir los datos de caja (tarjeta, efectivo y gastos).

- **Histórico de caja**: Muestra los registros de caja de días anteriores con sus importes y el total.

- **Separador de sección**: Muestra un título para dividir bloques de contenido dentro de una página.

- **Tarjeta de formulario o listado**: Contenedor con formato de tarjeta para mostrar formularios o listados.

- **Formulario**: Muestra los campos que el usuario tiene que rellenar (nombre, correo, contraseña, fecha, teléfono, motivo, mensaje, etc.), el contador de caracteres cuando corresponde y el botón de envío.

- **Lista de registros**: Muestra los usuarios o mensajes guardados. También permite editar o borrar registros cuando corresponde.

**Diseño adaptable.** Dónde están tus breakpoints y por qué, y qué componente usa la container query.

Breakpoints:
- **`1024px`**: la barra lateral se hace más compacta y el layout del `body` pasa de `20rem 1fr` a `16rem 1fr` para dejar más espacio al contenido.
- **`768px`**: la barra lateral pasa a la parte superior. En móvil se muestra una barra superior con el logo a la izquierda y el botón hamburguesa a la derecha; el menú se despliega en columna al pulsarlo. El contenido principal pasa a ocupar el 100% del ancho. Además se ajustan paddings y la tarjeta de accesos rápidos pasa a una sola columna.
- **`480px`**: se simplifican elementos con contenido para evitar desbordes (por ejemplo `.lista-datos` y `.lista-pedidos` pasan a 1 columna).

**Modo oscuro.** Qué colores ajustaste al comprobar las pantallas en oscuro.

Implementé el modo oscuro con tokens semánticos en `_semanticos.scss` usando `light-dark()`:
- `:root` define `color-scheme: light` y los tokens con valor claro/oscuro.
- `[data-theme="dark"]` activa `color-scheme: dark`.

Colores/tokens ajustados para oscuro (pares claro/oscuro):
- Fondos y superficies: `--background`, `--color-surface`, `--color-surface-hover`.
- Texto: `--color-letter`, `--color-on-surface`, `--color-on-surface-variant`.
- Colores principales: `--color-primary/secondary/terciary` y sus `--color-on-...`.
- Colores de estado y apoyo: `--color-error/on-error`, `--color-success/on-success`, `--color-warning/on-warning/on-warning-borde`, `--color-cantidad*`.

Ajustes al comprobar pantallas:
- Detecté textos que no tenían color semántico y no se veían bien en fondo oscuro. Añadí/ajusté color semántico (`$color-letter`) en componentes como `body`, `.cabecera-pagina`, `.datos-mes`, `.pedidos-hoy`, `#accesos-rapidos`, `#introduccion-manual`, `.fecha-titulo` y `.divisor-seccion`.

## Uso de IA y pendientes

Cómo has usado la IA (el detalle, en el `CHANGELOG.md`) y qué ha quedado sin terminar.

- He usado la IA para refactorizar en el último momento los radios y distancias de los elementos. Al principio estaba usando las variables (como en los colores) pero estaba tardando más de lo que me hubiera gustado, así que opte por escribir yo manualmente los numeros en el scss y cuando lo tenía a mi gusto lo refactoricé usando IA para usar variables y no números fijos.