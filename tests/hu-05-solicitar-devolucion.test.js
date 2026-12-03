// HU-05 Solicitar devolución
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it } from 'vitest';
import { solicitarDevolucion } from '../public/shared/db.js';
import {
  calcularMontoDevolucion,
  cantidadReclamoValida,
  cciValido,
  cuentaBancariaValida,
  telefonoPeruanoValido,
  validarDestinoDevolucion,
  validarSolicitudDevolucion
} from '../public/shared/incidencia-rules.js';
import { leer, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-05 Solicitar devolución', () => {
  describe('Código de la aplicación', () => {
    const pedido = {
      id: 'p-030',
      codigo: '#030',
      estadoGeneral: 'Entregado',
      productos: [{ id: 'h1', nombre: 'Hamburguesa', precio: 15, cantidad: 2, estado: 'Listo' }]
    };

    function datosSolicitud(pedidoOriginal) {
      return {
        pedidoOriginal,
        productosAfectados: [{ id: 'h1', nombre: 'Hamburguesa', precio: 15, cantidad: 1 }],
        motivo: 'Producto incorrecto',
        observacion: '',
        montoTotal: 15,
        modalidad: 'Yape',
        datosModalidad: { telefono: '987654321', titular: 'Ana Pérez' },
        datosContacto: { nombre: 'Ana Pérez', telefono: '987654321' }
      };
    }

    beforeEach(() => {
      reiniciarFirebaseFalso();
      sembrar('pedidos', 'p-030', pedido);
    });

    it('CP-HU05-08 · CA07 · Registra la solicitud vinculada en estado Solicitada', async () => {
      const id = await solicitarDevolucion(datosSolicitud(structuredClone(pedido)));
      expect(leer('devoluciones', id)).toMatchObject({
        pedidoId: 'p-030',
        estado: 'Solicitada',
        motivo: 'Producto incorrecto',
        monto: 15,
        modalidad: 'Yape',
        datosContacto: { nombre: 'Ana Pérez', telefono: '987654321' }
      });
    });

    it('CP-HU05-09 · CA08 · Marca el pedido como Devolución solicitada sin cambiar su estado general', async () => {
      await solicitarDevolucion(datosSolicitud(structuredClone(pedido)));
      const actualizado = leer('pedidos', 'p-030');
      expect(actualizado).toMatchObject({ tieneDevolucion: true, estadoDevolucion: 'Solicitada', estadoGeneral: 'Entregado' });
      expect(actualizado.productos[0].unidadesDevueltas).toBe(1);
    });

    it('CP-HU05-10 · CA10 · Una devolución sobre una reposición también cierra el pedido original', async () => {
      const reposicion = { id: 'r-1', codigo: 'Reposición del pedido #030', esReposicion: true, pedidoOrigenId: 'p-030', estadoGeneral: 'Entregado', productos: [{ id: 'h1', cantidad: 1 }] };
      sembrar('pedidos', 'r-1', reposicion);
      const id = await solicitarDevolucion(datosSolicitud(structuredClone(reposicion)));
      expect(leer('devoluciones', id)).toMatchObject({ esDevolucionDeReposicion: true, pedidoOrigenId: 'p-030' });
      expect(leer('pedidos', 'p-030')).toMatchObject({ tieneDevolucion: true, estadoDevolucion: 'Solicitada' });
    });
  });

  describe('Reglas replicadas', () => {
    const pedido = { estadoGeneral: 'Entregado' };
    const productos = [{ id: 'p1', cantidad: 1 }];
    const contacto = { nombre: 'Cliente Prueba', telefono: '987654321' };

    it('CP-HU05-01 · CA01 · Limita la cantidad a las unidades reclamables', () => {
      const producto = { cantidad: 2, unidadesRepuestas: 1, unidadesDevueltas: 0 };
      expect(cantidadReclamoValida(producto, 1)).toBe(true);
      expect(cantidadReclamoValida(producto, 2)).toBe(false);
    });

    it('CP-HU05-02 · CA03 · Calcula automáticamente el monto', () => {
      expect(calcularMontoDevolucion([{ precio: 15, cantidad: 2 }, { precio: 5, cantidad: 1 }])).toBe(35);
    });

    it('CP-HU05-03 · CA04 · Rechaza modalidades distintas de Yape, Plin o Transferencia', () => {
      expect(validarDestinoDevolucion({ modalidad: 'Efectivo', titular: 'Cliente', telefono: '987654321' })).toBe(false);
    });

    it('CP-HU05-04 · CA05 · Valida teléfono de billetera', () => {
      expect(telefonoPeruanoValido('987654321')).toBe(true);
      expect(telefonoPeruanoValido('887654321')).toBe(false);
      expect(validarDestinoDevolucion({ modalidad: 'Yape', telefono: '987654321', titular: 'Cliente' })).toBe(true);
    });

    it('CP-HU05-05 · CA05 · Valida cuenta o CCI para transferencia', () => {
      expect(cuentaBancariaValida('1234567890')).toBe(true);
      expect(cciValido('1'.repeat(20))).toBe(true);
      expect(validarDestinoDevolucion({ modalidad: 'Transferencia', cuenta: '123', titular: 'Cliente' })).toBe(false);
    });

    it('CP-HU05-06 · CA06 · Exige datos de contacto completos', () => {
      const resultado = validarSolicitudDevolucion({ pedido, productos, motivo: 'Producto incorrecto', modalidad: 'Yape', destino: { telefono: '987654321', titular: 'Cliente' }, contacto: { nombre: '', telefono: '123' } });
      expect(resultado.errores).toContain('CONTACTO_INVALIDO');
    });

    it('CP-HU05-07 · CA07 · Acepta una solicitud completa', () => {
      const resultado = validarSolicitudDevolucion({ pedido, productos, motivo: 'Producto incorrecto', modalidad: 'Yape', destino: { telefono: '987654321', titular: 'Cliente' }, contacto });
      expect(resultado).toEqual({ valido: true, errores: [] });
    });
  });
});
