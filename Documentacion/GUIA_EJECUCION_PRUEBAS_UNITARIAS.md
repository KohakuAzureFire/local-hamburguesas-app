# Guía de ejecución de las pruebas unitarias

## Objetivo

Esta guía explica cómo instalar, ejecutar e interpretar las 101 pruebas unitarias automatizadas de las 15 historias de usuario (HU), y cómo agregar casos nuevos. Los resultados están en el [informe de pruebas](CASOS_DE_PRUEBA_CA_15_HU.md) y el detalle técnico en el [anexo de auditoría](ANEXO_AUDITORIA_PRUEBAS.md).

## Requisitos

- Git instalado (`git --version`).
- Node.js 20 o superior (`node --version`) y npm.
- Repositorio en la rama `pruebas-unitarias`.

## Obtener el repositorio e instalar

Primera vez, desde PowerShell:

```powershell
git clone https://github.com/KohakuAzureFire/local-hamburguesas-app.git
cd local-hamburguesas-app
git checkout pruebas-unitarias
npm install
```

Si ya se tenía el repositorio clonado:

```powershell
cd local-hamburguesas-app
git fetch
git checkout pruebas-unitarias
git pull
npm install
```

## Ejecutar las pruebas

Todos los comandos se ejecutan desde la raíz del repositorio. Vitest acepta una parte del nombre del archivo, así que basta con el número de la historia. Lo más común es ir de lo general a lo particular, por ejemplo con HU-01:

```powershell
npx vitest run hu-01
npx vitest run hu-01 -t CA03
npx vitest run -t CP-HU01-03
```

El primero ejecuta toda la historia (`8 passed`); el segundo, solo las pruebas del criterio CA03 (`1 passed | 7 skipped`), y el tercero, solo el caso CP-HU01-03 (`1 passed | 100 skipped`), que no necesita el archivo porque cada ID es único. Para otra historia se cambia el número: `hu-02`, `hu-11`…

La opción `-t` filtra por el texto del título de cada prueba (`CP-HUxx-yy · CAzz · …`). Las comillas solo hacen falta si el texto tiene espacios. `--reporter=verbose` muestra el nombre de cada caso ejecutado.

| Qué ejecutar | Comando | Resultado de referencia |
|---|---|---|
| Todas las pruebas | `npx vitest run` | `Test Files 15 passed (15)` · `Tests 101 passed (101)` |
| Una historia | `npx vitest run hu-01` | `8 passed` |
| Un criterio de una historia | `npx vitest run hu-01 -t CA03` | `1 passed \| 7 skipped` |
| Un caso por su ID | `npx vitest run -t CP-HU01-03` | `1 passed \| 100 skipped` |
| Una sección en todas las historias | `npx vitest run -t "Código de la aplicación"` o `-t "Reglas replicadas"` | 48 o 53 casos |
| Con el nombre de cada caso | Agregar `--reporter=verbose` a cualquier comando | Una línea `✓` por caso |

Ejemplo con detalle, para un criterio que comparte prueba con otro:

```powershell
npx vitest run hu-02 -t CA06 --reporter=verbose
```

Muestra `✓ … Reglas replicadas > CP-HU02-03 · CA05 y CA06 · Aplica el límite exacto de S/ 700`. Un caso que cubre dos criterios aparece al filtrar por cualquiera de los dos.

**Cuidados al filtrar por criterio:**

- Sin la historia, `-t CA03` ejecuta el CA03 de **todas** las historias (11 casos), no el de una sola.
- La historia y el criterio se escriben con dos dígitos: `hu-01` y `CA03`. Con `hu-1` se ejecutan hu-10 a hu-15 (6 archivos), y `CA3` no coincide con ningún título.
- Si un criterio no tiene prueba unitaria, todas salen `skipped` y ninguna `passed`. Coincide con el informe: ese criterio depende de la interfaz o de una integración.

### Modo interactivo

```powershell
npx vitest
```

Vitest queda observando los archivos y repite las pruebas al guardar un cambio. Para salir se presiona `q`.

## Ver los resultados en el navegador (Vitest UI)

Para presentar los resultados se puede usar la interfaz gráfica de Vitest:

```powershell
npx vitest --ui
```

1. La interfaz ya viene incluida en el proyecto: `npm install` la instala junto con Vitest.
2. La terminal muestra una línea como `UI started at http://localhost:51204/__vitest__/?token=...`. Se abre **esa dirección completa, con el token** (en la terminal basta `Ctrl + clic`). Si se abre `http://localhost:51204/__vitest__/` sin el token, la página muestra «Vitest UI requires authentication».
3. El token cambia en cada ejecución, así que se copia de nuevo cada vez.
4. En la interfaz, el contador superior debe indicar `PASS (15)` y `FAIL (0)`: son los 15 archivos, uno por historia. Cada archivo `hu-XX` se despliega en sus secciones y casos `CP-HUxx-yy · CAzz · …`.
5. Al seleccionar un caso, la pestaña **Report** muestra el resultado y la pestaña **Code** muestra las líneas de la prueba. El botón ▶ vuelve a ejecutar todo y el buscador filtra por texto, por ejemplo `HU-02` o `700`.
6. Para cerrar la interfaz se presiona `Ctrl + C` en la terminal.

