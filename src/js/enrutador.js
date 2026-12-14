/**
 * Enrutador de la SPA basado en el hash de la URL.
 *
 * Se encarga de leer la ruta, decidir si la vista está permitida,
 * cargar su plantilla HTML y montarla en el contenedor. No conoce
 * la sesión concreta: recibe una función estaAutenticado.
 */
export class Enrutador extends EventTarget {
    static RUTA_POR_DEFECTO = '/'
    static RUTA_LOGIN = '/login'

    #contenedor
    #estaAutenticado
    #rutas = []
    #plantillas = new Map()
    #rutaActual = null
    #limpiarVistaActual = null
    #tokenRender = 0
    #iniciado = false

    #alCambiarHash = () => {
        this.#cargar()
    }

    constructor({ contenedor, estaAutenticado }) {
        super()

        if (!contenedor || typeof contenedor.replaceChildren !== 'function') {
            throw new TypeError('El enrutador necesita un elemento contenedor válido.')
        }

        if (typeof estaAutenticado !== 'function') {
            throw new TypeError('El enrutador necesita una función estaAutenticado.')
        }

        this.#contenedor = contenedor
        this.#estaAutenticado = estaAutenticado
    }

    get rutaActual() {
        return this.#rutaActual
    }

    get rutaActualEsProtegida() {
        if (this.#rutaActual === null) return false
        return Boolean(this.#resolver(this.#rutaActual)?.vista.protegida)
    }

    /**
     * Registra una vista para un patrón de ruta.
     * Ejemplos: '/stock', '/pedidos/:id', '*'.
     */
    registrar(patron, vista) {
        if (typeof patron !== 'string' || patron.length === 0) {
            throw new TypeError('El patrón de la ruta debe ser una cadena no vacía.')
        }

        if (!vista || typeof vista.plantilla !== 'string') {
            throw new TypeError('La vista necesita una plantilla.')
        }

        const patronNormalizado = patron === '*' ? '*' : this.#normalizarRuta(patron)

        this.#rutas.push({
            patron: patronNormalizado,
            segmentos: patronNormalizado === '*' ? [] : this.#segmentosDe(patronNormalizado),
            vista
        })

        return this
    }

    iniciar() {
        if (this.#iniciado) return

        this.#iniciado = true
        window.addEventListener('hashchange', this.#alCambiarHash)

        const hash = window.location.hash.replace(/^#/, '').split('?')[0]
        if (hash === '') {
            window.history.replaceState(null, '', `#${Enrutador.RUTA_POR_DEFECTO}`)
        }

        this.#cargar()
    }

    navegar(ruta, { reemplazar = false } = {}) {
        this.#irA(ruta, reemplazar)
    }

    #irA(ruta, reemplazar = false) {
        const destino = `#${this.#normalizarDestino(ruta)}`

        if (window.location.hash === destino) return

        if (reemplazar) {
            window.location.replace(destino)
        } else {
            window.location.hash = destino
        }
    }

    #leerUbicacion() {
        const hash = window.location.hash.replace(/^#/, '')
        const [parteRuta = '', parteConsulta = ''] = hash.split('?')

        return {
            ruta: this.#normalizarRuta(parteRuta),
            consulta: new URLSearchParams(parteConsulta)
        }
    }

    #normalizarRuta(ruta) {
        const segmentos = String(ruta).split('/').filter(Boolean)
        return segmentos.length > 0 ? `/${segmentos.join('/')}` : Enrutador.RUTA_POR_DEFECTO
    }

    #normalizarDestino(ruta) {
        const texto = String(ruta).replace(/^#/, '').trim()
        const [parteRuta, parteConsulta] = texto.split('?')
        const rutaLimpia = this.#normalizarRuta(parteRuta)

        return parteConsulta === undefined ? rutaLimpia : `${rutaLimpia}?${parteConsulta}`
    }

    #segmentosDe(ruta) {
        if (ruta === Enrutador.RUTA_POR_DEFECTO) return []
        return ruta.split('/').filter(Boolean)
    }

    #decodificar(valor) {
        try {
            return decodeURIComponent(valor)
        } catch {
            return valor
        }
    }

    #coincidir(definicion, segmentos) {
        if (definicion.patron === '*' || definicion.segmentos.length !== segmentos.length) {
            return null
        }

        const params = {}

        for (let i = 0; i < definicion.segmentos.length; i++) {
            const esperado = definicion.segmentos[i]
            const actual = segmentos[i]

            if (esperado.startsWith(':')) {
                params[esperado.slice(1)] = this.#decodificar(actual)
            } else if (esperado !== actual) {
                return null
            }
        }

        return params
    }

    #resolver(ruta) {
        const segmentos = this.#segmentosDe(ruta)

        for (const definicion of this.#rutas) {
            const params = this.#coincidir(definicion, segmentos)

            if (params !== null) {
                return { vista: definicion.vista, params }
            }
        }

        const comodin = this.#rutas.find((definicion) => definicion.patron === '*')
        return comodin ? { vista: comodin.vista, params: {} } : null
    }

    #esRutaConocida(ruta) {
        const segmentos = this.#segmentosDe(ruta)

        return this.#rutas.some((definicion) => {
            return definicion.patron !== '*' && this.#coincidir(definicion, segmentos) !== null
        })
    }

    #destinoSeguro(valor) {
        if (typeof valor !== 'string' || !valor.startsWith('/')) {
            return Enrutador.RUTA_POR_DEFECTO
        }

        const ruta = this.#normalizarRuta(valor.split('?')[0])

        if (ruta === Enrutador.RUTA_LOGIN) return Enrutador.RUTA_POR_DEFECTO

        return this.#esRutaConocida(ruta) ? valor : Enrutador.RUTA_POR_DEFECTO
    }

    #decidirAcceso(vista, ruta, consulta) {
        const autenticado = Boolean(this.#estaAutenticado())

        if (vista.protegida && !autenticado) {
            const destino = encodeURIComponent(ruta)
            this.#irA(`${Enrutador.RUTA_LOGIN}?destino=${destino}`, true)
            return false
        }

        if (vista.soloInvitados && autenticado) {
            this.#irA(this.#destinoSeguro(consulta.get('destino')), true)
            return false
        }

        return true
    }

    async #pedirPlantilla(nombre) {
        const url = new URL(`../vistas/${nombre}.html`, import.meta.url)
        const respuesta = await fetch(url)

        if (!respuesta.ok) {
            throw new Error(`Error ${respuesta.status} al cargar la vista ${nombre}`)
        }

        return respuesta.text()
    }

    async #cargarPlantilla(nombre) {
        if (!this.#plantillas.has(nombre)) {
            this.#plantillas.set(nombre, this.#pedirPlantilla(nombre))
        }

        try {
            return await this.#plantillas.get(nombre)
        } catch (error) {
            this.#plantillas.delete(nombre)
            throw error
        }
    }

    #mostrarEstado(texto) {
        const parrafo = document.createElement('p')
        parrafo.className = 'estado-servidor'
        parrafo.textContent = texto

        this.#contenedor.replaceChildren(parrafo)
    }

    #mostrarError(mensaje) {
        const parrafo = document.createElement('p')
        parrafo.className = 'estado-servidor'
        parrafo.textContent = mensaje
        parrafo.style.color = 'red'

        const boton = document.createElement('button')
        boton.type = 'button'
        boton.className = 'boton-principal'
        boton.textContent = 'Reintentar'
        boton.addEventListener('click', () => {
            this.#cargar()
        })

        this.#contenedor.replaceChildren(parrafo, boton)
    }

    #desmontar() {
        if (typeof this.#limpiarVistaActual === 'function') {
            try {
                this.#limpiarVistaActual()
            } catch (error) {
                console.error('Error al desmontar la vista anterior', error)
            }
        }

        this.#limpiarVistaActual = null
    }

    async #cargar() {
        const token = ++this.#tokenRender
        const { ruta, consulta } = this.#leerUbicacion()
        const coincidencia = this.#resolver(ruta)

        if (!coincidencia) {
            this.#mostrarError('No hay ninguna vista registrada para esta ruta.')
            return
        }

        const { vista, params } = coincidencia

        if (!this.#decidirAcceso(vista, ruta, consulta)) return

        this.#desmontar()
        this.#rutaActual = ruta
        this.#mostrarEstado('Cargando vista...')

        try {
            const html = await this.#cargarPlantilla(vista.plantilla)

            if (token !== this.#tokenRender) return

            this.#contenedor.innerHTML = html

            this.#limpiarVistaActual = typeof vista.desmontar === 'function'
                ? () => vista.desmontar()
                : null

            if (typeof vista.montar === 'function') {
                await vista.montar(this.#contenedor, {
                    ruta,
                    params,
                    consulta,
                    navegar: this.navegar.bind(this)
                })
            }

            if (token !== this.#tokenRender) return

            document.title = vista.titulo ? `${vista.titulo} - Gestión` : 'Gestión'
            window.scrollTo({ top: 0, left: 0 })

            this.dispatchEvent(new CustomEvent('rutacambiada', {
                detail: { ruta, vista, params, consulta }
            }))
        } catch (error) {
            console.error(error)

            if (token === this.#tokenRender) {
                this.#desmontar()
                this.#mostrarError('No se pudo cargar la vista. Inténtalo de nuevo.')
            }
        }
    }
}
