// HU-12 Consultar ganancias e incidencias
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it } from 'vitest';
import {
  calcularResumenVentas,
  rangoFechasValido,
  resumenMotivos
} from '../public/shared/admin-rules.js';
import { getDevolucionesRango, getPedidosRango } from '../public/shared/db.js';
import { marcaTiempo, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-12 Consultar ganancias e incidencias', () => {
  describe('Código de la aplicación', () => {
    beforeEach(() => reiniciarFirebaseFalso());

    it('CP-HU12-05 · CA01 · Incluye los días límite y excluye los de fuera del rango', async () => {
      sembrar('pedidos', 'antes', { fechaRegistro: marcaTiempo('2026-10-31T23:59:00') });
      sembrar('pedidos', 'inicio', { fechaRegistro: marcaTiempo('2026-11-01T00:00:00') });
      sembrar('pedidos', 'fin', { fechaRegistro: marcaTiempo('2026-11-30T23:59:00') });
      sembrar('pedidos', 'despues', { fechaRegistro: marcaTiempo('2026-12-01T00:00:00') });
      const ids = (await getPedidosRango('2026-11-01', '2026-11-30')).map((p) => p.id).sort();
      expect(ids).toEqual(['fin', 'inicio']);
    });

    it('CP-HU12-06 · CA07 · Una devolución pagada dentro del rango se incluye aunque se haya solicitado antes', async () => {
      sembrar('devoluciones', 'pagada-en-nov', { estado: 'Procesada', fechaSolicitud: marcaTiempo('2026-10-20T10:00:00'), fechaProcesado: marcaTiempo('2026-11-05T10:00:00') });
      sembrar('devoluciones', 'toda-en-oct', { estado: 'Procesada', fechaSolicitud: marcaTiempo('2026-10-20T10:00:00'), fechaProcesado: marcaTiempo('2026-10-25T10:00:00') });
      const ids = (await getDevolucionesRango('2026-11-01', '2026-11-30')).map((d) => d.id);
      expect(ids).toEqual(['pagada-en-nov']);
    });
  });

  describe('Reglas replicadas', () => {
    const pedidos = [
      { total: 30, modalidadPago: 'Efectivo', productos: [{ id: 'p1', nombre: 'Hamburguesa', cantidad: 2, precio: 15 }] },
      { total: 20, modalidadPago: 'Híbrido', pagoHibridoYape: 10, pagoHibridoPlin: 10, productos: [{ id: 'p2', nombre: 'Papas', cantidad: 2, precio: 10 }] },
      { total: 0, modalidadPago: 'Sin costo (S/ 0.00)', esReposicion: true, productos: [{ id: 'p1', nombre: 'Hamburguesa', cantidad: 1, precio: 15 }] }
    ];

    it('CP-HU12-01 · CA01 · Valida rangos cronológicos', () => {
      expect(rangoFechasValido('2026-11-01', '2026-11-27')).toBe(true);
      expect(rangoFechasValido('2026-11-27', '2026-11-01')).toBe(false);
    });

    it('CP-HU12-02 · CA04 y CA05 · Calcula ventas y modalidades, excluyendo el costo de reposición', () => {
      const resumen = calcularResumenVentas(pedidos);
      expect(resumen.ventasBrutas).toBe(50);
      expect(resumen.pagos).toMatchObject({ Efectivo: 30, Yape: 10, Plin: 10, Transferencia: 0 });
    });

    it('CP-HU12-04 · CA11 · Resume la cantidad de incidencias por motivo', () => {
      expect(resumenMotivos([{ motivo: 'Producto incorrecto' }, { motivo: 'Producto incorrecto' }, { motivo: 'Otro' }])).toEqual({ 'Producto incorrecto': 2, Otro: 1 });
    });
  });
});
