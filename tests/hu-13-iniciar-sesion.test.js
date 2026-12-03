// HU-13 Iniciar sesión
// · Código de la aplicación: funciones de public/shared/utils.js, db.js o auth.js,
//   las mismas que usa la página publicada (Firebase simulado en tests/soporte/).
// · Reglas replicadas: funciones de public/shared/*-rules.js, que la página no usa;
//   ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  mensajeErrorLogin,
  normalizarIdentificador,
  rolPermitido,
  rutaInicialRol
} from '../public/shared/auth-rules.js';
import { getUserRole, login, redirectToRoleHome } from '../public/shared/auth.js';
import { estado, reiniciarFirebaseFalso, sembrar } from './soporte/firebase-falso.js';

describe('HU-13 Iniciar sesión', () => {
  describe('Código de la aplicación', () => {
    beforeEach(() => {
      reiniciarFirebaseFalso();
      sessionStorage.clear();
      window.location.href = '';
      vi.spyOn(console, 'warn').mockImplementation(() => {});
      estado.cuentasAuth.set('admin@empresa.pe', 'Secreta1');
      estado.cuentasAuth.set('cajera01@burger.local', 'Clave123');
      estado.cuentasAuth.set('cocina01@burger.local', 'Clave123');
      sembrar('usuarios', 'cajera', { rol: 'cajera', usuario: 'Cajera01', usuarioLower: 'cajera01' });
    });

    it('CP-HU13-14 · CA01 · El rol se deduce de la credencial, sin pedir seleccionarlo', () => {
      expect(getUserRole('admin@empresa.pe')).toBe('admin');
      expect(getUserRole('cajera01@burger.local')).toBe('cajera');
      expect(getUserRole('cocina01@burger.local')).toBe('cocina');
    });

    it('CP-HU13-09 · CA02 · El administrador inicia sesión con su correo', async () => {
      const { role } = await login('admin@empresa.pe', 'Secreta1');
      expect(role).toBe('admin');
      expect(estado.llamadas).toContainEqual({ op: 'signIn', email: 'admin@empresa.pe' });
    });

    it('CP-HU13-10 · CA03 · Cajera ingresa solo con su usuario o con el dominio corporativo', async () => {
      expect((await login('Cajera01', 'Clave123')).role).toBe('cajera');
      expect((await login('cajera01@burger.local', 'Clave123')).role).toBe('cajera');
      const correos = estado.llamadas.filter((l) => l.op === 'signIn').map((l) => l.email);
      expect(correos).toEqual(['cajera01@burger.local', 'cajera01@burger.local']);
    });

    it('CP-HU13-11 · CA04 · Credenciales incorrectas o vacías dan el mismo mensaje genérico', async () => {
      await expect(login('admin@empresa.pe', 'otra')).rejects.toThrow('Credenciales inválidas.');
      await expect(login('noexiste@empresa.pe', 'Secreta1')).rejects.toThrow('Credenciales inválidas.');
      await expect(login('cajera01', 'otra')).rejects.toThrow('Credenciales inválidas.');
      await expect(login('', '')).rejects.toThrow('Credenciales inválidas.');
    });

    it('CP-HU13-12 · CA05 · Una cuenta operativa no creada por el administrador se trata como inválida', async () => {
      await expect(login('cocina01', 'Clave123')).rejects.toThrow('Credenciales inválidas.');
      expect(estado.llamadas.filter((l) => l.op === 'signOut').length).toBeGreaterThan(0);
      expect(sessionStorage.getItem('currentUserRole')).toBeNull();
    });

    it('CP-HU13-13 · CA06 · Redirige a la pantalla principal de cada rol', () => {
      redirectToRoleHome('cajera');
      expect(window.location.href).toBe('../cajera/registrar-pedido.html');
      redirectToRoleHome('cocina');
      expect(window.location.href).toBe('../cocina/pedidos.html');
      redirectToRoleHome('admin');
      expect(window.location.href).toBe('../admin/index.html');
    });

    it('CP-HU13-15 · CA08 · Tras iniciar sesión el rol queda guardado para la sesión', async () => {
      await login('Cajera01', 'Clave123');
      expect(sessionStorage.getItem('currentUserRole')).toBe('cajera');
    });
  });

  describe('Reglas replicadas', () => {
    it('CP-HU13-01 · CA02 · Conserva el correo válido del administrador', () => {
      expect(normalizarIdentificador('ADMIN@empresa.pe')).toMatchObject({ valido: true, email: 'admin@empresa.pe', esAdmin: true });
    });

    it('CP-HU13-02 · CA03 · Normaliza usuario operativo al dominio corporativo', () => {
      expect(normalizarIdentificador('Cajera01')).toMatchObject({ valido: true, email: 'cajera01@burger.local', esAdmin: false });
      expect(normalizarIdentificador('cajera01@burger.local').valido).toBe(true);
    });

    it('CP-HU13-03 · CA04 · Rechaza identificador vacío o inválido', () => {
      expect(normalizarIdentificador('').valido).toBe(false);
      expect(normalizarIdentificador('abc').valido).toBe(false);
    });

    it('CP-HU13-04 · CA04 y CA05 · Usa un mensaje genérico', () => {
      expect(mensajeErrorLogin()).toBe('Credenciales inválidas.');
    });

    it('CP-HU13-05 · CA06 · Redirige cada rol a su pantalla', () => {
      expect(rutaInicialRol('admin')).toBe('../admin/index.html');
      expect(rutaInicialRol('cajera')).toBe('../cajera/registrar-pedido.html');
      expect(rutaInicialRol('cocina')).toBe('../cocina/pedidos.html');
    });

    it('CP-HU13-06 · CA07 · Restringe funciones por rol', () => {
      expect(rolPermitido('cajera', 'cajera')).toBe(true);
      expect(rolPermitido('cajera', 'admin')).toBe(false);
    });
  });
});
