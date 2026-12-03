# Anexo de auditoría de las pruebas · Local Hamburguesas App

Respaldo técnico de [`CASOS_DE_PRUEBA_CA_15_HU.md`](CASOS_DE_PRUEBA_CA_15_HU.md). Aquí se registra cómo se obtuvieron los resultados, qué se descartó y qué diferencias se encontraron entre la documentación y el código.

## Herramienta, entorno y evidencia

| Aspecto | Valor |
|---|---|
| Herramienta | Vitest 5.1.2 |
| Entorno | Node.js local, rama `pruebas-unitarias`, sin navegador ni conexión a Firebase |
| Código de la aplicación | `public/` idéntico a `main` (commit `4ca2a77`), salvo los módulos `*-rules.js` agregados |
| Registro de la ejecución | [`evidencias/unitarias/ejecucion.md`](evidencias/unitarias/ejecucion.md) |
| Salida de consola | [`evidencias/unitarias/vitest-salida.log`](evidencias/unitarias/vitest-salida.log) |
| Reporte JSON | [`evidencias/unitarias/vitest-resultados.json`](evidencias/unitarias/vitest-resultados.json) |
| Verificación de que las pruebas detectan fallos | [`evidencias/unitarias/verificacion-mutaciones.md`](evidencias/unitarias/verificacion-mutaciones.md) |

Cada fila con estado PASS del informe corresponde a un caso con estado `passed` en el reporte JSON (101 de 101, comprobado por ID, título y sección).

## Cómo se prueba el código de la aplicación

Las páginas importan Firebase desde la CDN de Google. Durante las pruebas, `vitest.config.js` redirige esos imports a `tests/soporte/firebase-falso.js`, una base de datos en memoria; `tests/soporte/navegador-falso.js` sustituye `sessionStorage` y `window.location`. Así, la sección «Código de la aplicación» de cada archivo `tests/hu-XX-*.test.js` ejecuta las funciones reales de `utils.js`, `db.js` y `auth.js` sin conectarse a Firebase. Estas pruebas verifican la lógica de cada función, no la conexión con Firebase ni sus reglas de seguridad.

## Reglas replicadas y código original

Los casos de la sección «Reglas replicadas» importan `public/shared/*-rules.js`. La aplicación publicada no importa esos módulos: cada pantalla aplica su propia versión. Los 53 casos conservados se compararon manualmente con el código de `main`, se comportan igual y no repiten una prueba sobre el código real.

| Historia | Código original de la regla en la aplicación |
|---|---|
| HU-01 | `public/cajera/registrar-pedido.js` (reglas dentro de los listeners del DOM) |
| HU-02 | `public/cajera/emitir-comprobante.js` y `public/shared/db.js` (`incrementCorrelativo`, `registrarPedido`) |
| HU-03 | `public/cajera/consultar-pedidos.js` y `public/shared/db.js` |
| HU-04 | `public/cajera/consultar-pedidos.js` (modal de reposición) y `public/shared/db.js` (`registrarReposicion`) |
| HU-05 | `public/cajera/consultar-pedidos.js` (modal de devolución) y `public/shared/db.js` (`solicitarDevolucion`) |
| HU-06 | `public/admin/devoluciones.js`, `public/admin/nota-credito.js` y `public/shared/db.js` (`procesarDevolucion`) |
| HU-09 | `public/cocina/pedidos.js` y `public/shared/db.js` (`updatePedidoProductos`) |
| HU-10 | `public/admin/usuarios.js` y `public/shared/db.js` (`crearCuentaOperativa`, `eliminarCuentaOperativa`) |
| HU-12 | `public/admin/reportes.js` |
| HU-13 | `public/shared/auth.js` (`login`, `requireAuth`) y `public/login/login.js` |
| HU-15 | `public/login/login.js` |

## Casos sobre el código de la aplicación por CA

