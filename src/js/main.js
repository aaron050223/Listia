import { obtenerTodos } from './almacen.js'
import { Enrutador } from './enrutador.js'
import {
    actualizarCabeceraSesion,
    marcarSeccionActiva,
    montarCaja,
    montarContacto,
    montarLogin,
    montarMenu,
    montarPedidos,
    montarPerfil,
    montarStock,
    mostrarMenuLateral
} from './ui.js'

const cerrarSesion = (router) => {
    sessionStorage.removeItem('usuarioActivo')
    actualizarCabeceraSesion(() => cerrarSesion(router))
    router.navegar('/login', { reemplazar: true })
}

const leerDestino = (consulta) => {
    const destino = consulta.get('destino')

    if (typeof destino !== 'string' || !destino.startsWith('/') || destino === '/login') {
        return '/'
    }

    return destino
}

document.addEventListener('DOMContentLoaded', async () => {
    const router = new Enrutador({
        contenedor: document.querySelector('#app'),
        estaAutenticado: () => sessionStorage.getItem('usuarioActivo') !== null
    })

    const salir = () => cerrarSesion(router)

    router
        .registrar('/', {
            plantilla: 'menu',
            protegida: true,
            titulo: 'Menú',
            montar: (contenedor, { navegar }) => montarMenu(contenedor, navegar),
            desmontar: () => {
                document.querySelector('#pedido-bimbo-popup')?.remove()
            }
        })
        .registrar('/login', {
            plantilla: 'login',
            soloInvitados: true,
            titulo: 'Iniciar sesión',
            montar: (contenedor, { consulta }) => montarLogin(contenedor, () => {
                router.navegar(leerDestino(consulta), { reemplazar: true })
            })
        })
        .registrar('/stock', {
            plantilla: 'stock',
            protegida: true,
            titulo: 'Stock',
            montar: (contenedor) => montarStock(contenedor)
        })
        .registrar('/pedidos', {
            plantilla: 'pedidos',
            protegida: true,
            titulo: 'Pedidos',
            montar: (contenedor, contexto) => montarPedidos(contenedor, contexto),
            desmontar: () => {
                document.querySelector('#pedido-bimbo-popup')?.remove()
            }
        })
        .registrar('/pedidos/:id', {
            plantilla: 'pedidos',
            protegida: true,
            titulo: 'Detalle de pedido',
            montar: (contenedor, contexto) => montarPedidos(contenedor, contexto),
            desmontar: () => {
                document.querySelector('#pedido-bimbo-popup')?.remove()
            }
        })
        .registrar('/caja', {
            plantilla: 'caja',
            protegida: true,
            titulo: 'Caja',
            montar: (contenedor) => montarCaja(contenedor)
        })
        .registrar('/perfil', {
            plantilla: 'perfil',
            protegida: true,
            titulo: 'Perfil de usuario',
            montar: (contenedor) => montarPerfil(contenedor)
        })
        .registrar('/contacto', {
            plantilla: 'contacto',
            titulo: 'Contacto',
            montar: (contenedor) => montarContacto(contenedor)
        })
        .registrar('*', {
            plantilla: 'no-encontrada',
            titulo: 'Página no encontrada'
        })

    try {
        const seccionesMenu = await obtenerTodos('seccionesMenu')
        mostrarMenuLateral(seccionesMenu, salir)
    } catch (error) {
        console.error(error)
        mostrarMenuLateral([], salir)
    }

    router.addEventListener('rutacambiada', (evento) => {
        marcarSeccionActiva(evento.detail.ruta)
        actualizarCabeceraSesion(salir)
    })

    router.iniciar()
})
