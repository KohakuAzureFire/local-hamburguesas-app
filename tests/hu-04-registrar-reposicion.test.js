// HU-04 Registrar reposición
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it } from 'vitest';
import { registrarReposicion } from '../public/shared/db.js';
import {
  cantidadReclamoValida,
  motivoValido,
  puedeRegistrarIncidencia,
  puedeReponerProducto,
  unidadesReclamables
} from '../public/shared/incidencia-rules.js';
import { leer, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-04 Registrar reposición', () => {
  describe('Código de la aplicación', () => {
    const hamburguesa = { id: 'h1', nombre: 'Hamburguesa', precio: 15, tipo: 'Con preparación' };
    const pedidoOriginal = {
      id: 'p-025',
      codigo: '#025',
      estadoGeneral: 'Entregado',
      datosEmisor: { ruc: '20123456789' },
      productos: [{ ...hamburguesa, cantidad: 2, estado: 'Listo' }]
    };

    async function reponerUnaHamburguesa() {
      return registrarReposicion({
        pedidoOriginal: structuredClone(pedidoOriginal),
        productosReemplazo: [{ ...hamburguesa, cantidad: 1 }],
        productosOriginalesAfectados: [{ id: 'h1', cantidad: 1 }],
        motivo: 'Producto en mal estado',
        observacion: '',
        diferenciaTotal: 0
      });
    }

    beforeEach(() => {
      reiniciarFirebaseFalso();
      sembrar('pedidos', 'p-025', pedidoOriginal);
    });

    it('CP-HU04-08 · CA06 y CA07 · Crea un pedido de reposición sin costo, vinculado y Pendiente', async () => {
      const id = await reponerUnaHamburguesa();
      expect(leer('pedidos', id)).toMatchObject({
        esReposicion: true,
        pedidoOrigenId: 'p-025',
        codigo: 'Reposición del pedido #025',
        total: 0,
        modalidadPago: 'Sin costo (S/ 0.00)',
        estadoGeneral: 'Pendiente'
      });
    });

    it('CP-HU04-10 · CA09 · Marca el pedido original sin cambiar su estado general', async () => {
      const id = await reponerUnaHamburguesa();
      const original = leer('pedidos', 'p-025');
      expect(original).toMatchObject({ tieneReposicion: true, estadoGeneral: 'Entregado', reposicionesIds: [id] });
      expect(original.productos[0].unidadesRepuestas).toBe(1);
    });

    it('CP-HU04-09 · CA10 · El pedido de reposición contiene solo los productos de reemplazo', async () => {
      const id = await reponerUnaHamburguesa();
      expect(leer('pedidos', id).productos).toEqual([
        { id: 'h1', nombre: 'Hamburguesa', precio: 15, tipo: 'Con preparación', cantidad: 1, estado: 'Pendiente' }
      ]);
    });
  });

  describe('Reglas replicadas', () => {
    const producto = { id: 'p1', nombre: 'Hamburguesa', cantidad: 3, unidadesRepuestas: 1, unidadesDevueltas: 0 };

    it('CP-HU04-01 · CA01 · Exige pedido entregado', () => {
      expect(puedeRegistrarIncidencia({ estadoGeneral: 'Entregado' })).toBe(true);
      expect(puedeRegistrarIncidencia({ estadoGeneral: 'Listo' })).toBe(false);
    });

    it('CP-HU04-02 · CA01 · Descuenta unidades ya atendidas', () => {
      expect(unidadesReclamables(producto)).toBe(2);
      expect(cantidadReclamoValida(producto, 2)).toBe(true);
      expect(cantidadReclamoValida(producto, 3)).toBe(false);
    });

    it('CP-HU04-07 · CA01 · Rechaza una cantidad de reposición igual a cero', () => {
      expect(cantidadReclamoValida(producto, 1)).toBe(true);
      expect(cantidadReclamoValida(producto, 0)).toBe(false);
    });

    it('CP-HU04-03 · CA02 · Valida motivo fijo y observación para Otro', () => {
      expect(motivoValido('Producto incorrecto')).toBe(true);
      expect(motivoValido('Otro', 'Faltó un ingrediente')).toBe(true);
      expect(motivoValido('Otro', 'Corto')).toBe(false);
    });

    it('CP-HU04-04 · CA02 · Limita la observación a 250 caracteres', () => {
      expect(motivoValido('Producto en mal estado', 'a'.repeat(250))).toBe(true);
      expect(motivoValido('Producto en mal estado', 'a'.repeat(251))).toBe(false);
    });

    it('CP-HU04-05 · CA03 · Permite únicamente el mismo producto disponible', () => {
      expect(puedeReponerProducto(producto, { id: 'p1', disponible: true })).toBe(true);
      expect(puedeReponerProducto(producto, { id: 'p2', nombre: 'Papas', disponible: true })).toBe(false);
    });

    it('CP-HU04-06 · CA04 · Rechaza el producto original no disponible', () => {
      expect(puedeReponerProducto(producto, { id: 'p1', disponible: false })).toBe(false);
    });
  });
});
