// HU-10 Gestionar usuarios
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  emailOperativo,
  passwordOperativaValida,
  puedeCrearRol,
  usuarioOperativoValido
} from '../public/shared/admin-rules.js';
import { puedeRecuperarPassword } from '../public/shared/auth-rules.js';
import { crearCuentaOperativa, eliminarCuentaOperativa } from '../public/shared/db.js';
import { estado, leer, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-10 Gestionar usuarios', () => {
  describe('Código de la aplicación', () => {
    beforeEach(() => {
      reiniciarFirebaseFalso();
      vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.spyOn(console, 'warn').mockImplementation(() => {});
    });

    it('CP-HU10-07 · CA01 · Solo se gestionan cuentas de Cajera y Cocina', async () => {
      await expect(crearCuentaOperativa({ rol: 'admin', usuario: 'jefe01', password: '123456' })).rejects.toThrow('no es válido');
    });

    it('CP-HU10-08 · CA01 · No permite una segunda cuenta para el mismo rol', async () => {
      sembrar('usuarios', 'cajera', { rol: 'cajera', usuario: 'caja01', usuarioLower: 'caja01' });
      await expect(crearCuentaOperativa({ rol: 'cajera', usuario: 'caja02', password: '123456' })).rejects.toThrow('Ya existe una cuenta activa');
    });

    it('CP-HU10-09 · CA03 · Valida el formato del usuario: 4 a 20 letras o números', async () => {
      for (const usuario of ['abc', 'a'.repeat(21), 'caja 01', 'caja!']) {
        await expect(crearCuentaOperativa({ rol: 'cocina', usuario, password: '123456' })).rejects.toThrow('entre 4 y 20 caracteres');
      }
      await expect(crearCuentaOperativa({ rol: 'cocina', usuario: 'coc1', password: '123456' })).resolves.toMatchObject({ usuario: 'coc1' });
    });

    it('CP-HU10-10 · CA03 · Exige una contraseña de al menos 6 caracteres', async () => {
      await expect(crearCuentaOperativa({ rol: 'cocina', usuario: 'cocina01', password: '12345' })).rejects.toThrow('mínimo de 6 caracteres');
    });

    it('CP-HU10-11 · CA04 · No permite un usuario que ya usa otra cuenta activa', async () => {
      sembrar('usuarios', 'cocina', { rol: 'cocina', usuario: 'Equipo01', usuarioLower: 'equipo01' });
      await expect(crearCuentaOperativa({ rol: 'cajera', usuario: 'EQUIPO01', password: '123456' })).rejects.toThrow('ya está siendo utilizado');
    });

    it('CP-HU10-12 · CA05 · Crea la credencial con el dominio corporativo @burger.local', async () => {
      const cuenta = await crearCuentaOperativa({ rol: 'cajera', usuario: 'Caja01', password: '123456' });
      expect(cuenta.email).toBe('caja01@burger.local');
      expect(estado.cuentasAuth.has('caja01@burger.local')).toBe(true);
      expect(leer('usuarios', 'cajera')).toMatchObject({ rol: 'cajera', usuario: 'Caja01', email: 'caja01@burger.local' });
    });

    it('CP-HU10-13 · CA06 · Eliminar la cuenta purga Firestore y Authentication y libera el rol', async () => {
      await crearCuentaOperativa({ rol: 'cajera', usuario: 'Caja01', password: '123456' });
      await eliminarCuentaOperativa('cajera');
      expect(leer('usuarios', 'cajera')).toBeUndefined();
      expect(estado.cuentasAuth.has('caja01@burger.local')).toBe(false);
      await expect(crearCuentaOperativa({ rol: 'cajera', usuario: 'Caja01', password: 'nueva123' })).resolves.toMatchObject({ email: 'caja01@burger.local' });
    });
  });

  describe('Reglas replicadas', () => {
    it('CP-HU10-01 · CA01 · Permite como máximo una cuenta por rol', () => {
      expect(puedeCrearRol([], 'cajera')).toBe(true);
      expect(puedeCrearRol([{ rol: 'cajera' }], 'cajera')).toBe(false);
      expect(puedeCrearRol([], 'admin')).toBe(false);
    });

    it('CP-HU10-02 · CA03 · Acepta usuarios de 4 a 20 caracteres alfanuméricos', () => {
      expect(usuarioOperativoValido('caja')).toBe(true);
      expect(usuarioOperativoValido('a'.repeat(20))).toBe(true);
    });

    it('CP-HU10-03 · CA03 · Rechaza longitud, espacios y caracteres especiales', () => {
      expect(usuarioOperativoValido('abc')).toBe(false);
      expect(usuarioOperativoValido('usuario con espacio')).toBe(false);
      expect(usuarioOperativoValido('usuario!')).toBe(false);
    });

    it('CP-HU10-04 · CA03 · Exige contraseña mínima de seis caracteres', () => {
      expect(passwordOperativaValida('123456')).toBe(true);
      expect(passwordOperativaValida('12345')).toBe(false);
    });

    it('CP-HU10-05 · CA05 · Genera el correo corporativo', () => {
      expect(emailOperativo('Cajera1')).toBe('cajera1@burger.local');
    });

    it('CP-HU10-06 · CA09 · Rechaza recuperación propia para usuario operativo', () => {
      expect(puedeRecuperarPassword('cocina1')).toBe(false);
    });
  });
});
