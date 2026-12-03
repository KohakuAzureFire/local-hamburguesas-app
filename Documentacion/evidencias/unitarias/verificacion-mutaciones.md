# Verificación: las pruebas sobre el código real detectan fallos

Para comprobar que las pruebas sobre el código de la aplicación (entonces en `tests/codigo-real/`, hoy en la sección «Código de la aplicación» de cada `tests/hu-XX-*.test.js`) no pasan siempre, se alteró temporalmente una línea del código real de la aplicación, se ejecutó `npx vitest run tests/codigo-real` y se restauró el archivo con `git checkout`. Fecha: 2026-12-03, commit base `73f5abf` (mismo código de `public/` que `c2adf57`). Después de cada alteración, `git status public` quedó sin cambios.

| # | Archivo alterado | Cambio introducido | Resultado | Casos que fallaron |
|---:|---|---|---|---|
| 1 | `public/shared/utils.js` | `calculateOrderState` devuelve «Pendiente» cuando todos los productos están listos | 2 FAIL · 46 PASS | CP-HU03-11, CP-HU09-07 |
| 2 | `public/shared/db.js` | `incrementCorrelativo` suma 2 en lugar de 1 | 1 FAIL · 47 PASS | CP-HU02-11 |
| 3 | `public/shared/db.js` | `onPedidosCocina` coloca las reposiciones junto con los pendientes normales | 1 FAIL · 47 PASS | CP-HU08-05 |
| 4 | `public/shared/db.js` | `crearProducto` crea el producto como no disponible | 1 FAIL · 47 PASS | CP-HU11-07 |
| 5 | `public/shared/db.js` | `crearCuentaOperativa` acepta espacios y usuarios de 3 caracteres | 1 FAIL · 47 PASS | CP-HU10-09 |
| 6 | `public/shared/auth.js` | `login` responde «Contraseña incorrecta.» en lugar del mensaje genérico | 1 FAIL · 47 PASS | CP-HU13-11 |
| 7 | `public/shared/db.js` | `procesarDevolucion` clasifica toda devolución como total (06) | 1 FAIL · 47 PASS | CP-HU06-09 |
| 8 | `public/shared/db.js` | `registrarReposicion` guarda la modalidad de pago aunque no haya cobro | 1 FAIL · 47 PASS | CP-HU04-08 |

En los 8 casos la prueba correspondiente falló y las demás siguieron pasando. Esto muestra que las pruebas dependen del comportamiento real de esas funciones.

Después de unir los archivos por historia (commit `2fc0446`) se repitieron las alteraciones 1 y 4: fallaron CP-HU03-11 y CP-HU09-07, y CP-HU11-07, respectivamente, igual que antes.

## Verificación de los casos reforzados (commit `f3580b8`)

Se repitió el procedimiento sobre las reglas que verifican los casos reforzados. Cada alteración se aplicó, se ejecutó `npx vitest run` y se restauró el archivo.

| # | Archivo alterado | Cambio introducido | Resultado | Casos que fallaron |
|---:|---|---|---|---|
| 9 | `public/shared/cocina-rules.js` | Un producto con preparación pasa de Pendiente directamente a Listo | 2 FAIL · 99 PASS | CP-HU09-01, CP-HU09-03 |
| 10 | `public/shared/consulta-pedidos-rules.js` | Una búsqueda sin coincidencias devuelve todos los pedidos | 1 FAIL · 100 PASS | CP-HU03-02 |
| 11 | `public/shared/auth-rules.js` | La recuperación se ofrece a cualquier identificador válido | 2 FAIL · 99 PASS | CP-HU10-06, CP-HU15-01 |

Antes del refuerzo, las alteraciones 10 y 11 no habrían hecho fallar CP-HU03-02 ni CP-HU15-01.