| Historia | CA | Casos |
|---|---|---|
| HU-02 | CA10 | CP-HU02-12 |
| HU-02 | CA12 | CP-HU02-11 |
| HU-03 | CA03 | CP-HU03-12 |
| HU-03 | CA05 | CP-HU03-11 |
| HU-03 | CA08 | CP-HU03-13 |
| HU-04 | CA06 | CP-HU04-08 |
| HU-04 | CA07 | CP-HU04-08 |
| HU-04 | CA09 | CP-HU04-10 |
| HU-04 | CA10 | CP-HU04-09 |
| HU-05 | CA07 | CP-HU05-08 |
| HU-05 | CA08 | CP-HU05-09 |
| HU-05 | CA10 | CP-HU05-10 |
| HU-06 | CA06 | CP-HU06-07 |
| HU-06 | CA07 | CP-HU06-11 |
| HU-06 | CA08 | CP-HU06-12 |
| HU-06 | CA10 | CP-HU06-10 |
| HU-06 | CA11 | CP-HU06-08, CP-HU06-09 |
| HU-07 | CA02 | CP-HU07-03 |
| HU-07 | CA04 | CP-HU07-04 |
| HU-08 | CA01 | CP-HU08-04 |
| HU-08 | CA03 | CP-HU08-05 |
| HU-08 | CA04 | CP-HU08-06 |
| HU-08 | CA09 | CP-HU08-04 |
| HU-09 | CA06 | CP-HU09-07 |
| HU-10 | CA01 | CP-HU10-07, CP-HU10-08 |
| HU-10 | CA03 | CP-HU10-09, CP-HU10-10 |
| HU-10 | CA04 | CP-HU10-11 |
| HU-10 | CA05 | CP-HU10-12 |
| HU-10 | CA06 | CP-HU10-13 |
| HU-11 | CA01 | CP-HU11-06, CP-HU11-07, CP-HU11-13 |
| HU-11 | CA02 | CP-HU11-08 |
| HU-11 | CA03 | CP-HU11-07 |
| HU-11 | CA04 | CP-HU11-09, CP-HU11-10 |
| HU-11 | CA05 | CP-HU11-11 |
| HU-11 | CA08 | CP-HU11-12 |
| HU-12 | CA01 | CP-HU12-05 |
| HU-12 | CA07 | CP-HU12-06 |
| HU-13 | CA01 | CP-HU13-14 |
| HU-13 | CA02 | CP-HU13-09 |
| HU-13 | CA03 | CP-HU13-10 |
| HU-13 | CA04 | CP-HU13-11 |
| HU-13 | CA05 | CP-HU13-12 |
| HU-13 | CA06 | CP-HU13-13 |
| HU-13 | CA08 | CP-HU13-15 |
| HU-14 | CA02 | CP-HU14-03 |

Algunos criterios se cubren con un caso de otra historia porque la regla es compartida: HU-03/CA12 con CP-HU04-10 y CP-HU05-09, HU-04/CA08 con CP-HU08-05 y CP-HU08-06, HU-04/CA11 con CP-HU03-08, HU-05/CA02 con CP-HU04-03 y CP-HU04-04, HU-09/CA06 con CP-HU03-11.

## Casos eliminados

### Casos eliminados por diferir de la aplicación

Los siguientes casos sobre módulos de reglas se eliminaron el 2026-12-03 porque su resultado esperado no coincidía con el código de `main` (commit `4ca2a77`), verificado archivo por archivo. Se conserva la diferencia como registro.

