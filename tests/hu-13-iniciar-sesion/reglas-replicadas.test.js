// Pruebas sobre los módulos de reglas public/shared/*-rules.js. La aplicación
// publicada NO importa estos módulos: sus casos se conservan porque
// se comportan igual que el código de main (ver Documentacion/ANEXO_AUDITORIA_PRUEBAS.md).
import { describe, expect, it } from 'vitest';
import {
  mensajeErrorLogin,
  normalizarIdentificador,
  rolPermitido,
  rutaInicialRol
} from '../../public/shared/auth-rules.js';

describe('HU-13 Iniciar sesión · reglas replicadas', () => {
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

  it('CP-HU13-04 · CA04 y CA05 · Usan un mensaje genérico', () => {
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
