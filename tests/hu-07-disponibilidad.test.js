// HU-07 Gestionar disponibilidad de productos
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it } from 'vitest';
import { alternarDisponibilidad } from '../public/shared/cocina-rules.js';
import { updateProductoDisponibilidad } from '../public/shared/db.js';
import { leer, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-07 Gestionar disponibilidad de productos', () => {
  describe('Código de la aplicación', () => {
    const producto = { nombre: 'Hamburguesa', precio: 15, tipo: 'Con preparación', disponible: true };
    const pedidoEnCurso = { estadoGeneral: 'En preparación', productos: [{ id: 'h1', nombre: 'Hamburguesa', cantidad: 1, estado: 'En preparación' }] };

    beforeEach(() => {
      reiniciarFirebaseFalso();
      sembrar('productos', 'h1', producto);
      sembrar('pedidos', 'p1', pedidoEnCurso);
    });

    it('CP-HU07-03 · CA02 · Cambia solo la disponibilidad', async () => {
      await updateProductoDisponibilidad('h1', false);
      expect(leer('productos', 'h1')).toEqual({ ...producto, disponible: false });
      await updateProductoDisponibilidad('h1', true);
      expect(leer('productos', 'h1')).toEqual(producto);
    });

    it('CP-HU07-04 · CA04 · Marcar No disponible no modifica los pedidos registrados', async () => {
      await updateProductoDisponibilidad('h1', false);
      expect(leer('pedidos', 'p1')).toEqual(pedidoEnCurso);
    });
  });

  describe('Reglas replicadas', () => {
    it('CP-HU07-01 · CA02 · Alterna de disponible a no disponible', () => {
      expect(alternarDisponibilidad({ id: 'p1', disponible: true })).toEqual({ id: 'p1', disponible: false });
    });
  });
});