| Ref. | Caso eliminado | Lo que esperaba la prueba | Lo que hace el código de `main` | Ubicación en `main` |
|---|---|---|---|---|
| D-01 | CP-HU01-05 | Redondea el total a 2 decimales al calcularlo (S/ 34.51). | Guarda el total sin redondear (34.505) y solo lo redondea al mostrarlo. | `public/cajera/registrar-pedido.js` (cálculo del carrito y `pedidoDraft.total`) |
| D-02 | CP-HU01-07 | Rechaza un pago híbrido con un solo medio aunque la suma sea exacta. | Solo exige que la suma sea igual al total; acepta un único medio. | `public/cajera/registrar-pedido.js` (`validarFormulario`) |
| D-03 | CP-HU02-08 | Exige domicilio fiscal para emitir factura. | Exige RUC de 11 dígitos y razón social; no revisa el domicilio. | `public/cajera/emitir-comprobante.js` (`validarFormulario`) |
| D-04 | CP-HU07-02 | Comprueba que no se modifique el objeto original del producto. | Actualiza la disponibilidad directamente en Firestore; no hay objeto equivalente. | `public/shared/db.js` (`updateProductoDisponibilidad`) |
| D-05 | CP-HU08-03 | Ordena los pedidos en preparación por `fechaTomado`. | Ordena por `fechaRegistro` dentro de cada grupo. | `public/shared/db.js` (`onPedidosCocina`) |
| D-06 | CP-HU11-02 | Rechaza un tipo de producto desconocido. | Normaliza cualquier tipo: si no reconoce «servicio» o «inmediato», lo guarda como «Con preparación». | `public/shared/db.js` (`crearProducto`) y `public/shared/utils.js` (`normalizarTipo`) |
| D-07 | CP-HU11-03 | Detecta duplicados ignorando también los espacios internos repetidos. | Solo aplica `trim()` y minúsculas; «Hamburguesa  Royal» y «Hamburguesa Royal» se consideran distintos. | `public/shared/db.js` (`crearProducto`, `actualizarProducto`) |
| D-08 | CP-HU11-05 | Rechaza cualquier tipo distinto de los dos definidos. | Normaliza el tipo recibido (igual que D-06). | `public/shared/utils.js` (`normalizarTipo`) |
| D-09 | CP-HU12-03 | Excluye los productos de reposición de las ventas por producto. | Suma los productos de las reposiciones a su precio en las ventas por producto, aunque el pedido de reposición tenga total S/ 0.00. | `public/admin/reportes.js` (agrupación `ventasPorProductoMap`) |
| D-10 | CP-HU13-07 | Mantiene la sesión mientras el token registrado coincide. | No existe token de sesión; la sesión depende de Firebase Authentication y `sessionStorage`. | `public/shared/auth.js` |
| D-11 | CP-HU13-08 | Invalida la sesión anterior cuando cambia el token. | No existe ese mecanismo: no se cierra la sesión de otro dispositivo. | `public/shared/auth.js` |
| D-12 | CP-HU14-01 | Una sesión sin token deja de ser válida. | El cierre usa `signOut` de Firebase y limpia `sessionStorage`. | `public/shared/auth.js` (`logout`, `requireAuth`) |
| D-13 | CP-HU14-02 | Cerrar una cuenta no invalida el token de otra. | No hay tokens; cada navegador mantiene su propia sesión de Firebase. | `public/shared/auth.js` |
| D-14 | CP-HU15-02 | No ofrece recuperación a `cajera01@burger.local`. | Muestra «¿Olvidaste tu contraseña?» con cualquier identificador que contenga `@`, incluido `@burger.local`. | `public/login/login.js` |

Casos afectados en el informe: en HU-13, CP-HU13-07 y CP-HU13-08 probaban un token de sesión inexistente en `main`, por lo que la sesión única (HU-13/CA09) no está implementada. En HU-14, CP-HU14-01 y CP-HU14-02 usaban el mismo token; confirmar HU-14/CA04 y CA05 requiere una prueba en el navegador.

### Casos eliminados por repetir una prueba sobre el código real

El 2026-12-03 se quitaron 20 casos de reglas replicadas porque verificaban el mismo comportamiento que un caso que ejecuta el código real de la aplicación. La copia no aportaba evidencia adicional. Los criterios siguen cubiertos por el caso indicado.

