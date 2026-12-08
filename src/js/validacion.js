export const validarNombre = (nombre) => {
    if (!nombre || nombre.trim() === '') {
        return 'El nombre de usuario es obligatorio.'
    }
    return null
}

export const validarCorreo = (correo) => {
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (regexCorreo.test(correo.trim()) === false) {
        return 'Formato incorrecto (xxxx@xxx.xxx)'
    }
    return null
}

export const validarContrasena = (password, minLongitud) => {
    const errores = []

    if (password.length < minLongitud) {
        errores.push(`• Debe tener al menos ${minLongitud} caracteres.`)
    }
    if (!/[A-Z]/.test(password)) {
        errores.push('• Debe incluir al menos una mayúscula.')
    }
    if (!/[0-9]/.test(password)) {
        errores.push('• Debe incluir al menos un número.')
    }

    if (errores.length === 0) {
        return null
    }
    return errores.join('\n')
}

export const validarConfirmarContrasena = (password, passwordRepeat) => {
    if (password !== passwordRepeat) {
        return 'Las contraseñas no coinciden.'
    }
    return null
}

export const validarFecha = (fechaTexto) => {
    if (!fechaTexto) {
        return 'Introduce tu fecha de nacimiento.'
    }

    const fechaNacimiento = new Date(fechaTexto + 'T00:00:00')
    const hoy = new Date()

    if (fechaNacimiento > hoy) {
        return 'La fecha de nacimiento no puede ser futura.'
    }

    const fechaLimite = new Date()
    fechaLimite.setFullYear(hoy.getFullYear() - 18)

    if (fechaNacimiento > fechaLimite) {
        return 'Debes tener al menos 18 años.'
    }

    return null
}

export const validarTerminos = (aceptado) => {
    if (!aceptado) {
        return 'Debes aceptar las condiciones.'
    }
    return null
}
export const validarTelefono = (telefono, esObligatorio = false) => {
    const valorLimpio = telefono.trim()

    if (valorLimpio === '') {
        if (esObligatorio) {
            return 'El teléfono es obligatorio si prefieres que te llamemos.'
        }
        return null
    }

    const regexTelefono = /^[6789]\d{8}$/
    if (regexTelefono.test(valorLimpio) === false) {
        return 'Introduce un teléfono válido (9 dígitos empezando por 6, 7, 8 o 9).'
    }

    return null
}

export const validarMotivo = (motivo) => {
    if (!motivo || motivo === '') {
        return 'Selecciona un motivo de contacto.'
    }
    return null
}

export const validarMensaje = (mensaje, minLongitud, maxLongitud) => {
    const texto = mensaje.trim()

    if (texto === '') {
        return 'El mensaje es obligatorio.'
    }
    if (texto.length < minLongitud) {
        return `El mensaje debe tener al menos ${minLongitud} caracteres.`
    }
    if (mensaje.length > maxLongitud) {
        return `El mensaje no puede superar los ${maxLongitud} caracteres.`
    }
    return null
}

const mostrarErrores = (idInput, mensaje) => {
    const input = document.getElementById(idInput)
    const contenedor = input.closest('.campo-grupo, .campo-checkbox')
    const elementoError = contenedor.querySelector('.campo-error')

    const idError = `error-${idInput}`
    elementoError.id = idError
    input.setAttribute('aria-describedby', idError)

    if (mensaje !== null) {
        elementoError.textContent = mensaje
        input.setAttribute('aria-invalid', 'true')
    } else {
        elementoError.textContent = ''
        input.setAttribute('aria-invalid', 'false')
    }
}

export const listenerNombre = () => {
    const inputNombre = document.querySelector('#input-nombre')
    let tocado = false

    inputNombre.addEventListener('blur', () => {
        tocado = true
        const error = validarNombre(inputNombre.value)
        mostrarErrores('input-nombre', error)
    })

    inputNombre.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarNombre(inputNombre.value)
            mostrarErrores('input-nombre', error)
        }
    })
}

export const listenerCorreo = () => {
    const inputEmail = document.querySelector('#input-email')
    let tocado = false

    inputEmail.addEventListener('blur', () => {
        tocado = true
        const error = validarCorreo(inputEmail.value)
        mostrarErrores('input-email', error)
    })

    inputEmail.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarCorreo(inputEmail.value)
            mostrarErrores('input-email', error)
        }
    })
}

export const listenerContrasena = () => {
    const inputPassword = document.querySelector('#input-password')
    const inputPasswordRepeat = document.querySelector('#input-password-repeat')
    let tocado = false

    inputPassword.addEventListener('blur', () => {
        tocado = true
        const error = validarContrasena(inputPassword.value, inputPassword.minLength)
        mostrarErrores('input-password', error)

        if (inputPasswordRepeat.value !== '') {
            const errorRepetida = validarConfirmarContrasena(inputPassword.value, inputPasswordRepeat.value)
            mostrarErrores('input-password-repeat', errorRepetida)
        }
    })

    inputPassword.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarContrasena(inputPassword.value, inputPassword.minLength)
            mostrarErrores('input-password', error)

            if (inputPasswordRepeat.value !== '') {
                const errorRepetida = validarConfirmarContrasena(inputPassword.value, inputPasswordRepeat.value)
                mostrarErrores('input-password-repeat', errorRepetida)
            }
        }
    })
}

