import { describe, it, expect } from 'vitest'
import { puedeComprar, obtenerRolCompra, razonNoCompra, MENSAJE_FLUJO_SOLO_CLIENTES } from '../permisos'

describe('obtenerRolCompra — lectura de rol desde objeto usuario', () => {
  it('lee el rol desde usuario.rol', () => {
    expect(obtenerRolCompra({ rol: 'cliente_b2c' })).toBe('cliente')
  })

  it('lee el rol desde usuario.role (alias inglés)', () => {
    expect(obtenerRolCompra({ role: 'cliente_b2b' })).toBe('cliente')
  })

  it('tipo_usuario B2B solo no otorga permiso de compra; se necesita rol cliente_b2b', () => {
    // tipo_usuario:'B2B' es para lógica de precio, no de permiso.
    // El permiso requiere rol:'cliente_b2b' explícito.
    expect(puedeComprar({ tipo_usuario: 'B2B' })).toBe(false)
    expect(puedeComprar({ rol: 'cliente_b2b' })).toBe(true)
  })

  it('lee el rol desde usuario.datos.rol (perfil anidado)', () => {
    expect(obtenerRolCompra({ datos: { rol: 'analista' } })).toBe('analista')
  })

  it('acepta string directo de rol', () => {
    expect(obtenerRolCompra('operador')).toBe('operador')
  })

  it('devuelve cadena vacía para null', () => {
    expect(obtenerRolCompra(null)).toBe('')
  })
})

describe('puedeComprar — roles que SÍ pueden comprar', () => {
  it('cliente_b2c puede comprar', () => {
    expect(puedeComprar({ rol: 'cliente_b2c' })).toBe(true)
  })

  it('cliente_b2b puede comprar', () => {
    expect(puedeComprar({ rol: 'cliente_b2b' })).toBe(true)
  })

  it('cliente puede comprar', () => {
    expect(puedeComprar({ rol: 'cliente' })).toBe(true)
  })

  it('visitante sin sesión (null) puede navegar', () => {
    expect(puedeComprar(null)).toBe(true)
  })
})

describe('puedeComprar — roles que NO pueden comprar', () => {
  it('admin NO puede comprar', () => {
    expect(puedeComprar({ rol: 'admin' })).toBe(false)
  })

  it('analista NO puede comprar', () => {
    expect(puedeComprar({ rol: 'analista' })).toBe(false)
  })

  it('operador NO puede comprar', () => {
    expect(puedeComprar({ rol: 'operador' })).toBe(false)
  })

  it('ejecutivo NO puede comprar', () => {
    expect(puedeComprar({ rol: 'ejecutivo' })).toBe(false)
  })

  it('trabajador NO puede comprar', () => {
    expect(puedeComprar({ rol: 'trabajador' })).toBe(false)
  })
})

describe('razonNoCompra — mensajes explicativos por rol', () => {
  it('analista recibe mensaje específico de su rol', () => {
    const msg = razonNoCompra({ rol: 'analista' })
    expect(msg).toContain('Analista')
    expect(msg).toContain('reportes')
  })

  it('operador recibe mensaje específico de su rol', () => {
    const msg = razonNoCompra({ rol: 'operador' })
    expect(msg).toContain('Operador')
    expect(msg).toContain('inventario')
  })

  it('admin recibe el mensaje genérico de flujo solo clientes', () => {
    expect(razonNoCompra({ rol: 'admin' })).toBe(MENSAJE_FLUJO_SOLO_CLIENTES)
  })
})
