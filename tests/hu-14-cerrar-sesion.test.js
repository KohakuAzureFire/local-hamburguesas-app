// HU-14 Cerrar sesión
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it } from 'vitest';
import { logout } from '../public/shared/auth.js';
import { estado, reiniciarFirebaseFalso } from './soporte/firebase-falso.js';

describe('HU-14 Cerrar sesión', () => {
  describe('Código de la aplicación', () => {
    beforeEach(() => {
      reiniciarFirebaseFalso();
      sessionStorage.clear();
      window.location.href = '../cajera/registrar-pedido.html';
    });

    it('CP-HU14-03 · CA02 · Cierra la sesión de inmediato y vuelve al inicio de sesión', async () => {
      sessionStorage.setItem('currentUserRole', 'cajera');
      sessionStorage.setItem('currentUsername', 'cajera01');
      await logout();
      expect(estado.llamadas).toContainEqual({ op: 'signOut' });
      expect(sessionStorage.getItem('currentUserRole')).toBeNull();
      expect(sessionStorage.getItem('currentUsername')).toBeNull();
      expect(window.location.href).toBe('../login/index.html');
    });
  });
});
