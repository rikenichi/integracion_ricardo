import { describe, it, expect } from 'vitest'
import { obtenerGrupo, filtrarPorGrupo, GRUPOS_CATALOGO } from '../gruposCatalogo'

describe('obtenerGrupo — resolución de grupo por ID', () => {
  it('devuelve el grupo medicamentos', () => {
    const grupo = obtenerGrupo('medicamentos')
    expect(grupo).not.toBeNull()
    expect(grupo.label).toBe('Medicamentos')
  })

  it('devuelve el grupo insumos', () => {
    const grupo = obtenerGrupo('insumos')
    expect(grupo).not.toBeNull()
    expect(grupo.label).toBe('Insumos médicos')
  })

  it('devuelve el grupo bienestar', () => {
    const grupo = obtenerGrupo('bienestar')
    expect(grupo).not.toBeNull()
    expect(grupo.label).toBe('Bienestar')
  })

  it('devuelve null para un grupo inexistente', () => {
    expect(obtenerGrupo('suplementos')).toBeNull()
    expect(obtenerGrupo('')).toBeNull()
    expect(obtenerGrupo(undefined)).toBeNull()
  })

  it('los tres grupos tienen arreglo de categorías no vacío', () => {
    for (const grupo of Object.values(GRUPOS_CATALOGO)) {
      expect(Array.isArray(grupo.categorias)).toBe(true)
      expect(grupo.categorias.length).toBeGreaterThan(0)
    }
  })
})

const PRODUCTOS_MOCK = [
  { id: 1, nombre: 'Paracetamol 500mg', categoria_nombre: 'categoria_test_1' },
  { id: 2, nombre: 'Ibuprofeno 400mg',  categoria_nombre: 'categoria_test_2' },
  { id: 3, nombre: 'Jeringas 5ml',      categoria_nombre: 'categoria_test_5' },
  { id: 4, nombre: 'Gasas estériles',   categoria_nombre: 'categoria_test_6' },
  { id: 5, nombre: 'Zinc Picolinato',   categoria_nombre: 'categoria_test_9' },
  { id: 6, nombre: 'Omega 3',           categoria_nombre: 'categoria_test_10' },
]

describe('filtrarPorGrupo — filtro por grupo de catálogo', () => {
  it('filtra solo medicamentos (categoria_test_1 a _4)', () => {
    const resultado = filtrarPorGrupo(PRODUCTOS_MOCK, 'medicamentos')
    expect(resultado).toHaveLength(2)
    expect(resultado.map(p => p.id)).toEqual(expect.arrayContaining([1, 2]))
  })

  it('filtra solo insumos (categoria_test_5 a _8)', () => {
    const resultado = filtrarPorGrupo(PRODUCTOS_MOCK, 'insumos')
    expect(resultado).toHaveLength(2)
    expect(resultado.map(p => p.id)).toEqual(expect.arrayContaining([3, 4]))
  })

  it('filtra solo bienestar (categoria_test_9 a _10)', () => {
    const resultado = filtrarPorGrupo(PRODUCTOS_MOCK, 'bienestar')
    expect(resultado).toHaveLength(2)
    expect(resultado.map(p => p.id)).toEqual(expect.arrayContaining([5, 6]))
  })

  it('devuelve todos los productos para un grupo inexistente', () => {
    const resultado = filtrarPorGrupo(PRODUCTOS_MOCK, 'inexistente')
    expect(resultado).toHaveLength(PRODUCTOS_MOCK.length)
  })

  it('devuelve lista vacía si no hay productos en el grupo', () => {
    const soloMedicamentos = [PRODUCTOS_MOCK[0]]
    const resultado = filtrarPorGrupo(soloMedicamentos, 'bienestar')
    expect(resultado).toHaveLength(0)
  })

  it('es tolerante a mayúsculas en categoria_nombre', () => {
    const productos = [{ id: 7, nombre: 'Medicamento X', categoria_nombre: 'CATEGORIA_TEST_3' }]
    const resultado = filtrarPorGrupo(productos, 'medicamentos')
    expect(resultado).toHaveLength(1)
  })

  it('filtra por categoria_nombre "medicamentos" (nombre real, no test)', () => {
    const productos = [{ id: 8, nombre: 'Fármaco Y', categoria_nombre: 'medicamentos' }]
    const resultado = filtrarPorGrupo(productos, 'medicamentos')
    expect(resultado).toHaveLength(1)
  })

  it('acepta campo categoria como alternativa a categoria_nombre', () => {
    const productos = [{ id: 9, nombre: 'Suplemento Z', categoria: 'bienestar' }]
    const resultado = filtrarPorGrupo(productos, 'bienestar')
    expect(resultado).toHaveLength(1)
  })
})
