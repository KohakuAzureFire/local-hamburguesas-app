// HU-02 Emitir comprobante de pago
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it } from 'vitest';
import {
  calcularDesgloseFactura,
  crearDatosCliente,
  empresaAptaParaFactura,
  esDniValido,
  esRucValido,
  esTipoComprobanteValido,
  generarNumeroComprobante,
  puedeEmitirBoletaSimple,
  validarEmision
} from '../public/shared/comprobante-rules.js';
import { incrementCorrelativo } from '../public/shared/db.js';
import { numeroALetras } from '../public/shared/utils.js';
import { leer, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-02 Emitir comprobante de pago', () => {
  describe('Código de la aplicación', () => {
    beforeEach(() => {
      reiniciarFirebaseFalso();
      sembrar('configuracion', 'negocio', { correlativoBoleta: 24, correlativoFactura: 7 });
    });

    it('CP-HU02-12 · CA10 · Expresa el importe en letras', () => {
      expect(numeroALetras(118)).toBe('CIENTO DIECIOCHO Y 00/100 SOLES');
      expect(numeroALetras(35.5)).toBe('TREINTA Y CINCO Y 50/100 SOLES');
    });

    it('CP-HU02-11 · CA12 · Genera el siguiente número de cada serie', async () => {
      expect(await incrementCorrelativo('Boleta')).toBe(25);
      expect(await incrementCorrelativo('Factura')).toBe(8);
      expect(leer('configuracion', 'negocio')).toMatchObject({ correlativoBoleta: 25, correlativoFactura: 8 });
    });
  });

  describe('Reglas replicadas', () => {
    it('CP-HU02-01 · CA03 · Acepta exactamente boleta o factura', () => {
      expect(esTipoComprobanteValido('Boleta')).toBe(true);
      expect(esTipoComprobanteValido('Factura')).toBe(true);
      expect(esTipoComprobanteValido('Ticket')).toBe(false);
    });

    it('CP-HU02-02 · CA04 · Valida las dos variantes de boleta', () => {
      expect(validarEmision({ total: 15, tipoComprobante: 'Boleta', tipoBoleta: 'simple' }).valido).toBe(true);
      expect(validarEmision({ total: 15, tipoComprobante: 'Boleta', tipoBoleta: 'con-dni', dni: '12345678', nombre: 'Ana' }).valido).toBe(true);
    });

    it('CP-HU02-03 · CA05 y CA06 · Aplica el límite exacto de S/ 700', () => {
      expect(puedeEmitirBoletaSimple(700)).toBe(true);
      expect(puedeEmitirBoletaSimple(700.01)).toBe(false);
    });

    it('CP-HU02-06 · CA05 · Crea una boleta simple sin datos del cliente', () => {
      expect(crearDatosCliente({ total: 20, tipoComprobante: 'Boleta', tipoBoleta: 'simple' })).toBeNull();
    });

    it('CP-HU02-04 · CA07 · Acepta DNI de ocho dígitos y rechaza formatos inválidos', () => {
      expect(esDniValido('12345678')).toBe(true);
      expect(esDniValido('1234567')).toBe(false);
      expect(esDniValido('1234567A')).toBe(false);
    });

    it('CP-HU02-05 · CA07 · Exige DNI y nombre validados', () => {
      const resultado = validarEmision({ total: 20, tipoComprobante: 'Boleta', tipoBoleta: 'con-dni', dni: '123', nombre: '' });
      expect(resultado.errores).toEqual(expect.arrayContaining(['DNI_INVALIDO', 'NOMBRE_NO_VALIDADO']));
    });

    it('CP-HU02-07 · CA09 · Acepta RUC de once dígitos y empresa activa y habida', () => {
      expect(esRucValido('20123456789')).toBe(true);
      expect(esRucValido('2012345678')).toBe(false);
      expect(empresaAptaParaFactura({ estado: 'ACTIVO', condicion: 'HABIDO' })).toBe(true);
      expect(empresaAptaParaFactura({ estado: 'BAJA', condicion: 'HABIDO' })).toBe(false);
    });

    it('CP-HU02-09 · CA10 · Calcula valor de venta e IGV del 18 por ciento', () => {
      expect(calcularDesgloseFactura(118)).toEqual({ valorVenta: 100, igv: 18, total: 118 });
    });

    it('CP-HU02-10 · CA12 · Genera serie y correlativo automático', () => {
      expect(generarNumeroComprobante('B001', 25)).toBe('B001-000025');
    });
  });
});
