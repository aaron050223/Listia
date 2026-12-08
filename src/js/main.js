import { obtenerTodos } from './almacen.js';
import { pintarProductosPorCategoria, mostrarPedidos, mostrarAlertaStock, listenerPedido, mostrarPedirPronto, mostrarFechasPedidos, mostrarCajaDiasAnteriores, mostrarUsuarios, listenerPerfil, mostrarMensajes, listenerContacto, mostrarMenuLateral, mostrarAyuda, listenerFiltrosStock, listenerLogin } from './ui.js';
import { listenerNombre, listenerCorreo, listenerContrasena, listenerConfirmarContrasena, listenerFecha, listenerTerminos, listenerTelefono, listenerMotivo, listenerMensaje, listenerLoginNombre, listenerLoginCorreo } from './validacion.js';

document.addEventListener('DOMContentLoaded', async () => {
    const ruta = window.location.pathname
    const rutaSplit = ruta.split('/')

    try {
        const seccionesMenu = await obtenerTodos('seccionesMenu')
        mostrarMenuLateral(seccionesMenu, rutaSplit[3])

        if (ruta.includes('index.html') || ruta.endsWith('/')) {
            await mostrarPedidos()
            await mostrarAlertaStock()
            listenerPedido()
        }

        if (ruta.includes('stock.html')) {
            const categorias = await obtenerTodos('categorias')
            const productos = await obtenerTodos('productos')
            pintarProductosPorCategoria(categorias, productos)
            listenerFiltrosStock(categorias)
        }

        if (ruta.includes('pedidos.html')) {
            const productos = await obtenerTodos('productos')
            mostrarPedirPronto(productos)
            await mostrarFechasPedidos()
        }

        if (ruta.includes('caja.html')) {
            await mostrarCajaDiasAnteriores()
        }

        if (ruta.includes('perfil.html')) {
            listenerLoginNombre()
            listenerLoginCorreo()
            listenerLogin()
            listenerNombre()
            listenerCorreo()
            listenerContrasena()
            listenerConfirmarContrasena()
            listenerFecha()
            listenerTerminos()
            await mostrarUsuarios()
            listenerPerfil()
        }

        if (ruta.includes('contacto.html')) {
            await mostrarAyuda()
            listenerNombre()
            listenerCorreo()
            listenerTelefono()
            listenerMotivo()
            listenerMensaje()
            await mostrarMensajes()
            listenerContacto()
        }
    } catch (error) {
        console.error(error)
    }
})