Si al ejecutarlo Vitest pregunta si se desea instalar `@vitest/ui`, falta ejecutar `npm install` después de actualizar la rama con `git pull`.

## Estructura

```text
tests/
├── hu-01-registrar-pedido.test.js
├── hu-02-emitir-comprobante.test.js
├── ...
├── hu-15-recuperar-password.test.js
└── soporte/
    ├── firebase-falso.js
    └── navegador-falso.js
```

Dentro de cada archivo:

```text
describe('HU-02 Emitir comprobante de pago')
├── describe('Código de la aplicación')   # importa public/shared/utils.js, db.js o auth.js
│   └── it('CP-HU02-12 · CA10 · Expresa el importe en letras')
└── describe('Reglas replicadas')         # importa public/shared/*-rules.js
    └── it('CP-HU02-01 · CA03 · Acepta exactamente boleta o factura')
```

HU-01 y HU-15 solo tienen la sección «Reglas replicadas» porque su lógica está dentro de la pantalla; HU-14 solo tiene «Código de la aplicación». En cada sección, los casos van ordenados por criterio de aceptación. El nombre de cada prueba comienza con el identificador usado en `CASOS_DE_PRUEBA_CA_15_HU.md`:

```javascript
it('CP-HU01-03 · CA03 · Acepta cantidades 1 y 10, pero rechaza 0 y 11', () => {
  expect(esCantidadValida(1)).toBe(true);
  expect(esCantidadValida(10)).toBe(true);
  expect(esCantidadValida(0)).toBe(false);
  expect(esCantidadValida(11)).toBe(false);
});
```

## Leer una prueba e interpretar el resultado

Toda prueba sigue tres pasos:

1. **Preparar** los datos de prueba.
2. **Ejecutar** la función bajo prueba.
3. **Comprobar** el resultado con `expect`.

En casos simples, los tres pasos caben en una sola línea `expect(funcion(dato)).toBe(esperado)`.

| Resultado en Vitest | Cómo se registra en el informe | Qué significa |
|---|---|---|
| `passed` | PASS | El resultado obtenido coincide con el esperado. |
| `failed` | FAIL | Hay una diferencia. Vitest muestra el caso, la línea del `expect`, `Expected` (lo que la prueba esperaba) y `Received` (lo que devolvió el código). |

Ante un FAIL: si el requisito no cambió, el error está en el código y se corrige el código; si el requisito cambió, se actualiza la prueba.

Un PASS de la sección «Código de la aplicación» confirma la función real que usa la página, con Firebase simulado. Un PASS de «Reglas replicadas» confirma la regla del módulo `*-rules.js`, que la página no importa; el anexo indica dónde está la regla original.

## Cómo se eligieron los datos

Para cada HU se leyeron sus criterios, se identificó qué decisión toma el código y se eligieron entradas capaces de distinguir una implementación correcta de una incorrecta. Para comprobar que las pruebas pueden fallar, se alteraron once líneas del código, una por vez, y en cada caso falló la prueba correspondiente ([verificación](evidencias/unitarias/verificacion-mutaciones.md)).

**Selección de datos de frontera.** El criterio CA03 de [HU-01 · Registrar pedido](1_Gestionar_Pedidos.md) admite de 1 a 10 unidades por producto. Una implementación que usara `cantidad < 10` aceptaría 5 pero rechazaría 10. Para detectar errores en ambos extremos se eligieron 0, 1, 10 y 11.

| Cantidad | Resultado esperado de `esCantidadValida` | Defecto que revelaría un fallo |
|---:|---|---|
| 0 | `false` | Se admitió una cantidad inferior al mínimo |
| 1 | `true` | Se excluyó el mínimo permitido |
| 10 | `true` | Se excluyó el máximo permitido |
| 11 | `false` | Se admitió una cantidad superior al máximo |

Busca `CP-HU01-03` en [la prueba de HU-01](../tests/hu-01-registrar-pedido.test.js). Cada número es la entrada, la llamada a la función es la acción y `toBe` compara la salida con la predicción escrita antes de ejecutar. Para ver esa prueba por nombre:

```powershell
npx vitest run -t CP-HU01-03 --reporter=verbose
```

## Ejemplos

### Ejemplo 1 · HU-11/CA03 · Probar el código de la aplicación con Firebase simulado

`crearProducto` está en `public/shared/db.js` y es la misma función que usa la pantalla de productos del administrador. Guarda el producto en Firestore, así que la prueba prepara una base en memoria, llama a la función y lee lo que quedó guardado. Ningún dato llega a Firebase.

```javascript
import { beforeEach, expect, it } from 'vitest';
import { crearProducto } from '../public/shared/db.js';
import { leer, reiniciarFirebaseFalso } from './soporte/firebase-falso.js';

beforeEach(() => reiniciarFirebaseFalso());

it('CP-HU11-07 · CA01 y CA03 · Crea el producto con su tipo y Disponible por defecto', async () => {
  const creado = await crearProducto({ nombre: '  Papas fritas ', precio: '7.5', tipo: 'servicio inmediato' });
  expect(leer('productos', creado.id)).toMatchObject({
    nombre: 'Papas fritas', precio: 7.5, tipo: 'Servicio inmediato', disponible: true
  });
});
```

