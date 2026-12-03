// HU-07 Gestionar disponibilidad de productos
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
import { beforeEach, describe, expect, it } from 'vitest';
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
});
