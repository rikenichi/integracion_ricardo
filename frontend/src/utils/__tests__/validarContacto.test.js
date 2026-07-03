import { describe, it, expect } from 'vitest'
import { validarFormularioContacto } from '../validarContacto'

const FORM_VALIDO = {
  nombre: 'Ricardo',
  apellido: 'Aravena',
  email: 'ricardo@medistock.cl',
  telefono: '+56 9 1234 5678',
  mensaje: 'Necesito cotizar insumos para clínica.',
  aceptaPolitica: true,
}

describe('validarFormularioContacto — formulario válido', () => {
  it('no devuelve errores con datos correctos', () => {
    const errs = validarFormularioContacto(FORM_VALIDO)
    expect(Object.keys(errs)).toHaveLength(0)
  })

  it('teléfono vacío no genera error (es opcional)', () => {
    const form = { ...FORM_VALIDO, telefono: '' }
    const errs = validarFormularioContacto(form)
    expect(errs.telefono).toBeUndefined()
  })
})

describe('validarFormularioContacto — campos obligatorios vacíos', () => {
  it('nombre vacío genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, nombre: '' })
    expect(errs.nombre).toBeTruthy()
  })

  it('nombre solo espacios genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, nombre: '   ' })
    expect(errs.nombre).toBeTruthy()
  })

  it('apellido vacío genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, apellido: '' })
    expect(errs.apellido).toBeTruthy()
  })

  it('email vacío genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, email: '' })
    expect(errs.email).toBeTruthy()
  })

  it('mensaje vacío genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, mensaje: '' })
    expect(errs.mensaje).toBeTruthy()
  })

  it('política no aceptada genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, aceptaPolitica: false })
    expect(errs.aceptaPolitica).toBeTruthy()
  })
})

describe('validarFormularioContacto — validación de email', () => {
  it('email sin @ es inválido', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, email: 'ricardoATmedistock.cl' })
    expect(errs.email).toBeTruthy()
  })

  it('email sin dominio es inválido', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, email: 'ricardo@' })
    expect(errs.email).toBeTruthy()
  })

  it('email sin extensión de dominio es inválido', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, email: 'ricardo@medistock' })
    expect(errs.email).toBeTruthy()
  })

  it('email bien formado es válido', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, email: 'b2b@hospital.cl' })
    expect(errs.email).toBeUndefined()
  })
})

describe('validarFormularioContacto — validación de teléfono', () => {
  it('teléfono demasiado corto genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, telefono: '123' })
    expect(errs.telefono).toBeTruthy()
  })

  it('teléfono con letras genera error', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, telefono: 'novecientos' })
    expect(errs.telefono).toBeTruthy()
  })

  it('teléfono con formato +56 es válido', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, telefono: '+56 2 2222 1111' })
    expect(errs.telefono).toBeUndefined()
  })
})

describe('validarFormularioContacto — validación de mensaje', () => {
  it('mensaje de 9 caracteres es demasiado corto', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, mensaje: '123456789' })
    expect(errs.mensaje).toBeTruthy()
  })

  it('mensaje de exactamente 10 caracteres es válido', () => {
    const errs = validarFormularioContacto({ ...FORM_VALIDO, mensaje: '1234567890' })
    expect(errs.mensaje).toBeUndefined()
  })
})