| Caso eliminado | CA | Qué verificaba | Lo verifica sobre el código real |
|---|---|---|---|
| CP-HU03-03 | CA03 | Distingue pedidos del día actual | CP-HU03-12 |
| CP-HU03-04 | CA05 | Calcula los estados generales | CP-HU03-11 |
| CP-HU06-04 | CA10 | Impide reprocesar una devolución | CP-HU06-10 |
| CP-HU06-05 | CA11 | Clasifica devolución total con código 06 | CP-HU06-08 |
| CP-HU06-06 | CA11 | Clasifica devolución parcial con código 07 | CP-HU06-09 |
| CP-HU07-01 | CA02 | Alterna de disponible a no disponible | CP-HU07-03 |
| CP-HU08-01 | CA01 | Muestra pendientes, en preparación y listos, no entregados | CP-HU08-04 |
| CP-HU08-02 | CA03 | Prioriza en preparación, reposición y pendiente | CP-HU08-05 y CP-HU08-06 |
| CP-HU10-01 | CA01 | Permite como máximo una cuenta por rol | CP-HU10-08 |
| CP-HU10-02 | CA03 | Acepta usuarios de 4 a 20 caracteres alfanuméricos | CP-HU10-09 |
| CP-HU10-03 | CA03 | Rechaza longitud, espacios y caracteres especiales | CP-HU10-09 |
| CP-HU10-04 | CA03 | Exige contraseña mínima de seis caracteres | CP-HU10-10 |
| CP-HU10-05 | CA05 | Genera el correo corporativo | CP-HU10-12 |
| CP-HU11-01 | CA01 | Acepta nombre, precio positivo y tipo permitido | CP-HU11-06 y CP-HU11-07 |
| CP-HU11-04 | CA04 | Permite editar el mismo producto | CP-HU11-09 |
| CP-HU13-01 | CA02 | Conserva el correo válido del administrador | CP-HU13-09 |
| CP-HU13-02 | CA03 | Normaliza usuario operativo al dominio corporativo | CP-HU13-10 |
| CP-HU13-03 | CA04 | Rechaza identificador vacío o inválido | CP-HU13-11 |
| CP-HU13-04 | CA04 y CA05 | Usa un mensaje genérico | CP-HU13-11 y CP-HU13-12 |
| CP-HU13-05 | CA06 | Redirige cada rol a su pantalla | CP-HU13-13 |

### Caso eliminado por no poder fallar

| Caso eliminado | CA | Motivo | Cobertura actual |
|---|---|---|---|
| CP-HU03-09 | CA12 | Conserva el estado entregado al mostrar una incidencia: la función probada nunca modifica el pedido, por lo que la comprobación no podía fallar. | HU-03/CA12 se verifica sobre el código real con CP-HU04-10 y CP-HU05-09, que comprueban que el pedido sigue Entregado tras una incidencia. |

### Casos reforzados

| Caso | Antes | Ahora |
|---|---|---|
| CP-HU09-03 | El título prometía impedir saltos y retrocesos, pero solo comprobaba que un producto Listo no avanza. | Comprueba Pendiente → En preparación → Listo y que Listo no avanza. Falla si un producto con preparación salta a Listo. |
| CP-HU03-02 | No probaba el caso «sin coincidencias» del criterio. | Agrega una búsqueda sin resultados que debe devolver una lista vacía. |
| CP-HU01-08 | Una sola modalidad. | Dos modalidades declaradas (Yape y Transferencia). |
| CP-HU15-01 | Solo el caso permitido. | Agrega el caso negado: `cajera01` no recibe la opción, igual que en `public/login/login.js`. |


## Diferencias entre la documentación y el código

Se registran sin corregir el producto. Las pruebas siguen el comportamiento implementado hasta que el equipo decida.

| Ref. | HU / CA | Documentación | Código de `main` |
|---|---|---|---|
| DC-01 | HU-05 / CA05 y CA06 | El teléfono debe tener 9 dígitos numéricos. | Además exige que empiece en 9 (`public/cajera/consultar-pedidos.js`). Los casos CP-HU05-04 y CP-HU05-06 siguen al código. |
| DC-02 | HU-11 / CA02 | El nombre único ignora mayúsculas y espacios de más. | Ignora los espacios al inicio y al final, pero no los repetidos en medio (ver D-07). |
| DC-03 | HU-12 / CA04 y CA06 | Las reposiciones sin costo no incrementan las ventas. | El total de ventas no las incluye, pero las ventas por producto sí suman sus unidades y montos (ver D-09). |
| DC-04 | HU-15 / CA01 y CA07 | La recuperación de contraseña solo está disponible para el administrador. | La opción aparece con cualquier identificador que contenga `@` (ver D-14). |
| DC-05 | HU-13 / CA09 y HU-15 / CA06 | Una cuenta solo puede tener una sesión activa; la sesión anterior se cierra. | No hay control de sesión única (ver D-10 y D-11). |

## Observaciones adicionales

