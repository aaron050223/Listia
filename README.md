# Listia

Documentación:

- Ver el **Changelog**: [Click](cliente/CHANGELOG.md)
- Ver el **Mapa de Plantillas**: [Click](cliente/mapa.md)

Código:

- Ver el **HTML**: [Click](src/html)
- Ver el **JS**: [Click](src/js)
- Ver las **vistas SPA**: [Click](src/vistas)

## Backlog

- [x] Hito 1: datos en JS, render dinámico y menú multipágina.
- [x] Hito 2: formularios con validación, accesibilidad y guardado en `localStorage`.
- [x] Hito 3: API REST con `json-server`, búsqueda/filtros, login simulado y lectura de fichero de texto.
- [x] Hito 4: SPA con enrutador por hash, vistas completas, sesión protegida y trabajo con agente.
- [ ] Hito 5: pulido final y depuración.

## npm

Requisitos: Node.js y npm instalados.

1. Instalar las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

2. Arrancar la API falsa en una terminal:

   ```bash
   npm run api
   ```

   Disponible en `http://localhost:3000` y guarda los datos en `db.json`.

3. Arrancar con Live Server (en mi caso):

   - Con Live Server: abrir `src/html/index.html` y pulsar «Open with Live Server».
   - O con un servidor estático (otra forma):

     ```bash
     python3 -m http.server 5500
     ```

     y abrir `http://localhost:5500/src/html/index.html`.

# Hito 3

**Ventajas**: Los datos dejan de estar encerrados en el código o en el navegador de un único dispositivo. Al guardarse en `db.json` mediante una API REST, puedes delegar filtros y ordenaciones al servidor.

**Inconvenientes**: La aplicación pasa a depender de la red y de que el servidor esté encendido, introduciendo tiempos de espera y posibles fallos HTTP que antes no existían.

**Cambios en la app**: Ha habido que convertir almacen.js y las funciones de pintado y eventos de `ui.js` y `main.js` a `async/await`, envolver las llamadas en bloques `try/catch` y añadir mensajes visuales de *cargando*, *lista vacía* y *error* para que el usuario sepa en todo momento qué ocurre (como se explica en clase, JS está para esto). 

### Por qué `fetch` con `async/await` en lugar de `XMLHttpRequest` o `.then()`

* Frente a `XMLHttpRequest` y `.then().catch()`, `fetch` con `async/await` permite escribir código asíncrono que se lee de arriba abajo de forma lineal y centralizar todos los errores en un único bloque `try/catch`.

* Ejemplo real en `src/js/almacen.js`:

  ```js
  export const crear = async (coleccion, dato) => {
      const respuesta = await fetch(`${URL_API}/${coleccion}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dato)
      })
      if (!respuesta.ok) {
          throw new Error(`Error ${respuesta.status} al crear en ${coleccion}`)
      }
      return respuesta.json()
  }
  ```

### Qué protege y qué no el inicio de sesión simulado

* **Qué protege:** Únicamente la interfaz en el navegador: oculta los botones de *Editar* y *Borrar* en `perfil.html` y bloquea el envío del formulario de registro si no existe `usuarioActivo` en `sessionStorage`.

* **Qué NO protege:** Los datos reales del servidor. `json-server` no valida sesiones ni permisos, por lo que cualquier persona podria lanzar una petición `DELETE http://localhost:3000/usuarios/1` directamente con `curl`.

* **Qué haría falta en una app real:** Verificar usuario y contraseña en el backend.

### Comparación entre una petición JSON y la lectura de un fichero de texto

* **Petición JSON de la app** (crear un mensaje en `contacto.html`):

  * **URL:** `POST http://localhost:3000/mensajes`.

  * **Cuerpo y cabeceras:** Se envía con `Content-Type: application/json` y el objeto serializado con `JSON.stringify(datosMensaje)` en el `body`.

  * **Respuesta:** Llega en formato **JSON** con el registro creado (incluyendo el `id` asignado por el servidor) y se convierte a objeto JavaScript con `respuesta.json()`.

* **Petición del fichero de texto** (`ayuda.txt` en `contacto.html`):

  * **URL y cuerpo:** `GET ../ayuda.txt`, sin cuerpo ni cabecera JSON.

  * **Respuesta:** Llega como texto plano, por lo que en lugar de `respuesta.json()` se lee directamente como cadena de texto usando `respuesta.text()`.

# Hito 4

La aplicación pasa de varias páginas HTML a una SPA servida desde un único `src/html/index.html`. Un enrutador propio (`src/js/enrutador.js`) lee la ruta del hash (`#/stock`, `#/pedidos/3`, etc.), carga el fragmento HTML de la vista desde `src/vistas/`, lo monta en `#app` y ejecuta su función de inicialización. La URL acompaña a la vista, así que al recargar o pegar una dirección se mantiene la misma pantalla.

Las vistas que necesitan sesión se protegen en el enrutador: si no hay `usuarioActivo` en `sessionStorage`, redirige a `#/login?destino=...` y al entrar vuelve a la ruta pedida. El cierre de sesión limpia la sesión y lleva siempre a `#/login`. El detalle de pedido se mantiene como popup (`#pedido-bimbo-popup`), pero queda sincronizado con la ruta `#/pedidos/:id`; al cerrarlo la URL vuelve a `#/pedidos`. El cierre de caja se guarda de verdad en la API (`POST /historialCaja`) y el historial se muestra en orden descendente.

## Mapa de rutas

| Ruta | Vista | Acceso |
|---|---|---|
| `#/` | Menú principal | Requiere sesión |
| `#/login` | Inicio de sesión | Solo invitados (si ya hay sesión redirige) |
| `#/stock` | Stock con búsqueda, filtro y ordenación | Requiere sesión |
| `#/pedidos` | Pedidos e historial por fecha | Requiere sesión |
| `#/pedidos/:id` | Detalle de pedido (popup sobre pedidos) | Requiere sesión |
| `#/caja` | Caja y registro de cierre diario | Requiere sesión |
| `#/perfil` | Registro/edición y listado de usuarios | Requiere sesión |
| `#/contacto` | Formulario de contacto (mensajes solo con sesión) | Pública |
| `*` | Página no encontrada | Pública |

## ESLint

El proyecto incluye ESLint para revisar el código de `src/`.

```bash
npm run lint
```
