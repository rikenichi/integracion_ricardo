import { describe, it, expect } from 'vitest'
import { resolverImagenProducto } from '../imagenProducto'

const DEFAULT = '/images/productos/default-medico.jpg'

describe('resolverImagenProducto — prioridad imagen_url / imagen', () => {
  it('devuelve imagen_url cuando el producto la tiene', () => {
    const producto = { imagen_url: 'https://cdn.ejemplo.cl/img.jpg', nombre: 'Paracetamol 500' }
    expect(resolverImagenProducto(producto)).toBe('https://cdn.ejemplo.cl/img.jpg')
  })

  it('devuelve imagen cuando no hay imagen_url pero sí imagen', () => {
    const producto = { imagen: '/media/prod/paracetamol.jpg', nombre: 'Paracetamol 500' }
    expect(resolverImagenProducto(producto)).toBe('/media/prod/paracetamol.jpg')
  })

  it('imagen_url tiene prioridad sobre imagen', () => {
    const producto = { imagen_url: '/url.jpg', imagen: '/img.jpg' }
    expect(resolverImagenProducto(producto)).toBe('/url.jpg')
  })
})

describe('resolverImagenProducto — mapeo por nombre', () => {
  it('resuelve Paracetamol 500 mg (con mg)', () => {
    expect(resolverImagenProducto({ nombre: 'Paracetamol 500 mg' }))
      .toBe('/images/productos/paracetamol-500.jpg')
  })

  it('resuelve Paracetamol 500 (sin mg)', () => {
    expect(resolverImagenProducto({ nombre: 'Paracetamol 500' }))
      .toBe('/images/productos/paracetamol-500.jpg')
  })

  it('resuelve Paracetamol 250 mg', () => {
    expect(resolverImagenProducto({ nombre: 'Paracetamol 250 mg' }))
      .toBe('/images/productos/paracetamol-250.jpg')
  })

  it('resuelve Guantes clínicos (con tilde)', () => {
    expect(resolverImagenProducto({ nombre: 'Guantes clínicos' }))
      .toBe('/images/productos/guantes-clinicos.jpg')
  })

  it('resuelve guantes clinicos (sin tilde)', () => {
    expect(resolverImagenProducto({ nombre: 'guantes clinicos talla M' }))
      .toBe('/images/productos/guantes-clinicos.jpg')
  })

  it('resuelve Gasas estériles (con tilde)', () => {
    expect(resolverImagenProducto({ nombre: 'Gasas estériles 10x10' }))
      .toBe('/images/productos/gasas-esteriles.jpg')
  })

  it('resuelve gasas esteriles (sin tilde)', () => {
    expect(resolverImagenProducto({ nombre: 'gasas esteriles' }))
      .toBe('/images/productos/gasas-esteriles.jpg')
  })

  it('es insensible a mayúsculas en el nombre', () => {
    expect(resolverImagenProducto({ nombre: 'PARACETAMOL 500 MG' }))
      .toBe('/images/productos/paracetamol-500.jpg')
  })
})

describe('resolverImagenProducto — fallback al default', () => {
  it('devuelve default si nombre no coincide con ningún patrón', () => {
    expect(resolverImagenProducto({ nombre: 'Ibuprofeno 400 mg' })).toBe(DEFAULT)
  })

  it('devuelve default si el producto no tiene nombre', () => {
    expect(resolverImagenProducto({ nombre: '' })).toBe(DEFAULT)
  })

  it('devuelve default si el producto es null', () => {
    expect(resolverImagenProducto(null)).toBe(DEFAULT)
  })

  it('devuelve default si el producto es undefined', () => {
    expect(resolverImagenProducto(undefined)).toBe(DEFAULT)
  })

  it('devuelve default si el producto es un objeto vacío', () => {
    expect(resolverImagenProducto({})).toBe(DEFAULT)
  })
})