| Ref. | Observación |
|---|---|
| OBS-01 | `crearCuentaOperativa` (`public/shared/db.js`) guarda la contraseña de cajera y cocina en texto plano en Firestore (campo `password`). No contradice ningún CA, pero es un riesgo de seguridad. |
| OBS-02 | `numeroALetras` (`public/shared/utils.js`) escribe 21 como «VEINTE Y UN» y 25 como «VEINTE Y CINCO», en lugar de «VEINTIÚN» y «VEINTICINCO» (ejecutado con Node el 2026-12-03). HU-02/CA10 no fija la redacción, por lo que no se agregó un caso. |

## Pruebas de interfaz diseñadas (no ejecutadas)

El equipo decidió presentar solo pruebas unitarias, por lo que los dos casos de interfaz diseñados (`INT-HU03-CA07-01` e `INT-HU14-CA02-01`) se retiraron del informe y quedan aquí como trabajo futuro, sin ejecutar; este material describe cómo se ejecutarían con Playwright sobre la aplicación publicada. Antes de usarlo hay que tener en cuenta que la aplicación usa el Firebase de producción, por lo que cada ejecución escribe datos reales.

### Procedimiento de verificación en el entorno desplegado

1. **Identifica la versión.** La página publicada corresponde a la rama `main`. En tu clon ejecuta `git switch main`, `git pull --ff-only` y `git rev-parse --short HEAD`, y registra ese commit como la versión probada. Las reglas unitarias se ejecutan desde la rama `pruebas-unitarias`. Ejecuta la suite como explica la guía para obtener la referencia unitaria.
2. **Prepara el entorno.** Usa la URL de pruebas que publique el equipo desde `public/`, cuentas de prueba para los roles que intervienen y pedidos identificables. Comprueba que puedes iniciar sesión y consultar el catálogo. La [configuración](../public/shared/firebase-config.js) usa el proyecto de Firebase de producción incluso en localhost, por lo que todo pedido o cuenta creado durante estas pruebas queda en los datos reales; usa datos identificables como de prueba.
3. **Selecciona el criterio.** Abre el [informe por HU](CASOS_DE_PRUEBA_CA_15_HU.md). La columna «Cómo se verificó» indica los CA sin prueba unitaria por motivo de interfaz, tiempo real o permisos, y los CA cuya regla ya pasó en Vitest pero tienen una parte visible pendiente («queda para interfaz»). Por ejemplo, HU-01/CA01 contiene tanto la regla de disponibilidad como el estado deshabilitado del control en caja.
4. **Diseña el caso antes de probar.** Copia el ID del CA, indica el rol, la pantalla inicial y los datos concretos. Escribe una acción reproducible y lo que debería poder observar otra persona. Asigna un ID distinto a cada escenario, por ejemplo `INT-HU03-CA07-01`. Elige escenarios adicionales cuando el criterio tenga varias condiciones.
5. **Ejecuta y conserva evidencia.** Anota qué ocurrió, fecha, versión y captura o registro. Usa «Aprobada» cuando coincida con lo esperado, «Fallida» cuando observes una diferencia y «Bloqueada» cuando falte un requisito del entorno. Si falla, conserva el primer resultado y añade la repetición con el commit corregido.
6. **Actualiza el informe.** Añade el caso bajo su HU, identifica el nivel (interfaz o integración) y enlaza la evidencia. Actualiza el resumen por nivel. Marca un CA como verificado de forma integral cuando exista evidencia para todas las condiciones de su enunciado. Varias ejecuciones sobre un mismo CA siguen correspondiendo a un solo criterio.

#### Protocolo INT-HU03-CA07-01 · Sincronización entre caja y cocina

| Campo | INT-HU03-CA07-01 · Actualización de estados |
|---|---|
| Preparación | Abrir caja y cocina con sus cuentas en perfiles distintos. Desde caja emitir un pedido con una hamburguesa con preparación. Anotar su comprobante. |
| Acción | En caja, abrir la consulta del día y localizar ese pedido. En cocina, iniciar la preparación de la hamburguesa. Mantener abierta la consulta de caja. |
| Resultado esperado | El mismo pedido pasa de «Pendiente» a «En preparación» en caja sin recargar la pantalla. |
| Evidencia | Grabar ambas vistas o tomar capturas con el comprobante y el estado antes y después. |
| Resultado obtenido y estado | Pendiente de ejecución en la versión publicada. |

