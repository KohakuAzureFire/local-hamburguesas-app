// Pruebas sobre los módulos de reglas public/shared/*-rules.js. La aplicación
// publicada NO importa estos módulos: sus casos se conservan porque
// se comportan igual que el código de main (ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md).
import { describe, expect, it } from 'vitest';
import {
  avanzarProducto,
  iniciarPreparacionGeneral,
  puedeIniciarPreparacionGeneral,
  siguienteEstadoProducto
} from '../../public/shared/cocina-rules.js';

describe('HU-09 Actualizar estado de productos · reglas replicadas', () => {
  it('CP-HU09-01 · CA01 · Aplica ciclo completo a productos con preparación', () => {
    const producto = { tipo: 'Con preparación', estado: 'Pendiente' };
    expect(siguienteEstadoProducto(producto)).toBe('En preparación');
    expect(siguienteEstadoProducto({ ...producto, estado: 'En preparación' })).toBe('Listo');
  });

  it('CP-HU09-02 · CA01 · Envía servicios inmediatos directamente a Listo', () => {
    expect(siguienteEstadoProducto({ tipo: 'Servicio inmediato', estado: 'Pendiente' })).toBe('Listo');
  });

  it('CP-HU09-03 · CA02 · Impide saltar o retroceder estados', () => {
    expect(siguienteEstadoProducto({ tipo: 'Con preparación', estado: 'Listo' })).toBeNull();
    expect(() => avanzarProducto({ tipo: 'Con preparación', estado: 'Listo' })).toThrow('no puede avanzar');
  });

  it('CP-HU09-04 · CA04 · Habilita acción general solo al inicio', () => {
    expect(puedeIniciarPreparacionGeneral([{ tipo: 'Con preparación', estado: 'Pendiente' }])).toBe(true);
    expect(puedeIniciarPreparacionGeneral([{ tipo: 'Con preparación', estado: 'En preparación' }])).toBe(false);
  });

  it('CP-HU09-05 · CA04 · Inicia preparados sin afectar servicios inmediatos', () => {
    const resultado = iniciarPreparacionGeneral([
      { id: 'p1', tipo: 'Con preparación', estado: 'Pendiente' },
      { id: 'p2', tipo: 'Servicio inmediato', estado: 'Pendiente' }
    ]);
    expect(resultado.productos.map((p) => p.estado)).toEqual(['En preparación', 'Pendiente']);
    expect(resultado.estadoGeneral).toBe('En preparación');
  });

  it('CP-HU09-06 · CA09 · Mantiene un producto listo sin retroceso', () => {
    expect(siguienteEstadoProducto({ tipo: 'Servicio inmediato', estado: 'Listo' })).toBeNull();
  });
});
