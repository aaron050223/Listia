import { obtenerTodos, obtenerPorId, crear, actualizar, borrar } from './almacen.js'
import {
    validarNombre,
    validarCorreo,
    validarFecha,
    validarTerminos,
    validarTelefono,
    validarMotivo,
    validarMensaje,
    listenerConfirmarContrasena,
    listenerContrasena,
    listenerCorreo,
    listenerFecha,
    listenerLoginCorreo,
    listenerLoginNombre,
    listenerMensaje,
    listenerMotivo,
    listenerNombre,
    listenerTelefono,
    listenerTerminos
} from './validacion.js'

const RUTA_LOGO = new URL('../../assets/logo.svg', import.meta.url).href

const mostrarEstadoMensaje = (contenedor, texto, esError = false) => {
    let parrafo = contenedor.querySelector('.estado-servidor')
    if (!parrafo) {
        parrafo = document.createElement('p')
        parrafo.classList.add('estado-servidor')
        contenedor.prepend(parrafo)
    }
    parrafo.textContent = texto
    parrafo.style.color = esError ? 'red' : 'inherit'
}

const limpiarEstadoMensaje = (contenedor) => {
    const parrafo = contenedor.querySelector('.estado-servidor')
    if (parrafo) parrafo.remove()
}

const normalizarRutaMenu = (ruta) => {
    const valor = String(ruta ?? '').replace(/^#/, '')
    if (valor === '' || valor === '/') return '/'
    return `/${valor.replace(/^\/+/, '')}`
}

export const mostrarMenuLateral = (seccionesMenu, alCerrarSesion) => {
    const contenedor = document.querySelector('.header-principal')
    if (!contenedor) return

    contenedor.replaceChildren()

    const logo = document.createElement('img')
    logo.src = RUTA_LOGO
    logo.alt = 'Logo'
    logo.classList.add('header-logo')
    contenedor.appendChild(logo)

    const listaSecciones = document.createElement('nav')
    listaSecciones.classList.add('menu-nav')
    contenedor.appendChild(listaSecciones)

    seccionesMenu.forEach((seccion) => {
        const seccionPulsar = document.createElement('a')
        seccionPulsar.href = seccion.ruta
        seccionPulsar.textContent = seccion.seccionNombre
        seccionPulsar.classList.add('menu-link')
        seccionPulsar.dataset.ruta = normalizarRutaMenu(seccion.ruta)
        listaSecciones.appendChild(seccionPulsar)
    })

    actualizarCabeceraSesion(alCerrarSesion)
}

export const marcarSeccionActiva = (rutaActual) => {
    const enlaces = document.querySelectorAll('.menu-link')
    enlaces.forEach((enlace) => {
        const activa = enlace.dataset.ruta === rutaActual
        enlace.classList.toggle('activo', activa)
    })
}

export const actualizarCabeceraSesion = (alCerrarSesion) => {
    const contenedorHeader = document.querySelector('.header-principal')
    if (!contenedorHeader) return

    let cajaSesion = contenedorHeader.querySelector('#estado-sesion')
    if (!cajaSesion) {
        cajaSesion = document.createElement('div')
        cajaSesion.id = 'estado-sesion'
        cajaSesion.classList.add('sesion-info')
        contenedorHeader.appendChild(cajaSesion)
    }

    cajaSesion.replaceChildren()
    const usuarioGuardado = sessionStorage.getItem('usuarioActivo')

    if (usuarioGuardado) {
        const usuario = JSON.parse(usuarioGuardado)

        const textoUsuario = document.createElement('p')
        textoUsuario.textContent = `Hola, ${usuario.nombre}`

        const botonSalir = document.createElement('button')
        botonSalir.type = 'button'
        botonSalir.textContent = 'Cerrar sesión'
        botonSalir.classList.add('btn-borrar')

        botonSalir.addEventListener('click', () => {
            sessionStorage.removeItem('usuarioActivo')
            actualizarCabeceraSesion(alCerrarSesion)
            if (typeof alCerrarSesion === 'function') {
                alCerrarSesion()
            }
        })

        cajaSesion.appendChild(textoUsuario)
        cajaSesion.appendChild(botonSalir)
    } else {
        const textoInvitado = document.createElement('p')
        textoInvitado.textContent = 'Sin sesión iniciada'
        cajaSesion.appendChild(textoInvitado)
    }
}

const construirLi = (nombre, segundoParametro, contenedor, stockMinimo) => {
    const productoLi = document.createElement('li')
    productoLi.classList = 'product-item'

    if (stockMinimo) {
        if (segundoParametro < stockMinimo) {
            productoLi.classList.add('low-stock')
        }
    }

    const nombreProducto = document.createElement('span')
    nombreProducto.textContent = nombre

    const stockProducto = document.createElement('span')
    stockProducto.classList = 'product-badge'
    stockProducto.textContent = segundoParametro

    productoLi.appendChild(nombreProducto)
    productoLi.appendChild(stockProducto)

    if (contenedor) {
        contenedor.appendChild(productoLi)
    }
}

export const pintarProductosPorCategoria = (categorias, productos, raiz = document) => {
    const contenedor = raiz.querySelector('#listado-stock')
    if (!contenedor) return

    contenedor.replaceChildren()

    if (productos.length === 0) {
        mostrarEstadoMensaje(contenedor, 'No se encontraron productos que coincidan con la búsqueda.')
        return
    }

    categorias.forEach((categoria) => {
        const productosCategoria = productos.filter((p) => p.categoriaId === categoria.id)
        if (productosCategoria.length === 0) return

        const seccion = document.createElement('section')
        const cabecera = document.createElement('header')
        const tituloCabecera = document.createElement('h2')
        tituloCabecera.classList.add('tarjeta-titulo')
        const spanCabecera = document.createElement('span')
        seccion.classList = 'tarjeta'
        cabecera.classList = 'tarjeta-header'

        tituloCabecera.textContent = categoria.nombre
        tituloCabecera.appendChild(spanCabecera)
        cabecera.appendChild(tituloCabecera)

        const lista = document.createElement('ul')
        lista.classList = 'lista-productos'

        let contadorProductosCantidad = 0
        productosCategoria.forEach((producto) => {
            contadorProductosCantidad += producto.stock
            construirLi(producto.nombre, producto.stock, lista, producto.stockMinimo)
        })

        spanCabecera.textContent = ` (${productosCategoria.length} productos) (${contadorProductosCantidad} productos en stock)`

        seccion.appendChild(cabecera)
        seccion.appendChild(lista)
        contenedor.appendChild(seccion)
    })
}

export const listenerFiltrosStock = (categorias, raiz = document) => {
    const buscador = raiz.querySelector('#buscador-stock')
    const selectCategoria = raiz.querySelector('#filtro-categoria')
    const selectOrden = raiz.querySelector('#orden-stock')
    const contenedor = raiz.querySelector('#listado-stock')

    if (!buscador || !selectCategoria || !selectOrden || !contenedor) return

    categorias.forEach((categoria) => {
        const opcion = document.createElement('option')
        opcion.value = categoria.id
        opcion.textContent = categoria.nombre
        selectCategoria.appendChild(opcion)
    })

    const aplicarFiltros = async () => {
        const parametros = new URLSearchParams()

        const texto = buscador.value.trim()
        if (texto) {
            parametros.set('q', texto)
        }

        if (selectCategoria.value) {
            parametros.set('categoriaId', selectCategoria.value)
        }

        if (selectOrden.value) {
            const [campo, orden] = selectOrden.value.split('-')
            parametros.set('_sort', campo)
            parametros.set('_order', orden)
        }

        try {
            mostrarEstadoMensaje(contenedor, 'Buscando productos...')
            const productosFiltrados = await obtenerTodos('productos', parametros)
            pintarProductosPorCategoria(categorias, productosFiltrados, raiz)
        } catch (error) {
            console.error(error)
            contenedor.replaceChildren()
            mostrarEstadoMensaje(contenedor, 'Error al filtrar los productos en el servidor.', true)
        }
    }

    buscador.addEventListener('input', aplicarFiltros)
    selectCategoria.addEventListener('change', aplicarFiltros)
    selectOrden.addEventListener('change', aplicarFiltros)
}

export const mostrarInfoPedido = async (pedidoId, { alCerrar } = {}) => {
    try {
        const pedidoSeleccionado = await obtenerPorId('pedidos', pedidoId)
        if (!pedidoSeleccionado) return

        document.querySelector('#pedido-bimbo-popup')?.remove()

        const contenedor = document.createElement('section')
        contenedor.classList.add('popup-overlay')
        contenedor.id = 'pedido-bimbo-popup'

        const carta = document.createElement('article')
        carta.classList.add('popup-card')
        contenedor.appendChild(carta)

        const cabecera = document.createElement('header')
        cabecera.classList.add('tarjeta-header')
        carta.appendChild(cabecera)

        const proveedor = document.createElement('h2')
        proveedor.classList.add('tarjeta-titulo')
        proveedor.textContent = pedidoSeleccionado.proveedor
        proveedor.id = 'popup-proveedor'
        cabecera.appendChild(proveedor)

        const estado = document.createElement('span')
        estado.textContent = pedidoSeleccionado.estado
        estado.classList.add('status-pending')
        estado.id = 'popup-estado'
        cabecera.appendChild(estado)

        const parrafo = document.createElement('p')
        parrafo.classList.add('popup-fecha-hora')
        carta.appendChild(parrafo)

        const fechaHoraTexto = document.createElement('strong')
        fechaHoraTexto.textContent = 'Fecha y hora: '
        parrafo.appendChild(fechaHoraTexto)

        const fechaHoraReal = document.createElement('span')
        fechaHoraReal.id = 'modal-fecha-hora'
        fechaHoraReal.textContent = `${pedidoSeleccionado.fecha} • ${pedidoSeleccionado.hora}`
        parrafo.appendChild(fechaHoraReal)

        const productosPedidosTitulo = document.createElement('h3')
        productosPedidosTitulo.textContent = 'Productos del pedido:'
        carta.appendChild(productosPedidosTitulo)

        const listaProductos = document.createElement('ul')
        listaProductos.classList.add('productos-lista')
        listaProductos.classList.add('popup-producto')
        listaProductos.id = 'popup-lista-productos'
        carta.appendChild(listaProductos)

        pedidoSeleccionado.productos.forEach((producto) => {
            construirLi(producto.nombre, producto.cantidad, listaProductos)
        })

        const botonCerrar = document.createElement('button')
        botonCerrar.type = 'button'
        botonCerrar.classList.add('boton-principal')
        botonCerrar.id = 'btn-cerrar-popup'
        botonCerrar.textContent = 'Cerrar'
        carta.appendChild(botonCerrar)

        const cerrar = () => {
            contenedor.remove()
            if (typeof alCerrar === 'function') {
                alCerrar()
            }
        }

        botonCerrar.addEventListener('click', cerrar)

        contenedor.classList.add('activo')
        document.body.appendChild(contenedor)
    } catch (error) {
        console.error(error)
        alert('Error al cargar el detalle del pedido desde el servidor.')
    }
}

export const mostrarPedidos = async (raiz = document) => {
    const contenedor = raiz.querySelector('#pedidos-hoy')
    if (!contenedor) return

    contenedor.replaceChildren()
    mostrarEstadoMensaje(contenedor, 'Cargando pedidos...')

    try {
        const pedidos = await obtenerTodos('pedidos')
        contenedor.replaceChildren()

        const pedidosHoy = pedidos.filter((pedido) => pedido.fecha === '23/07/2026')

        if (pedidosHoy.length === 0) {
            mostrarEstadoMensaje(contenedor, 'No hay pedidos programados para hoy.')
            return
        }

        pedidosHoy.forEach((pedido) => {
            const tarjeta = document.createElement('article')
            tarjeta.classList.add('order-card')
            tarjeta.dataset.id = pedido.id

            const titulo = document.createElement('h3')
            titulo.textContent = pedido.proveedor
            tarjeta.appendChild(titulo)

            const hora = document.createElement('time')
            hora.textContent = pedido.hora
            tarjeta.appendChild(hora)

            const estado = document.createElement('span')
            estado.textContent = pedido.estado
            if (pedido.estado === 'Entregado') {
                estado.classList.add('status-delivered')
            } else {
                estado.classList.add('status-pending')
            }
            tarjeta.appendChild(estado)
            contenedor.appendChild(tarjeta)
        })
    } catch (error) {
        console.error(error)
        contenedor.replaceChildren()
        mostrarEstadoMensaje(contenedor, 'Error al cargar los pedidos del servidor.', true)
    }
}

export const mostrarAlertaStock = async (raiz = document) => {
    const seccion = raiz.querySelector('#accesos-rapidos')
    if (!seccion) return

    seccion.replaceChildren()
    mostrarEstadoMensaje(seccion, 'Cargando alertas...')

    try {
        const accesosRapidos = await obtenerTodos('accesosRapidos')
        seccion.replaceChildren()

        if (accesosRapidos.length === 0) {
            mostrarEstadoMensaje(seccion, 'No hay alertas activas.')
            return
        }

        accesosRapidos.forEach((acceso) => {
            const tarjeta = document.createElement('article')
            tarjeta.classList.add('alert-card')

            const titulo = document.createElement('h3')
            titulo.textContent = acceso.titulo
            tarjeta.appendChild(titulo)

            const parrafo = document.createElement('p')
            parrafo.textContent = acceso.textoAntes

            const cantidad = document.createElement('strong')
            cantidad.id = 'low-stock-count'
            cantidad.textContent = acceso.cantidad
            parrafo.appendChild(cantidad)

            parrafo.append(acceso.textoDespues)
            tarjeta.appendChild(parrafo)

            seccion.appendChild(tarjeta)
        })
    } catch (error) {
        console.error(error)
        seccion.replaceChildren()
        mostrarEstadoMensaje(seccion, 'Error al cargar los accesos rápidos.', true)
    }
}

export const mostrarPedirPronto = (productos, raiz = document) => {
    const lista = raiz.querySelector('#pedir-pronto .lista-productos')
    if (!lista) return

    lista.replaceChildren()
    productos.forEach((producto) => {
        if (producto.stock <= producto.stockMinimo) {
            construirLi(producto.nombre, producto.stock, lista)
        }
    })
}

export const mostrarFechasPedidos = async (raiz = document) => {
    const contenedor = raiz.querySelector('.contenedor-principal') ?? raiz
    mostrarEstadoMensaje(contenedor, 'Cargando historial de pedidos...')

    try {
        const pedidos = await obtenerTodos('pedidos')
        limpiarEstadoMensaje(contenedor)

        const listaAuxiliar = []
        pedidos.forEach((pedido) => {
            if (!listaAuxiliar.includes(pedido.fecha)) {
                listaAuxiliar.push(pedido.fecha)
            }
        })

        listaAuxiliar.forEach((fecha) => {
            const seccion = document.createElement('section')
            seccion.classList.add('tarjeta')
            contenedor.appendChild(seccion)

            const fechaTitulo = document.createElement('header')
            fechaTitulo.classList.add('tarjeta-header')
            seccion.appendChild(fechaTitulo)

            const fechaTituloH2 = document.createElement('h2')
            fechaTituloH2.classList.add('tarjeta-titulo')
            fechaTituloH2.textContent = fecha
            fechaTitulo.appendChild(fechaTituloH2)

            const productosLista = document.createElement('ul')
            productosLista.classList.add('lista-productos')
            seccion.appendChild(productosLista)

            pedidos.forEach((pedido) => {
                if (pedido.fecha === fecha) {
                    pedido.productos.forEach((producto) => {
                        construirLi(producto.nombre, producto.cantidad, productosLista)
                    })
                }
            })
        })
    } catch (error) {
        console.error(error)
        mostrarEstadoMensaje(contenedor, 'Error al cargar los pedidos desde el servidor.', true)
    }
}

export const mostrarCajaDiasAnteriores = async (raiz = document) => {
    const contenedor = raiz.querySelector('#caja-historial')
    if (!contenedor) return

    contenedor.replaceChildren()
    mostrarEstadoMensaje(contenedor, 'Cargando historial de caja...')

    try {
        const historialCaja = await obtenerTodos('historialCaja')
        contenedor.replaceChildren()

        const historialOrdenado = [...historialCaja].sort((a, b) => {
            const [diaA, mesA, anoA] = String(a.fecha).split('/').map(Number)
            const [diaB, mesB, anoB] = String(b.fecha).split('/').map(Number)
            const fechaA = new Date(anoA, mesA - 1, diaA).getTime()
            const fechaB = new Date(anoB, mesB - 1, diaB).getTime()

            if (fechaB !== fechaA) {
                return fechaB - fechaA
            }

            return Number(b.id) - Number(a.id)
        })

        if (historialOrdenado.length === 0) {
            mostrarEstadoMensaje(contenedor, 'No hay registros de caja anteriores.')
            return
        }

        historialOrdenado.forEach((dia) => {
            const carta = document.createElement('article')
            carta.classList.add('form-card')

            const titulo = document.createElement('h2')
            titulo.textContent = dia.fecha
            carta.appendChild(titulo)

            const lista = document.createElement('ul')
            lista.classList.add('history-list')

            const totalCalculado = dia.tarjeta + dia.efectivo - dia.gastos
            const valores = [dia.tarjeta, dia.efectivo, dia.gastos, totalCalculado]

            valores.forEach((valor, indice) => {
                const fila = document.createElement('li')
                fila.classList.add('history-row')

                if (indice === valores.length - 1) {
                    fila.classList.add('total')
                }

                fila.textContent = `${valor.toFixed(2)} €`
                lista.appendChild(fila)
            })

            carta.appendChild(lista)
            contenedor.appendChild(carta)
        })
    } catch (error) {
        console.error(error)
        contenedor.replaceChildren()
        mostrarEstadoMensaje(contenedor, 'Error al cargar el historial de caja.', true)
    }
}

export const listenerPedido = (raiz = document, navegar) => {
    const pedidos = raiz.querySelector('#pedidos-hoy')
    if (!pedidos) return

    pedidos.addEventListener('click', (e) => {
        const pedidoTitulo = e.target.closest('.order-card')

        if (!pedidoTitulo) return

        const pedidoId = pedidoTitulo.dataset.id

        if (typeof navegar === 'function') {
            navegar(`/pedidos/${pedidoId}`)
            return
        }

        mostrarInfoPedido(pedidoId)
    })
}

export const mostrarAyuda = async (raiz = document) => {
    const parrafoAyuda = raiz.querySelector('#texto-ayuda')
    if (!parrafoAyuda) return

    try {
        const respuesta = await fetch(new URL('../ayuda.txt', import.meta.url))

        if (!respuesta.ok) {
            throw new Error(`Error ${respuesta.status} al cargar el fichero de ayuda`)
        }

        const texto = await respuesta.text()
        parrafoAyuda.textContent = texto
    } catch (error) {
        console.error(error)
        parrafoAyuda.textContent = 'No se pudo cargar la información de ayuda.'
        parrafoAyuda.style.color = 'red'
    }
}

export const mostrarUsuarios = async (raiz = document) => {
    const contenedor = raiz.querySelector('#lista-usuarios')
    if (!contenedor) return

    contenedor.replaceChildren()
    mostrarEstadoMensaje(contenedor, 'Cargando usuarios...')

    try {
        const usuarios = await obtenerTodos('usuarios')
        contenedor.replaceChildren()

        if (usuarios.length === 0) {
            const vacio = document.createElement('p')
            vacio.textContent = 'No hay usuarios registrados todavía.'
            contenedor.appendChild(vacio)
            return
        }

        usuarios.forEach((usuario) => {
            const fila = document.createElement('article')
            fila.classList.add('history-row')

            const info = document.createElement('span')
            info.textContent = `${usuario.nombre} (${usuario.email}) • Nac: ${usuario.fechaNacimiento}`
            fila.appendChild(info)

            const botones = document.createElement('div')
            botones.classList.add('usuario-acciones')

            const botonEditar = document.createElement('button')
            botonEditar.type = 'button'
            botonEditar.textContent = 'Editar'
            botonEditar.dataset.id = usuario.id
            botonEditar.classList.add('btn-editar')

            const botonBorrar = document.createElement('button')
            botonBorrar.type = 'button'
            botonBorrar.textContent = 'Borrar'
            botonBorrar.dataset.id = usuario.id
            botonBorrar.classList.add('btn-borrar')

            botones.appendChild(botonEditar)
            botones.appendChild(botonBorrar)
            fila.appendChild(botones)

            contenedor.appendChild(fila)
        })
    } catch (error) {
        console.error(error)
        contenedor.replaceChildren()
        mostrarEstadoMensaje(contenedor, 'Error al cargar los usuarios. Comprueba la conexión con el servidor.', true)
    }
}

export const listenerPerfil = (raiz = document) => {
    const form = raiz.querySelector('#form-perfil')
    const listaUsuarios = raiz.querySelector('#lista-usuarios')
    if (!form || !listaUsuarios) return

    const botonSubmit = form.querySelector('button[type="submit"]')

    const inputNombre = raiz.querySelector('#input-nombre')
    const inputEmail = raiz.querySelector('#input-email')
    const inputPassword = raiz.querySelector('#input-password')
    const inputPasswordRepetida = raiz.querySelector('#input-password-repeat')
    const inputFecha = raiz.querySelector('#input-fecha')
    const inputTerminos = raiz.querySelector('#input-terminos')

    let idEditando = null

    form.addEventListener('submit', async (e) => {
        e.preventDefault()

        if (!sessionStorage.getItem('usuarioActivo')) {
            mostrarEstadoMensaje(form, 'Debes iniciar sesión para registrar o modificar usuarios.', true)
            return
        }

        let hayErrores = false
        let primerInputConError = null

        const comprobarCampo = (input, mensajeError) => {
            const cajaCampo = input.parentElement
            const parrafoError = cajaCampo.querySelector('.campo-error')

            const idError = `error-${input.id}`
            parrafoError.id = idError
            input.setAttribute('aria-describedby', idError)

            if (mensajeError !== null) {
                parrafoError.textContent = mensajeError
                input.setAttribute('aria-invalid', 'true')
                hayErrores = true

                if (primerInputConError === null) {
                    primerInputConError = input
                }
            } else {
                parrafoError.textContent = ''
                input.setAttribute('aria-invalid', 'false')
            }
        }

        comprobarCampo(inputNombre, validarNombre(inputNombre.value))
        comprobarCampo(inputEmail, validarCorreo(inputEmail.value))
        comprobarCampo(inputFecha, validarFecha(inputFecha.value))
        comprobarCampo(inputTerminos, validarTerminos(inputTerminos.checked))

        if (hayErrores === false) {
            const datosUsuario = {
                nombre: inputNombre.value.trim(),
                email: inputEmail.value.trim(),
                fechaNacimiento: inputFecha.value,
                terminos: inputTerminos.checked
            }

            try {
                mostrarEstadoMensaje(form, 'Guardando usuario...')
                botonSubmit.disabled = true

                if (idEditando !== null) {
                    await actualizar('usuarios', idEditando, datosUsuario)
                    idEditando = null
                    botonSubmit.textContent = 'Continuar'
                    inputPassword.parentElement.style.display = ''
                    inputPasswordRepetida.parentElement.style.display = ''
                } else {
                    await crear('usuarios', datosUsuario)
                }

                limpiarEstadoMensaje(form)
                form.reset()
                await mostrarUsuarios(raiz)
            } catch (error) {
                console.error(error)
                mostrarEstadoMensaje(form, 'Error al guardar el usuario en el servidor. Inténtalo de nuevo.', true)
            } finally {
                botonSubmit.disabled = false
            }
        } else {
            primerInputConError.focus()
        }
    })

    listaUsuarios.addEventListener('click', async (e) => {
        if (e.target.classList.contains('btn-editar')) {
            const id = e.target.dataset.id
            try {
                mostrarEstadoMensaje(listaUsuarios, 'Cargando datos del usuario...')
                const usuario = await obtenerPorId('usuarios', id)
                limpiarEstadoMensaje(listaUsuarios)

                if (usuario !== null) {
                    inputNombre.value = usuario.nombre
                    inputEmail.value = usuario.email
                    inputFecha.value = usuario.fechaNacimiento
                    inputTerminos.checked = usuario.terminos

                    inputPassword.parentElement.style.display = 'none'
                    inputPasswordRepetida.parentElement.style.display = 'none'

                    idEditando = usuario.id
                    botonSubmit.textContent = 'Guardar cambios'
                }
            } catch (error) {
                console.error(error)
                mostrarEstadoMensaje(listaUsuarios, 'Error al cargar el usuario para editar.', true)
            }
        } else if (e.target.classList.contains('btn-borrar')) {
            const id = e.target.dataset.id

            if (confirm('¿Seguro que quieres borrar este usuario?')) {
                try {
                    mostrarEstadoMensaje(listaUsuarios, 'Borrando usuario...')
                    await borrar('usuarios', id)
                    await mostrarUsuarios(raiz)
                } catch (error) {
                    console.error(error)
                    mostrarEstadoMensaje(listaUsuarios, 'Error al borrar el usuario en el servidor.', true)
                }
            }
        }
    })
}

export const mostrarMensajes = async (raiz = document) => {
    const contenedor = raiz.querySelector('#lista-mensajes')
    if (!contenedor) return

    contenedor.replaceChildren()
    mostrarEstadoMensaje(contenedor, 'Cargando mensajes...')

    try {
        const mensajes = await obtenerTodos('mensajes')
        contenedor.replaceChildren()

        if (mensajes.length === 0) {
            const vacio = document.createElement('p')
            vacio.textContent = 'No hay mensajes enviados todavía.'
            contenedor.appendChild(vacio)
            return
        }

        mensajes.forEach((mensaje) => {
            const fila = document.createElement('article')
            fila.classList.add('history-row')

            const info = document.createElement('span')
            const textoTelefono = mensaje.telefono ? ` • Tel: ${mensaje.telefono}` : ''
            const textoLlamar = mensaje.llamar ? ' (Prefiere llamada)' : ''
            info.textContent = `${mensaje.nombre} (${mensaje.email}${textoTelefono}${textoLlamar}) — [${mensaje.motivo}]: ${mensaje.mensaje}`

            const botonBorrar = document.createElement('button')
            botonBorrar.type = 'button'
            botonBorrar.textContent = 'Borrar'
            botonBorrar.dataset.id = mensaje.id
            botonBorrar.classList.add('btn-borrar')

            fila.appendChild(info)
            fila.appendChild(botonBorrar)
            contenedor.appendChild(fila)
        })
    } catch (error) {
        console.error(error)
        contenedor.replaceChildren()
        mostrarEstadoMensaje(contenedor, 'Error al cargar los mensajes. Comprueba la conexión con el servidor.', true)
    }
}

export const listenerContacto = (raiz = document, { mostrarLista = true } = {}) => {
    const form = raiz.querySelector('#form-contacto')
    const listaMensajes = raiz.querySelector('#lista-mensajes')
    if (!form) return

    const contador = raiz.querySelector('#contador-caracteres')
    const botonSubmit = form.querySelector('button[type="submit"]')

    const inputNombre = raiz.querySelector('#input-nombre')
    const inputEmail = raiz.querySelector('#input-email')
    const inputTelefono = raiz.querySelector('#input-telefono')
    const inputLlamar = raiz.querySelector('#input-llamar')
    const inputMotivo = raiz.querySelector('#input-motivo')
    const inputMensaje = raiz.querySelector('#input-mensaje')

    form.addEventListener('submit', async (e) => {
        e.preventDefault()

        let hayErrores = false
        let primerInputConError = null

        const comprobarCampo = (input, mensajeError) => {
            const cajaCampo = input.parentElement
            const spanError = cajaCampo.querySelector('.campo-error')

            const idError = `error-${input.id}`
            spanError.id = idError
            input.setAttribute('aria-describedby', idError)

            if (mensajeError !== null) {
                spanError.textContent = mensajeError
                input.setAttribute('aria-invalid', 'true')
                hayErrores = true

                if (primerInputConError === null) {
                    primerInputConError = input
                }
            } else {
                spanError.textContent = ''
                input.setAttribute('aria-invalid', 'false')
            }
        }

        comprobarCampo(inputNombre, validarNombre(inputNombre.value))
        comprobarCampo(inputEmail, validarCorreo(inputEmail.value))
        comprobarCampo(inputTelefono, validarTelefono(inputTelefono.value, inputLlamar.checked))
        comprobarCampo(inputMotivo, validarMotivo(inputMotivo.value))
        comprobarCampo(inputMensaje, validarMensaje(inputMensaje.value, inputMensaje.minLength, inputMensaje.maxLength))

        if (hayErrores === false) {
            const datosMensaje = {
                nombre: inputNombre.value.trim(),
                email: inputEmail.value.trim(),
                telefono: inputTelefono.value.trim(),
                llamar: inputLlamar.checked,
                motivo: inputMotivo.value,
                mensaje: inputMensaje.value.trim()
            }

            try {
                mostrarEstadoMensaje(form, 'Enviando mensaje...')
                botonSubmit.disabled = true

                await crear('mensajes', datosMensaje)

                limpiarEstadoMensaje(form)
                form.reset()
                if (contador) {
                    contador.textContent = `0 / ${inputMensaje.maxLength} caracteres`
                }
                if (mostrarLista) {
                    await mostrarMensajes(raiz)
                }
            } catch (error) {
                console.error(error)
                mostrarEstadoMensaje(form, 'Error al enviar el mensaje. Tus datos se mantienen en el formulario.', true)
            } finally {
                botonSubmit.disabled = false
            }
        } else {
            primerInputConError.focus()
        }
    })

    if (!mostrarLista || !listaMensajes) return

    listaMensajes.addEventListener('click', async (e) => {
        if (e.target.classList.contains('btn-borrar')) {
            const id = e.target.dataset.id

            if (confirm('¿Seguro que quieres borrar este mensaje?')) {
                try {
                    mostrarEstadoMensaje(listaMensajes, 'Borrando mensaje...')
                    await borrar('mensajes', id)
                    await mostrarMensajes(raiz)
                } catch (error) {
                    console.error(error)
                    mostrarEstadoMensaje(listaMensajes, 'Error al borrar el mensaje en el servidor.', true)
                }
            }
        }
    })
}

export const listenerLogin = (raiz = document, alEntrar) => {
    const formLogin = raiz.querySelector('#form-login')
    if (!formLogin) return

    const inputNombre = raiz.querySelector('#login-nombre')
    const inputEmail = raiz.querySelector('#login-email')
    const errorGeneral = raiz.querySelector('#error-login-general')
    const botonSubmit = formLogin.querySelector('button[type="submit"]')

    formLogin.addEventListener('submit', async (e) => {
        e.preventDefault()
        errorGeneral.textContent = ''

        let hayErrores = false
        let primerInputConError = null

        const comprobarCampo = (input, mensajeError) => {
            const parrafoError = input.parentElement.querySelector('.campo-error')
            const idError = `error-${input.id}`
            parrafoError.id = idError
            input.setAttribute('aria-describedby', idError)

            if (mensajeError !== null) {
                parrafoError.textContent = mensajeError
                input.setAttribute('aria-invalid', 'true')
                hayErrores = true
                if (primerInputConError === null) primerInputConError = input
            } else {
                parrafoError.textContent = ''
                input.setAttribute('aria-invalid', 'false')
            }
        }

        comprobarCampo(inputNombre, validarNombre(inputNombre.value))
        comprobarCampo(inputEmail, validarCorreo(inputEmail.value))

        if (hayErrores) {
            primerInputConError.focus()
            return
        }

        const parametros = new URLSearchParams()
        parametros.set('nombre', inputNombre.value.trim())
        parametros.set('email', inputEmail.value.trim())

        try {
            mostrarEstadoMensaje(formLogin, 'Comprobando credenciales...')
            botonSubmit.disabled = true

            const usuariosEncontrados = await obtenerTodos('usuarios', parametros)
            limpiarEstadoMensaje(formLogin)

            if (usuariosEncontrados.length === 0) {
                errorGeneral.textContent = 'No existe ningún usuario con ese nombre y correo.'
                return
            }

            sessionStorage.setItem('usuarioActivo', JSON.stringify(usuariosEncontrados[0]))
            formLogin.reset()

            if (typeof alEntrar === 'function') {
                alEntrar()
            }
        } catch (error) {
            console.error(error)
            mostrarEstadoMensaje(formLogin, 'Error al conectar con el servidor para iniciar sesión.', true)
        } finally {
            botonSubmit.disabled = false
        }
    })
}

export const montarMenu = async (raiz, navegar) => {
    await mostrarPedidos(raiz)
    await mostrarAlertaStock(raiz)
    listenerPedido(raiz, navegar)
}

export const desmontarMenu = () => {
    document.querySelector('#pedido-bimbo-popup')?.remove()
}

export const montarLogin = (raiz, alEntrar) => {
    listenerLoginNombre(raiz)
    listenerLoginCorreo(raiz)
    listenerLogin(raiz, alEntrar)
}

export const montarStock = async (raiz) => {
    const categorias = await obtenerTodos('categorias')
    const productos = await obtenerTodos('productos')
    pintarProductosPorCategoria(categorias, productos, raiz)
    listenerFiltrosStock(categorias, raiz)
}

export const montarPedidos = async (raiz, { params = {}, navegar } = {}) => {
    const productos = await obtenerTodos('productos')
    mostrarPedirPronto(productos, raiz)
    await mostrarFechasPedidos(raiz)

    if (params.id) {
        await mostrarInfoPedido(params.id, {
            alCerrar: () => {
                if (typeof navegar === 'function') {
                    navegar('/pedidos', { reemplazar: true })
                }
            }
        })
    }
}

export const listenerCaja = (raiz = document) => {
    const form = raiz.querySelector('#form-caja')
    if (!form) return

    const inputTarjeta = raiz.querySelector('#input-tarjeta')
    const inputEfectivo = raiz.querySelector('#input-efectivo')
    const inputGastos = raiz.querySelector('#input-gastos')
    const fechaCaja = raiz.querySelector('#fecha-caja-hoy')
    const botonSubmit = form.querySelector('button[type="submit"]')

    form.addEventListener('submit', async (e) => {
        e.preventDefault()

        const tarjeta = Number(inputTarjeta.value)
        const efectivo = Number(inputEfectivo.value)
        const gastos = Number(inputGastos.value)

        const valores = [tarjeta, efectivo, gastos]
        const hayValorInvalido = valores.some((valor) => Number.isNaN(valor) || valor < 0)

        if (hayValorInvalido) {
            mostrarEstadoMensaje(form, 'Introduce importes válidos iguales o mayores que 0.', true)
            return
        }

        const datosCierre = {
            fecha: fechaCaja?.textContent.trim() ?? '',
            tarjeta,
            efectivo,
            gastos
        }

        try {
            mostrarEstadoMensaje(form, 'Guardando cierre de caja...')
            botonSubmit.disabled = true

            await crear('historialCaja', datosCierre)

            limpiarEstadoMensaje(form)
            form.reset()
            await mostrarCajaDiasAnteriores(raiz)
        } catch (error) {
            console.error(error)
            mostrarEstadoMensaje(form, 'Error al guardar el cierre de caja. Inténtalo de nuevo.', true)
        } finally {
            botonSubmit.disabled = false
        }
    })
}

export const montarCaja = async (raiz) => {
    await mostrarCajaDiasAnteriores(raiz)
    listenerCaja(raiz)
}

export const montarPerfil = async (raiz) => {
    listenerNombre(raiz)
    listenerCorreo(raiz)
    listenerContrasena(raiz)
    listenerConfirmarContrasena(raiz)
    listenerFecha(raiz)
    listenerTerminos(raiz)
    await mostrarUsuarios(raiz)
    listenerPerfil(raiz)
}

export const montarContacto = async (raiz) => {
    const haySesion = sessionStorage.getItem('usuarioActivo') !== null
    const bloqueMensajes = raiz.querySelector('#bloque-mensajes')

    await mostrarAyuda(raiz)
    listenerNombre(raiz)
    listenerCorreo(raiz)
    listenerTelefono(raiz)
    listenerMotivo(raiz)
    listenerMensaje(raiz)

    if (bloqueMensajes) {
        bloqueMensajes.hidden = !haySesion
    }

    if (haySesion) {
        await mostrarMensajes(raiz)
        listenerContacto(raiz, { mostrarLista: true })
    } else {
        listenerContacto(raiz, { mostrarLista: false })
    }
}