Para repetir este flujo de forma automatizada, reproduce esas acciones con dos contextos de navegador en Playwright. Comprueba primero que caja muestra «Pendiente», dispara la acción desde cocina y espera que **esa misma fila** muestre «En preparación». Ese cambio observado por el segundo usuario es la evidencia que pide el CA.

#### Plantilla para los siguientes resultados

| ID / CA | Nivel y rol | Datos y pasos | Esperado | Obtenido | Estado | Fecha, commit y evidencia |
|---|---|---|---|---|---|---|
| | | | | | Pendiente | |

### INT-HU03-CA07-01 en Playwright · Dos sesiones, caja y cocina

**Tipo de prueba:** Interfaz e integración entre caja y cocina.  
**Herramienta:** Playwright.  
**Entorno:** Navegador local conectado a la aplicación del entorno académico, desde la carpeta de laboratorio.

**Estado del ejemplo: preparado para ejecutar en el entorno académico.** Emite un pedido nuevo del día con una hamburguesa con preparación, déjalo pendiente y anota su comprobante completo. Usa cuentas de caja y cocina de ese entorno. Cada repetición necesita otro pedido pendiente porque el clic inicia la preparación.

Desde la raíz del repositorio crea una carpeta de práctica **hermana del clon**. Así Playwright tiene sus propias dependencias. En PowerShell:

```powershell
cd ..
mkdir laboratorio-hamburguesas
cd laboratorio-hamburguesas
npm init -y
npm install -D @playwright/test
npx playwright install chromium
notepad cocina-caja.spec.cjs
```

Pega este archivo completo en el editor y guárdalo:

```javascript
const { test, expect } = require('@playwright/test');

function dato(nombre) {
  const valor = process.env[nombre];
  if (!valor) throw new Error('Falta configurar ' + nombre);
  return valor;
}

async function entrar(pagina, rol, destino) {
  await pagina.goto(new URL('/login/index.html', dato('URL_PRUEBAS')).href);
  await pagina.locator('#identifier').fill(dato(rol + '_USUARIO'));
  await pagina.locator('#password').fill(dato(rol + '_CLAVE'));
  await pagina.locator('#login-form [type="submit"]').click();
  await expect(pagina).toHaveURL(url => url.pathname === destino);
  await expect(pagina.locator('html')).toHaveAttribute('data-auth-ready', 'true');
}

test('INT-HU03-CA07-01 | caja recibe el cambio de cocina', async ({ page: caja, browser }) => {
  // Preparar dos sesiones independientes y seleccionar el pedido del ejercicio.
  const cocina = await browser.newContext();
  try {
    const cocinero = await cocina.newPage();
    await entrar(caja, 'CAJA', '/cajera/registrar-pedido.html');
    await entrar(cocinero, 'COCINA', '/cocina/pedidos.html');
    await caja.goto(new URL('/cajera/consultar-pedidos.html', dato('URL_PRUEBAS')).href);

    const numero = dato('COMPROBANTE');
    await caja.locator('#buscar-comprobante').fill(numero);
    const fila = caja.locator('#pedidos-tbody tr').filter({
      has: caja.getByText(numero, { exact: true })
    });
    await expect(fila).toHaveCount(1);
    await expect(fila.getByText('Pendiente', { exact: true })).toBeVisible();
    const id = await fila.locator('.ver-detalle').getAttribute('data-id');
    if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error('ID de pedido inesperado');

    // Actuar en cocina sobre ese ID. El clic cambia el pedido de prueba.
    const iniciar = cocinero.locator('[data-action="iniciar-todo"][data-pid="' + id + '"]');
    await iniciar.click();

    // Observar en la sesión original de caja, sin recargarla.
    await expect(fila.getByText('En preparación', { exact: true }))
      .toBeVisible({ timeout: 15000 });
  } finally {
    await cocina.close();
  }
});
```

En la misma ventana de PowerShell, introduce los datos del entorno. Usa PowerShell 7 para la entrada oculta con `-MaskInput`. En Windows PowerShell 5.1 puedes cargar las claves con `(Get-Credential -UserName $env:CAJA_USUARIO -Message 'Cuenta de caja').GetNetworkCredential().Password` y su equivalente para cocina.

