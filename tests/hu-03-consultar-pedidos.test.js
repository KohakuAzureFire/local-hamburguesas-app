// HU-03 Consultar pedidos
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  accionesIncidenciaPermitidas,
  calcularEstadoPedido,
  esDelDia,
  filtrarPedidos,
  indicadorIncidencia,
  pedidosRecientes,
  puedeConfirmarEntrega
} from '../public/shared/consulta-pedidos-rules.js';
import { confirmarEntregaPedido, onPedidosDelDia } from '../public/shared/db.js';
import { calculateOrderState } from '../public/shared/utils.js';
import { leer, marcaTiempo, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-03 Consultar pedidos', () => {
  describe('Código de la aplicación', () => {
    beforeEach(() => reiniciarFirebaseFalso());
    afterEach(() => vi.useRealTimers());

    it('CP-HU03-12 · CA03 · Entrega solo los pedidos del día actual', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2026-11-27T12:00:00'));
      sembrar('pedidos', 'hoy', { fechaRegistro: marcaTiempo('2026-11-27T08:00:00') });
      sembrar('pedidos', 'ayer', { fechaRegistro: marcaTiempo('2026-11-26T23:00:00') });
      let recibidos = [];
      onPedidosDelDia((pedidos) => { recibidos = pedidos; });
      expect(recibidos.map((p) => p.id)).toEqual(['hoy']);
    });

    it('CP-HU03-11 · CA05 · Calcula el estado general', () => {
      expect(calculateOrderState([{ estado: 'Pendiente' }, { estado: 'Pendiente' }])).toBe('Pendiente');
      expect(calculateOrderState([{ estado: 'En preparación' }, { estado: 'Pendiente' }])).toBe('En preparación');
      expect(calculateOrderState([{ estado: 'Listo' }, { estado: 'Pendiente' }])).toBe('En preparación');
      expect(calculateOrderState([{ estado: 'Listo' }, { estado: 'Listo' }])).toBe('Listo');
    });

    it('CP-HU03-13 · CA08 · Cambia el pedido a Entregado', async () => {
      sembrar('pedidos', 'p1', { estadoGeneral: 'Listo' });
      await confirmarEntregaPedido('p1');
      expect(leer('pedidos', 'p1').estadoGeneral).toBe('Entregado');
    });
  });

  describe('Reglas replicadas', () => {
    it('CP-HU03-01 · CA01 · Devuelve como máximo los diez pedidos más recientes', () => {
      const pedidos = Array.from({ length: 12 }, (_, i) => ({ id: i, fechaRegistro: new Date(2026, 0, 1, 0, i) }));
      expect(pedidosRecientes(pedidos)).toHaveLength(10);
      expect(pedidosRecientes(pedidos)[0].id).toBe(11);
    });

    it('CP-HU03-02 · CA02 · Filtra por comprobante o código', () => {
      const pedidos = [{ codigo: '#A01', comprobante: 'B001-000001' }, { codigo: '#A02', comprobante: 'F001-000002' }];
      expect(filtrarPedidos(pedidos, 'F001')).toEqual([pedidos[1]]);
      expect(filtrarPedidos(pedidos, '#A01')).toEqual([pedidos[0]]);
    });

    it('CP-HU03-03 · CA03 · Distingue pedidos del día actual', () => {
      const hoy = new Date(2026, 10, 27, 12);
      expect(esDelDia(new Date(2026, 10, 27, 8), hoy)).toBe(true);
      expect(esDelDia(new Date(2026, 10, 26, 23), hoy)).toBe(false);
    });

    it('CP-HU03-04 · CA05 · Calcula los estados generales', () => {
      expect(calcularEstadoPedido([{ estado: 'Pendiente' }])).toBe('Pendiente');
      expect(calcularEstadoPedido([{ estado: 'En preparación' }, { estado: 'Pendiente' }])).toBe('En preparación');
      expect(calcularEstadoPedido([{ estado: 'Listo' }, { estado: 'Listo' }])).toBe('Listo');
    });

    it('CP-HU03-05 · CA06 y CA08 · Solo permite entregar un pedido listo', () => {
      expect(puedeConfirmarEntrega({ estadoGeneral: 'Listo' })).toBe(true);
      expect(puedeConfirmarEntrega({ estadoGeneral: 'En preparación' })).toBe(false);
    });

    it('CP-HU03-06 · CA10 · Prioriza el indicador de devolución procesada', () => {
      expect(indicadorIncidencia({ estadoDevolucion: 'Procesada', tieneReposicion: true })).toBe('Devolución procesada');
      expect(indicadorIncidencia({ tieneReposicion: true })).toBe('Con reposición');
    });

    it('CP-HU03-07 · CA11 · Solo habilita incidencias en pedidos entregados', () => {
      expect(accionesIncidenciaPermitidas({ estadoGeneral: 'Listo' })).toEqual([]);
      expect(accionesIncidenciaPermitidas({ estadoGeneral: 'Entregado' })).toEqual(['reposicion', 'devolucion']);
    });

    it('CP-HU03-08 · CA11 · Impide una segunda reposición', () => {
      expect(accionesIncidenciaPermitidas({ estadoGeneral: 'Entregado', esReposicion: true })).toEqual(['devolucion']);
    });

    it('CP-HU03-09 · CA12 · Conserva el estado entregado al mostrar una incidencia', () => {
      const pedido = { estadoGeneral: 'Entregado', tieneReposicion: true };
      expect(indicadorIncidencia(pedido)).toBe('Con reposición');
      expect(pedido.estadoGeneral).toBe('Entregado');
    });

    it('CP-HU03-10 · CA15 · Cierra las acciones después de una solución inicial', () => {
      expect(accionesIncidenciaPermitidas({ estadoGeneral: 'Entregado', tieneDevolucion: true })).toEqual([]);
      expect(accionesIncidenciaPermitidas({ estadoGeneral: 'Entregado', tieneReposicion: true })).toEqual([]);
    });
  });
});
