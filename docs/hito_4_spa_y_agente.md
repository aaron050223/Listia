Tu app ya tiene datos (Hito 1), formularios con validación y guardado (Hito 2) y una API falsa con búsqueda y sesión (Hito 3). En el Hito 1 dejamos el menú como páginas normales y dijimos que más adelante lo convertiríamos en SPA: ese momento es ahora. En este hito tu proyecto se vuelve una sola página y queda funcionalmente completo, con todas sus vistas implementadas. El pulido fino y la depuración vienen en el Hito 5; además, a partir de aquí trabajas con un agente.

## Parte 1 · De varias páginas a una sola (SPA)

Un único `index.html` que cambia de vista sin recargar, con el estado en memoria y la URL acompañando: si recargas o pegas la dirección, sigues en la misma vista. Un enrutador propio decide qué vista mostrar según la ruta, y las vistas que requieren sesión (del Hito 3) redirigen al login si no la hay. Tú decides cómo lo montas; lo importante es que la navegación sea fluida y coherente con todo lo que ya tienes.

## Parte 2 · Todas las vistas implementadas

Al cerrar el hito, tu app está completa: cada sección de tu mapa de pantallas existe y funciona dentro de la SPA —listado, detalle, los formularios del Hito 2, la búsqueda y la sesión del Hito 3 y las vistas propias de tu aplicación—. No debe quedar ninguna pantalla a medias, ningún enlace que no lleve a ningún sitio ni ningún botón que no haga nada. Es la versión funcionalmente terminada: todo lo que tu app promete, lo hace.

## Parte 3 · Trabaja con el agente

A partir de aquí programas con un agente (opencode), como vemos en clase. Tú diriges —decides qué quieres, se lo pides, lees lo que propone, lo revisas y lo integras— y dejas traza en Langfuse. El agente hace el trabajo pesado; el criterio es tuyo. **Regla de oro:** tienes que entender y saber defender todo lo que entra en tu repositorio.

## README

Marca en el backlog las piezas terminadas y añade una sección «Hito 4» con qué hace ahora que es una SPA y el mapa de rutas (ruta → vista, y cuáles piden sesión). Añade un `DECISIONES.md` donde recojas al menos un paso que hayas dado con el agente: qué le pediste, qué cambiaste tú y por qué, y qué características de la orientación a objetos de JavaScript has reconocido al escribir tu clase.

## Entrega

Escribe en la entrega el enlace al repositorio de tu proyecto. El commit que entregas debe llevar la etiqueta `h4` y el repositorio debe tener commits de varios días, no uno solo al final. El código debe pasar ESLint sin errores y la app debe seguir funcionando con todo lo de los hitos anteriores (datos, formularios, API y sesión), ahora dentro de la SPA.