```powershell
$env:URL_PRUEBAS = Read-Host 'URL completa del entorno académico'
$env:COMPROBANTE = Read-Host 'Serie y número del pedido pendiente'
$env:CAJA_USUARIO = Read-Host 'Usuario de caja'
$env:CAJA_CLAVE = Read-Host 'Clave de caja' -MaskInput
$env:COCINA_USUARIO = Read-Host 'Usuario de cocina'
$env:COCINA_CLAVE = Read-Host 'Clave de cocina' -MaskInput
npx playwright test cocina-caja.spec.cjs --headed --workers=1 --reporter=list
Remove-Item Env:CAJA_CLAVE, Env:COCINA_CLAVE
```

Si termina con `1 passed`, registra el comprobante de prueba, el commit desplegado y el cambio observado de Pendiente a En preparación. Si falla, la línea indicada distingue tres situaciones: acceso al entorno, identificación del pedido y propagación del nuevo estado. Anota en el informe hasta qué paso llegó.

**Cómo adaptarlo al siguiente criterio.** Para HU-08/CA07 prepara un pedido *Listo*, localízalo en ambas sesiones y comprueba primero que la tarjeta existe en cocina. Desde la fila de caja pulsa `.confirmar-entrega`. La aserción final debe comprobar que la tarjeta de **ese pedido** desaparece de cocina. Conserva dos sesiones, cambia la acción y escribe el resultado que exige ese CA.

### INT-HU14-CA02-01 en Playwright · Cierre de sesión desde caja

**Tipo de prueba:** Interfaz de cierre de sesión.  
**Herramienta:** Playwright.  
**Entorno:** Navegador local conectado a la aplicación del entorno académico, desde la carpeta de laboratorio.

Se necesita la aplicación en el entorno académico y una cuenta de caja habilitada. La evidencia buscada es visible en dos momentos: el botón está disponible con la sesión abierta y, tras un clic, aparece el formulario de ingreso. Este recorrido cubre la pantalla de registro de pedidos. Para completar el CA01 se debe repetir en las demás pantallas protegidas y registrar cada resultado.

Añadir este bloque al final de `cocina-caja.spec.cjs` del caso anterior. Reutiliza la función `entrar` y las importaciones de ese archivo. Configurar `URL_PRUEBAS`, `CAJA_USUARIO` y `CAJA_CLAVE` como en ese caso antes de ejecutarlo.

```javascript
test('INT-HU14-CA02-01 | cerrar sesión desde caja', async ({ page }) => {
  await entrar(page, 'CAJA', '/cajera/registrar-pedido.html');
  const cerrar = page.getByRole('button', { name: 'Cerrar Sesión', exact: true });
  await expect(cerrar).toBeVisible();
  await cerrar.click();
  await expect(page).toHaveURL(url => url.pathname === '/login/index.html');
  await expect(page.locator('#identifier')).toBeVisible();
});
```

Desde la carpeta de laboratorio:

```powershell
npx playwright test cocina-caja.spec.cjs --grep INT-HU14-CA02-01 --headed --reporter=list
```

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| INT-HU14-CA02-01 | Un clic en «Cerrar Sesión» desde caja devuelve al formulario de ingreso. | Pendiente de ejecución en el entorno académico. | Pendiente |

Al ejecutarlo, sustituir el texto pendiente por la ruta y el control observados. Si falla, anotar la primera aserción que falló y conservar la salida.

## Rama anterior

La rama `pruebas-unitarias` reemplazó a `pruebas-unitarias-guiadas` (último commit `f153bf8`), que además modificaba código de la aplicación (sesiones, transacciones, emuladores y estilos). Esa rama se eliminó de GitHub.

## Trazabilidad entre informe y código de prueba

Cada caso usa el mismo identificador en el informe y en Vitest. Por ejemplo, `CP-HU01-03` está en `tests/hu-01-registrar-pedido.test.js` y `CP-HU11-07` en `tests/hu-11-gestionar-productos.test.js`. Los casos `INT-`, retirados del informe, están descritos en [Pruebas de interfaz diseñadas](#pruebas-de-interfaz-diseñadas-no-ejecutadas).
