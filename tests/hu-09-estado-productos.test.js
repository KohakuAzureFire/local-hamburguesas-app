// HU-09 Actualizar estado de productos
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { describe, expect, it } from 'vitest';
import {
  avanzarProducto,
  iniciarPreparacionGeneral,
  puedeIniciarPreparacionGeneral,
  siguienteEstadoProducto
} from '../public/shared/cocina-rules.js';
import { calculateOrderState } from '../public/shared/utils.js';

describe('HU-09 Actualizar estado de productos', () => {
  describe('Código de la aplicación', () => {
    it('CP-HU09-07 · CA06 · El estado general se recalcula al cambiar el estado de un producto', () => {
      const pedido = [
        { tipo: 'Servicio inmediato', estado: 'Pendiente' },
        { tipo: 'Con preparación', estado: 'Pendiente' }
      ];
      expect(calculateOrderState(pedido)).toBe('Pendiente');
      pedido[0].estado = 'Listo';
      expect(calculateOrderState(pedido)).toBe('En preparación');
      pedido[1].estado = 'Listo';
      expect(calculateOrderState(pedido)).toBe('Listo');
    });
  });

  describe('Reglas replicadas', () => {
    it('CP-HU09-01 · CA01 · Aplica ciclo completo a productos con preparación', () => {
      const producto = { tipo: 'Con preparación', estado: 'Pendiente' };
      expect(siguienteEstadoProducto(producto)).toBe('En preparación');
      expect(siguienteEstadoProducto({ ...producto, estado: 'En preparación' })).toBe('Listo');
    });

    it('CP-HU09-02 · CA01 · Envía servicios inmediatos directamente a Listo', () => {
      expect(siguienteEstadoProducto({ tipo: 'Servicio inmediato', estado: 'Pendiente' })).toBe('Listo');
    });

    it('CP-HU09-03 · CA02 · Avanza un estado a la vez y no sale de Listo', () => {
      expect(avanzarProducto({ tipo: 'Con preparación', estado: 'Pendiente' }).estado).toBe('En preparación');
      expect(avanzarProducto({ tipo: 'Con preparación', estado: 'En preparación' }).estado).toBe('Listo');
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
});
