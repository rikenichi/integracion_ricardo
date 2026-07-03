function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/**
 * Valida el formulario de contacto de MEDISTOCK.
 * Devuelve un objeto con los errores encontrados (vacío si todo es válido).
 */
export function validarFormularioContacto(form) {
  const errs = {}

  if (!form.nombre?.trim()) errs.nombre = 'Ingresa tu nombre.'
  if (!form.apellido?.trim()) errs.apellido = 'Ingresa tu apellido.'

  if (!form.email?.trim()) {
    errs.email = 'Ingresa tu correo electrónico.'
  } else if (!emailValido(form.email)) {
    errs.email = 'El formato del correo no es válido.'
  }

  if (form.telefono && !/^[0-9+()\s-]{6,}$/.test(form.telefono)) {
    errs.telefono = 'Teléfono no válido.'
  }

  if (!form.mensaje?.trim()) {
    errs.mensaje = 'Escribe tu mensaje.'
  } else if (form.mensaje.trim().length < 10) {
    errs.mensaje = 'Tu mensaje debe tener al menos 10 caracteres.'
  }

  if (!form.aceptaPolitica) errs.aceptaPolitica = 'Debes aceptar la política de privacidad.'

  return errs
}
