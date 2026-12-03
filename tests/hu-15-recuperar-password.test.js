// HU-15 Recuperar contraseña
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { describe, expect, it } from 'vitest';
import { puedeRecuperarPassword } from '../public/shared/auth-rules.js';

describe('HU-15 Recuperar contraseña', () => {
  describe('Reglas replicadas', () => {
    it('CP-HU15-01 · CA01 · Ofrece recuperación al correo del administrador y no a un usuario sin correo', () => {
      expect(puedeRecuperarPassword('admin@empresa.pe')).toBe(true);
      expect(puedeRecuperarPassword('cajera01')).toBe(false);
    });
  });
});