export const listenerConfirmarContrasena = () => {
    const inputPassword = document.querySelector('#input-password')
    const inputPasswordRepeat = document.querySelector('#input-password-repeat')
    let tocado = false

    inputPasswordRepeat.addEventListener('blur', () => {
        tocado = true
        const error = validarConfirmarContrasena(inputPassword.value, inputPasswordRepeat.value)
        mostrarErrores('input-password-repeat', error)
    })

    inputPasswordRepeat.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarConfirmarContrasena(inputPassword.value, inputPasswordRepeat.value)
            mostrarErrores('input-password-repeat', error)
        }
    })
}

export const listenerFecha = () => {
    const inputFecha = document.querySelector('#input-fecha')
    let tocado = false

    inputFecha.addEventListener('blur', () => {
        tocado = true
        const error = validarFecha(inputFecha.value)
        mostrarErrores('input-fecha', error)
    })

    inputFecha.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarFecha(inputFecha.value)
            mostrarErrores('input-fecha', error)
        }
    })
}

export const listenerTerminos = () => {
    const inputTerminos = document.querySelector('#input-terminos')
    let tocado = false

    inputTerminos.addEventListener('blur', () => {
        tocado = true
        const error = validarTerminos(inputTerminos.checked)
        mostrarErrores('input-terminos', error)
    })

    inputTerminos.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarTerminos(inputTerminos.checked)
            mostrarErrores('input-terminos', error)
        }
    })
}

export const listenerTelefono = () => {
    const inputTelefono = document.querySelector('#input-telefono')
    const inputLlamar = document.querySelector('#input-llamar')
    let tocado = false

    inputTelefono.addEventListener('blur', () => {
        tocado = true
        const error = validarTelefono(inputTelefono.value, inputLlamar.checked)
        mostrarErrores('input-telefono', error)
    })

    inputTelefono.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarTelefono(inputTelefono.value, inputLlamar.checked)
            mostrarErrores('input-telefono', error)
        }
    })

    inputLlamar.addEventListener('change', () => {
        tocado = true
        const error = validarTelefono(inputTelefono.value, inputLlamar.checked)
        mostrarErrores('input-telefono', error)
    })
}

export const listenerMotivo = () => {
    const inputMotivo = document.querySelector('#input-motivo')
    let tocado = false

    inputMotivo.addEventListener('blur', () => {
        tocado = true
        const error = validarMotivo(inputMotivo.value)
        mostrarErrores('input-motivo', error)
    })

    inputMotivo.addEventListener('change', () => {
        if (tocado === true) {
            const error = validarMotivo(inputMotivo.value)
            mostrarErrores('input-motivo', error)
        }
    })
}

export const listenerMensaje = () => {
    const inputMensaje = document.querySelector('#input-mensaje')
    const contador = document.querySelector('#contador-caracteres')
    let tocado = false

    inputMensaje.addEventListener('blur', () => {
        tocado = true
        const error = validarMensaje(inputMensaje.value, inputMensaje.minLength, inputMensaje.maxLength)
        mostrarErrores('input-mensaje', error)
    })

    inputMensaje.addEventListener('input', () => {
        contador.textContent = `${inputMensaje.value.length} / ${inputMensaje.maxLength} caracteres`

        if (tocado === true) {
            const error = validarMensaje(inputMensaje.value, inputMensaje.minLength, inputMensaje.maxLength)
            mostrarErrores('input-mensaje', error)
        }
    })
}

export const listenerLoginNombre = () => {
    const inputLoginNombre = document.querySelector('#login-nombre')
    if (!inputLoginNombre) return
    let tocado = false

    inputLoginNombre.addEventListener('blur', () => {
        tocado = true
        const error = validarNombre(inputLoginNombre.value)
        mostrarErrores('login-nombre', error)
    })

    inputLoginNombre.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarNombre(inputLoginNombre.value)
            mostrarErrores('login-nombre', error)
        }
    })
}

export const listenerLoginCorreo = () => {
    const inputLoginEmail = document.querySelector('#login-email')
    if (!inputLoginEmail) return
    let tocado = false

    inputLoginEmail.addEventListener('blur', () => {
        tocado = true
        const error = validarCorreo(inputLoginEmail.value)
        mostrarErrores('login-email', error)
    })

    inputLoginEmail.addEventListener('input', () => {
        if (tocado === true) {
            const error = validarCorreo(inputLoginEmail.value)
            mostrarErrores('login-email', error)
        }
    })
}