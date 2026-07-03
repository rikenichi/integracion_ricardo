import { describe, it, expect } from 'vitest'
import { obtenerEnriquecimiento, enriquecerProducto, nombreEnriquecido } from '../catalogoEnriquecido'

describe('obtenerEnriquecimiento — mapeo SKU → datos reales', () => {
  it('devuelve datos para SKU-TEST-1 (Paracetamol 500mg)', () => {
    const datos = obtenerEnriquecimiento('SKU-TEST-1')
    expect(datos).not.toBeNull()
    expect(datos.nombre).toBe('Paracetamol')
    expect(datos.dosis).toBe('500mg')
  })

  it('es insensible a mayúsculas en el SKU', () => {
    expect(obtenerEnriquecimiento('sku-test-1')).not.toBeNull()
    expect(obtenerEnriquecimiento('Sku-Test-1')).not.toBeNull()
  })

  it('devuelve null para SKU inexistente', () => {
    expect(obtenerEnriquecimiento('SKU-INEXISTENTE')).toBeNull()
  })

  it('devuelve null para SKU vacío', () => {
    expect(obtenerEnriquecimiento('')).toBeNull()
    expect(obtenerEnriquecimiento(null)).toBeNull()
    expect(obtenerEnriquecimiento(undefined)).toBeNull()
  })

  it('devuelve datos para SKU-TEST-9 (Zinc Picolinato, bienestar)', () => {
    const datos = obtenerEnriquecimiento('SKU-TEST-9')
    expect(datos).not.toBeNull()
    expect(datos.nombre).toBe('Zinc Picolinato')
    expect(datos.tipo).toContain('Bienestar')
  })
})

describe('enriquecerProducto — aplicación del mapeo sobre un objeto producto', () => {
  it('enriquece un producto con SKU conocido', () => {
    const producto = { id: 1, codigo: 'SKU-TEST-1', nombre: 'Producto generico' }
    const enriquecido = enriquecerProducto(producto)
    expect(enriquecido.nombre).toBe('Paracetamol 500mg')
    expect(enriquecido.descripcion).toBeTruthy()
    expect(enriquecido.tipo_producto).toContain('Medicamento')
  })

  it('conserva todos los campos originales del producto', () => {
    const producto = { id: 42, codigo: 'SKU-TEST-2', precio_b2c: 3500, stock_disponible: 10 }
    const enriquecido = enriquecerProducto(producto)
    expect(enriquecido.id).toBe(42)
    expect(enriquecido.precio_b2c).toBe(3500)
    expect(enriquecido.stock_disponible).toBe(10)
  })

  it('devuelve el producto sin cambios si el SKU no tiene mapeo', () => {
    const producto = { id: 99, codigo: 'SKU-REAL-001', nombre: 'Producto real del backend' }
    const resultado = enriquecerProducto(producto)
    expect(resultado).toEqual(producto)
  })

  it('devuelve el producto sin cambios si no tiene codigo ni sku', () => {
    const producto = { id: 5, nombre: 'Sin código asignado' }
    const resultado = enriquecerProducto(producto)
    expect(resultado.nombre).toBe('Sin código asignado')
  })

  it('lee el sku como alternativa a codigo', () => {
    const producto = { id: 2, sku: 'SKU-TEST-8', nombre: 'Jeringas genéricas' }
    const enriquecido = enriquecerProducto(producto)
    expect(enriquecido.nombre).toBe('Jeringas 5ml')
  })

  it('dosis es null para productos que no tienen dosis definida', () => {
    const producto = { codigo: 'SKU-TEST-5' } // Termómetro digital
    const enriquecido = enriquecerProducto(producto)
    expect(enriquecido.dosis).toBeNull()
  })
})

describe('nombreEnriquecido — helper para tablas que solo necesitan el nombre', () => {
  it('devuelve nombre con dosis para SKU con dosis', () => {
    expect(nombreEnriquecido('SKU-TEST-1', 'fallback')).toBe('Paracetamol 500mg')
  })

  it('devuelve nombre sin dosis para SKU sin dosis', () => {
    expect(nombreEnriquecido('SKU-TEST-5', 'fallback')).toBe('Termómetro digital')
  })

  it('devuelve nombreOriginal si el SKU no existe en el mapeo', () => {
    expect(nombreEnriquecido('SKU-DESCONOCIDO', 'Nombre original')).toBe('Nombre original')
  })

  it('devuelve cadena vacía como fallback si no hay nombre original', () => {
    expect(nombreEnriquecido('SKU-DESCONOCIDO')).toBe('')
  })
})
