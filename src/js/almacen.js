const URL_API = 'http://localhost:3000'

export const obtenerTodos = async (coleccion, parametros) => {
    const query = parametros && parametros.toString() ? `?${parametros.toString()}` : ''
    const respuesta = await fetch(`${URL_API}/${coleccion}${query}`)

    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al obtener ${coleccion}`)
    }

    return respuesta.json()
}

export const obtenerPorId = async (coleccion, id) => {
    const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`)
    if (respuesta.status === 404) {
        return null
    }
    
    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al obtener ${id} en ${coleccion}`)
    }

    return respuesta.json()
}

export const crear = async (coleccion, dato) => {
    const respuesta = await fetch(`${URL_API}/${coleccion}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dato)
    })

    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al crear en ${coleccion}`)
    }

    return respuesta.json()
}

export const actualizar = async (coleccion, id, dato) => {
    const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dato)
    })

    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al actualizar ${id} en ${coleccion}`)
    }

    return respuesta.json()
}

export const borrar = async (coleccion, id) => {
    const respuesta = await fetch(`${URL_API}/${coleccion}/${id}`, {
        method: 'DELETE'
    })

    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al borrar ${id} en ${coleccion}`)
    }
}