```powershell
npx vitest run -t CP-HU11-07
```

Para ver que la prueba depende del código real, cambia temporalmente `disponible: true` por `disponible: false` en `crearProducto` (`public/shared/db.js`), vuelve a ejecutar y observa el FAIL. Después restaura el archivo con `git restore public/shared/db.js`.

### Ejemplo 2 · HU-04/CA01 · Preparar un producto con historial

El pedido contiene tres hamburguesas y una ya fue repuesta. Quedan dos unidades reclamables. Al solicitar tres, el sistema estaría atendiendo una unidad por segunda vez. El mismo producto sirve para comprobar tanto el cálculo como la decisión.

```javascript
import { expect, it } from 'vitest';
import { unidadesReclamables, cantidadReclamoValida } from '../public/shared/incidencia-rules.js';

it('CP-HU04-02 · CA01 · Descuenta la reposición anterior', () => {
  const producto = {
    id: 'p1', nombre: 'Hamburguesa', cantidad: 3,
    unidadesRepuestas: 1, unidadesDevueltas: 0
  };

  expect(unidadesReclamables(producto)).toBe(2);
  expect(cantidadReclamoValida(producto, 2)).toBe(true);
  expect(cantidadReclamoValida(producto, 3)).toBe(false);
});
```

```powershell
npx vitest run -t CP-HU04-02
```

Una variante para practicar consiste en cambiar las unidades devueltas de cero a uno. Antes de ejecutar, calcular cuántas quedan y escribir el nuevo resultado esperado. El estado del pedido entregado se comprueba por separado en `CP-HU04-01`.

## Agregar o modificar un caso

1. Revisar la HU y el CA en la documentación original (`Documentacion/1_` a `5_`).
2. Definir datos válidos, inválidos o de frontera.
3. Asignar el siguiente identificador de esa HU: si el último es `CP-HU02-12`, el nuevo es `CP-HU02-13`.
4. Agregar el `it` en la sección correcta del archivo de la HU, con el título `CP-HUxx-yy · CAzz · Descripción`, ordenado por criterio.
5. Ejecutar `npx vitest run` y revisar el resultado.
6. Agregar la fila al informe con los mismos datos, el resultado esperado y el obtenido, y regenerar la evidencia.

## Registrar una nueva ejecución como evidencia

Cada vez que cambien las pruebas o los módulos, se vuelve a generar la evidencia y se actualiza `ejecucion.md` con la fecha, el commit (`git rev-parse --short HEAD`), las versiones (`node -v`, `npm -v`) y los totales del JSON:

```powershell
npx vitest run --reporter=verbose --reporter=json --outputFile.json=Documentacion/evidencias/unitarias/vitest-resultados.json > Documentacion/evidencias/unitarias/vitest-salida.log
```

El resultado obtenido de cada caso en el informe se escribe después de revisar ese reporte, nunca antes de ejecutar.

## Relación con la aplicación publicada

La página publicada en Netlify (https://local-burguer.netlify.app) se genera desde la carpeta `public/` de la rama `main`. Las pruebas viven en la rama `pruebas-unitarias`, que parte de `main` y **solo agrega archivos**; ninguna página los usa, así que la aplicación publicada no cambia.

Las páginas importan Firebase desde la CDN de Google. Durante las pruebas, `vitest.config.js` redirige esos imports a `tests/soporte/firebase-falso.js`, una base de datos en memoria. Así se ejecutan las funciones reales sin conectarse a Firebase y sin leer ni escribir datos reales.

## Documentos y archivos de referencia

- `Documentacion/CASOS_DE_PRUEBA_CA_15_HU.md`: informe para presentar (historias, CA, casos, datos y resultados).
- `Documentacion/ANEXO_AUDITORIA_PRUEBAS.md`: respaldo técnico (evidencia, casos eliminados, diferencias entre documentación y código, observaciones y pruebas de interfaz diseñadas).
- `tests/hu-XX-*.test.js`: pruebas unitarias de cada historia, con sus secciones «Código de la aplicación» y «Reglas replicadas».
- `tests/soporte/`: Firebase en memoria y sustitutos de `sessionStorage` y `window.location`, usados solo por las pruebas.
- `public/shared/*-rules.js` (7 módulos): reglas replicadas que importan las pruebas; la página no los usa.
- `vitest.config.js`: redirige los imports de Firebase al sustituto de `tests/soporte/` durante las pruebas.
- `package.json` y `package-lock.json`: declaran Vitest y su interfaz gráfica para instalarlos con `npm install`.
- `Documentacion/evidencias/unitarias/`: registro de la última ejecución (`ejecucion.md`), salida de consola (`vitest-salida.log`), reporte JSON (`vitest-resultados.json`) y verificación con alteraciones (`verificacion-mutaciones.md`).
