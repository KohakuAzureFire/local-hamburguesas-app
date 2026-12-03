// HU-15 Recuperar contraseña
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { describe, expect, it } from 'vitest';
import { puedeRecuperarPassword } from '../public/shared/auth-rules.js';

describe('HU-15 Recuperar contraseña', () => {
  describe('Reglas replicadas', () => {
    it('CP-HU15-01 · CA01 · Permite mostrar recuperación al correo del administrador', () => {
      expect(puedeRecuperarPassword('admin@empresa.pe')).toBe(true);
    });
  });
});
