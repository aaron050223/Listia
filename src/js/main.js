import { categorias, productos, seccionesMenu } from './datos.js';
import { pintarProductosPorCategoria, mostrarPedidos, mostrarAlertaStock, listenerPedido, mostrarPedirPronto, mostrarFechasPedidos, mostrarCajaDiasAnteriores, mostrarUsuarios, listenerPerfil, mostrarMensajes, listenerContacto, mostrarMenuLateral } from './ui.js';
import { listenerNombre, listenerCorreo, listenerContrasena, listenerConfirmarContrasena, listenerFecha, listenerTerminos, listenerTelefono, listenerMotivo, listenerMensaje } from './validacion.js';

document.addEventListener('DOMContentLoaded', () => {
    // He buscado como hacer que (por ejemplo) las cosas de stock no aparezcan en el index. Esta es la mejor forma que he encontrado
    const ruta = window.location.pathname
    const rutaSplit = ruta.split('/')

    if (ruta.includes('index.html') || ruta.endsWith('/')) {
        mostrarMenuLateral(seccionesMenu, rutaSplit[3])
        mostrarPedidos()
        mostrarAlertaStock()
        listenerPedido()
    }

    if (ruta.includes('stock.html')) {
        mostrarMenuLateral(seccionesMenu, rutaSplit[3])
        pintarProductosPorCategoria(categorias, productos)
    }

    if (ruta.includes('pedidos.html')) {
        mostrarMenuLateral(seccionesMenu, rutaSplit[3])
        mostrarPedirPronto(productos)
        mostrarFechasPedidos()
    }

    if (ruta.includes('caja.html')) {
        mostrarMenuLateral(seccionesMenu, rutaSplit[3])
        mostrarCajaDiasAnteriores()
    }

    if (ruta.includes('perfil.html')) {
        mostrarMenuLateral(seccionesMenu, rutaSplit[3])
        listenerNombre()
        listenerCorreo()
        listenerContrasena()
        listenerConfirmarContrasena()
        listenerFecha()
        listenerTerminos()
        mostrarUsuarios()
        listenerPerfil()
    }
    if (ruta.includes('contacto.html')) {
        mostrarMenuLateral(seccionesMenu, rutaSplit[3])
        listenerNombre()
        listenerCorreo()
        listenerTelefono()
        listenerMotivo()
        listenerMensaje()
        mostrarMensajes()
        listenerContacto()
    }
})