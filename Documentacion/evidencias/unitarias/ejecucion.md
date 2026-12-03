# Registro de ejecución de pruebas unitarias

| Campo | Valor |
|---|---|
| Fecha y hora | 2026-12-03 12:10:40 -0500 |
| Rama | `pruebas-unitarias` |
| Commit probado | `dd84f52` |
| Código de la aplicación (`public/`) | Idéntico a `main` (`4ca2a77`) salvo los 7 módulos `*-rules.js` agregados, que la aplicación no importa |
| Entorno | Local (contenedor Linux), sin navegador ni conexión a Firebase |
| Node.js | v22.23.5 |
| npm | 10.9.9 |
| Vitest | 5.1.2 |
| Comando | `npx vitest run --reporter=verbose --reporter=json --outputFile.json=Documentacion/evidencias/unitarias/vitest-resultados.json` |
| Salida en consola | [vitest-salida.log](vitest-salida.log) |
| Reporte JSON | [vitest-resultados.json](vitest-resultados.json) |
| Verificación de que las pruebas detectan fallos | [verificacion-mutaciones.md](verificacion-mutaciones.md) |

## Resultado de la ejecución

| Grupo | Archivos | Cantidad | Casos | PASS | FAIL |
|---|---|---:|---:|---:|---:|
| Código de la aplicación | `tests/hu-XX-*/codigo-real.test.js` | 13 | 48 | 48 | 0 |
| Reglas replicadas | `tests/hu-XX-*/reglas-replicadas.test.js` | 14 | 74 | 74 | 0 |
| **Total** | | **27** | **122** | **122** | **0** |

Los totales provienen de `vitest-resultados.json` (`numTotalTests`, `numPassedTests`, `numFailedTests`).

## Alcance de esta evidencia

- **`codigo-real.test.js`** importa `public/shared/utils.js`, `db.js` y `auth.js`, los mismos archivos que carga la página publicada. Firebase se reemplaza por un sustituto en memoria (`tests/soporte/firebase-falso.js`) para no tocar datos reales; por eso estas pruebas verifican la lógica de esas funciones, no la conexión con Firebase.
- **`reglas-replicadas.test.js`** importa `public/shared/*-rules.js`. La página publicada no usa esos módulos; sus 74 casos se conservaron porque, según la comparación manual, se comportan igual que el código de `main`.

## Repetir la ejecución (PowerShell)

```powershell
node -v; npm -v
npm ci
npx vitest run --reporter=verbose --reporter=json --outputFile.json=Documentacion/evidencias/unitarias/vitest-resultados.json
```
