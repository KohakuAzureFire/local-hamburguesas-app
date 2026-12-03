// HU-06 Procesar devolución
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it } from 'vitest';
import { procesarDevolucion } from '../public/shared/db.js';
import {
  clasificarNotaCredito,
  validarProcesamientoDevolucion
} from '../public/shared/incidencia-rules.js';
import { leer, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-06 Procesar devolución', () => {
  describe('Código de la aplicación', () => {
    const destinoOriginal = { telefono: '987654321', titular: 'Ana Pérez' };

    beforeEach(() => {
      reiniciarFirebaseFalso();
      sembrar('configuracion', 'negocio', { ruc: '20123456789', correlativoNotaCreditoBoleta: 3, correlativoNotaCreditoFactura: 0 });
      sembrar('pedidos', 'pb', { total: 30, tipoComprobante: 'Boleta', comprobante: 'B001-000010', estadoGeneral: 'Entregado' });
      sembrar('pedidos', 'pf', { total: 30, tipoComprobante: 'Factura', comprobante: 'F001-000002', estadoGeneral: 'Entregado' });
      sembrar('devoluciones', 'd-total', { pedidoId: 'pb', monto: 30, estado: 'Solicitada', modalidad: 'Yape', datosModalidad: destinoOriginal });
      sembrar('devoluciones', 'd-parcial', { pedidoId: 'pf', monto: 15, estado: 'Solicitada', modalidad: 'Yape', datosModalidad: destinoOriginal });
    });

    const archivo = { comprobanteArchivo: 'data:application/pdf;base64,AAAA', comprobanteNombre: 'voucher.pdf', comprobanteTipo: 'application/pdf' };

    it('CP-HU06-07 · CA06 · La solicitud pasa de Solicitada a Procesada con fecha de registro', async () => {
      await procesarDevolucion('d-total', archivo);
      const dev = leer('devoluciones', 'd-total');
      expect(dev.estado).toBe('Procesada');
      expect(dev.fechaProcesado).toEqual({ __serverTimestamp: true });
    });

    it('CP-HU06-11 · CA07 · Registra el canal real corregido y conserva los datos originales de caja', async () => {
      await procesarDevolucion('d-total', { ...archivo, modalidadReal: 'Plin', datosDestinoReal: { telefono: '912345678' } });
      expect(leer('devoluciones', 'd-total')).toMatchObject({
        modalidadEfectiva: 'Plin',
        datosModificadosPorAdmin: true,
        datosModalidadOriginal: destinoOriginal,
        datosModalidad: { telefono: '912345678', titular: 'Ana Pérez' }
      });
    });

    it('CP-HU06-12 · CA08 · El pedido asociado queda como Devolución procesada', async () => {
      await procesarDevolucion('d-total', archivo);
      expect(leer('pedidos', 'pb')).toMatchObject({ estadoDevolucion: 'Procesada', notaCreditoNumero: 'BC01-00000004' });
    });

    it('CP-HU06-10 · CA10 · Una devolución procesada no puede procesarse otra vez', async () => {
      await procesarDevolucion('d-total', archivo);
      await expect(procesarDevolucion('d-total', archivo)).rejects.toThrow('ya fue procesada');
    });

    it('CP-HU06-08 · CA11 · Devolución total de boleta genera nota de crédito BC01 con código 06', async () => {
      const { numeroNotaCredito } = await procesarDevolucion('d-total', archivo);
      expect(numeroNotaCredito).toBe('BC01-00000004');
      expect(leer('devoluciones', 'd-total')).toMatchObject({ codigoTipoNotaCredito: '06', tipoComprobanteModificado: 'Boleta' });
    });

    it('CP-HU06-09 · CA11 · Devolución parcial de factura genera nota de crédito FC01 con código 07', async () => {
      const { numeroNotaCredito } = await procesarDevolucion('d-parcial', archivo);
      expect(numeroNotaCredito).toBe('FC01-00000001');
      expect(leer('devoluciones', 'd-parcial')).toMatchObject({ codigoTipoNotaCredito: '07', tipoComprobanteModificado: 'Factura' });
    });
  });

  describe('Reglas replicadas', () => {
    const destino = { telefono: '987654321', titular: 'Cliente' };

    it('CP-HU06-01 · CA03 · Acepta comprobante adjunto y destino válido', () => {
      const resultado = validarProcesamientoDevolucion({ estado: 'Solicitada', comprobanteArchivo: 'voucher.pdf', modalidad: 'Yape', destino });
      expect(resultado).toEqual({ valido: true, errores: [] });
    });

    it('CP-HU06-02 · CA04 · Rechaza procesamiento sin comprobante', () => {
      const resultado = validarProcesamientoDevolucion({ estado: 'Solicitada', modalidad: 'Yape', destino });
      expect(resultado.errores).toContain('COMPROBANTE_OBLIGATORIO');
    });

    it('CP-HU06-03 · CA07 · Valida el destino corregido', () => {
      const resultado = validarProcesamientoDevolucion({ estado: 'Solicitada', comprobanteArchivo: 'voucher.png', modalidad: 'Transferencia', destino: { cuenta: '123', titular: 'Cliente' } });
      expect(resultado.errores).toContain('DESTINO_INVALIDO');
    });

    it('CP-HU06-04 · CA10 · Impide reprocesar una devolución', () => {
      const resultado = validarProcesamientoDevolucion({ estado: 'Procesada', comprobanteArchivo: 'voucher.pdf', modalidad: 'Yape', destino });
      expect(resultado.errores).toContain('YA_PROCESADA');
    });

    it('CP-HU06-05 · CA11 · Clasifica devolución total con código 06', () => {
      expect(clasificarNotaCredito(30, 30)).toMatchObject({ codigo: '06', esTotal: true });
    });

    it('CP-HU06-06 · CA11 · Clasifica devolución parcial con código 07', () => {
      expect(clasificarNotaCredito(30, 15)).toMatchObject({ codigo: '07', esTotal: false });
    });
  });
});
