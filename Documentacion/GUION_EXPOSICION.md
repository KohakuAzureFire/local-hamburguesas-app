# Guion de la expo · Pruebas unitarias de Burger Local

3 de diciembre de 2026

## Cómo usar este guion

La parte preparada dura entre 5 y 7 minutos (unos 4 de explicación y 2 de demo), pero la expo será más larga: el profesor hará preguntas y pedirá cambiar código en vivo. Estúdialo en este orden:

1. Lee «Conceptos clave» hasta poder explicar cada uno con tus palabras.
2. Practica en voz alta «Guion de la exposición»; luego recorre cada historia de «Historias para exponer» criterio por criterio y haz su cambio en vivo, con la pantalla abierta.
3. Ensaya la demo y los ejercicios de «Cambios de código en vivo» al menos dos veces en tu PC.
4. Memoriza los números de la tabla.
5. Responde la autoevaluación sin mirar las respuestas.

No hace falta decir el guion palabra por palabra: lo importante es la idea de cada parte. Las frases entre comillas son sugerencias.

## Conceptos clave

Si entiendes estas siete ideas, puedes responder casi cualquier pregunta.

| Concepto | Qué significa | Ejemplo en Burger Local |
| --- | --- | --- |
| Prueba unitaria | Prueba una sola función aislada: se le dan datos y se compara lo que devuelve con lo esperado. No abre la página. | Llamar a `crearProducto` y comprobar que el producto queda Disponible. |
| Prueba automatizada | Está escrita como código, se ejecuta con un comando y la herramienta decide PASS o FAIL sola. | `npx vitest run` ejecuta las 101 en menos de un segundo. |
| Aserción | La línea que compara el resultado obtenido con el esperado. Si no coinciden, la prueba falla. | `expect(numeroALetras(118)).toBe('CIENTO DIECIOCHO Y 00/100 SOLES')` |
| Valores frontera | Datos elegidos justo en el límite de una regla y a cada lado, donde suelen estar los errores. | Cantidad por producto de 1 a 10: se prueban 0, 1, 10 y 11. Boleta simple hasta S/ 700: se prueban 700 y 700.01. |
| Firebase simulado | Una base de datos falsa en memoria que reemplaza a Firebase solo durante las pruebas. Se llama *fake* y es práctica estándar. | Las funciones de `db.js` se ejecutan de verdad, pero sin internet y sin tocar los datos reales. |
| Código de la aplicación | Pruebas que importan los mismos archivos que usa la página publicada. | 48 casos sobre `utils.js`, `db.js` y `auth.js`. |
| Reglas replicadas | Copias de reglas que en la aplicación están escritas dentro de las pantallas; la página no usa estas copias. | 53 casos sobre los módulos `*-rules.js`, revisados para que se comporten igual que la aplicación. |

Dos fórmulas que pide el profesor:

- **Cumplimiento funcional** = casos PASS ÷ casos ejecutados × 100 = 101 ÷ 101 × 100 = 100 %.
- **Cobertura de criterios** = criterios con al menos una prueba ÷ total de criterios × 100 = 86 ÷ 153 × 100 = 56,2 %.

## Guion de la exposición

Son cinco partes. Los tiempos son aproximados.

### 1. El sistema y qué se probó (1 minuto)

**Muestras:** la página publicada o una captura, y el informe `CASOS_DE_PRUEBA_CA_15_HU.md`.

«Burger Local es un sistema para un local de hamburguesas con tres roles: cajera, cocina y administrador. Tiene 15 historias de usuario y 153 criterios de aceptación. Nuestro trabajo fue diseñar y ejecutar pruebas unitarias automatizadas para verificar esos criterios.»

### 2. Cómo diseñamos los casos (1 minuto)

**Muestras:** la ficha de la HU que elijas en el informe; empieza por HU-11 o HU-02 (ver «Historias para exponer»).

«Para cada historia leemos sus criterios, identificamos qué función toma la decisión y elegimos datos que separen una implementación correcta de una incorrecta. Por ejemplo, la boleta simple se permite hasta S/ 700: probamos 700, que debe pasar, y 700.01, que debe rechazarse. Si alguien escribiera “menor que” en vez de “menor o igual que”, la prueba lo detecta.»

«Cada caso tiene un ID, su criterio, los datos, el resultado esperado y el resultado obtenido en la ejecución real.»

### 3. Qué se probó y cómo (1 minuto)

**Muestras:** un archivo de prueba, por ejemplo `tests/hu-11-gestionar-productos.test.js`.

«Tenemos 101 pruebas en 15 archivos, uno por historia. 48 ejecutan el código real de la aplicación: las mismas funciones que usa la página publicada. Como esas funciones guardan en Firebase, durante la prueba reemplazamos Firebase por una base de datos en memoria. Así probamos la lógica sin internet y sin tocar los datos reales; es lo que se recomienda profesionalmente para pruebas unitarias.»

«Las otras 53 prueban reglas que en la aplicación están escritas dentro de las pantallas. Las replicamos en módulos aparte, revisamos que se comporten igual que la aplicación y quitamos las que repetían una prueba sobre el código real.»

### 4. Demo en vivo (2 minutos)

Sigue la sección «Demo en vivo paso a paso».

### 5. Resultados y limitaciones (1 a 2 minutos)

**Muestras:** el resumen al inicio del informe.

«Se ejecutaron 101 pruebas y las 101 aprobaron: el cumplimiento funcional es del 100 %. Cubren el 56,2 % de los criterios de aceptación. El resto depende de la interfaz o de Firebase real, que corresponde a pruebas de interfaz o de integración.»

«Además, al probar encontramos defectos reales: las ventas por producto suman las reposiciones gratuitas, la opción de recuperar contraseña aparece también para cuentas de cajera y cocina, y las contraseñas de esas cuentas se guardan sin cifrar. Encontrar defectos es justamente el objetivo de probar.»

«Como siguiente paso, extraeríamos la lógica de las pantallas a módulos que la página use, para que las 53 pruebas restantes también ejecuten el código real.»

## Historias para exponer

El profesor deja elegir la historia y luego pregunta por **cada uno de sus criterios** y pide cambiar código. Por eso aquí están las 15 historias con **todos** sus criterios (153), cada uno con su prueba o con el motivo por el que no la tiene, y un cambio de código en vivo por historia.

**Cómo leer cada tabla.** La columna «Cómo se probó» dice el caso, los datos y el resultado. «(real)» significa que la prueba ejecuta el código de la página (`db.js`, `utils.js`, `auth.js`); «(replicada)» significa que prueba la regla copiada en `public/shared/*-rules.js`. Cuando dice «Sin prueba unitaria», el motivo es uno de estos cinco, y conviene decirlo con estas palabras:

- **Interfaz:** es algo que se ve o se toca en la pantalla (un botón deshabilitado, una pestaña, un texto impreso). Una prueba unitaria no abre la pantalla.
- **Tiempo real:** necesita dos sesiones abiertas a la vez (caja y cocina) y Firebase real. Es una prueba de integración.
- **Servicio externo:** RENIEC, SUNAT o el correo de Firebase. No se llaman desde una prueba unitaria.
- **Permisos por rol:** lo controla `requireAuth` en el navegador al abrir la página.
- **Diferencia o no implementado:** el código de `main` no hace lo que dice el criterio; está registrado en el anexo (D-xx, DC-xx).

**Cambio en vivo.** Cada historia trae un cambio de una línea comprobado el 3/12/2026: se aplicó, se ejecutó `npx vitest run` y falló exactamente el caso indicado. Después de mostrarlo, `git restore .` deja todo como estaba.

**Orden sugerido si te dejan elegir:** HU-11, HU-02, HU-06, HU-13 y HU-01. Las cuatro primeras prueban sobre todo código real; HU-01 es la que más probablemente pregunten.

### HU-01 · Registrar pedido

**Qué es:** la cajera arma el pedido (productos, cantidades, detalle, modalidad de pago) y el sistema calcula el total. Prioridad 4, 8 puntos. **Archivo:** `tests/hu-01-registrar-pedido.test.js` · `npx vitest run hu-01` · 8 casos, todos replicados (`pedido-rules.js`; la lógica original está dentro de `public/cajera/registrar-pedido.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Solo se eligen productos disponibles | CP-HU01-01: `disponible=true` se acepta, `false` se rechaza (replicada). Que el botón se vea deshabilitado es interfaz. |
| CA02 | Al menos 1 producto | CP-HU01-02: lista vacía → `SIN_PRODUCTOS` (replicada). |
| CA03 | Cantidad de 1 a 10 | CP-HU01-03: 1 y 10 se aceptan; 0 y 11 se rechazan. Son los valores frontera (replicada). |
| CA04 | Detalle opcional, máximo 300 caracteres | CP-HU01-04: vacío y 300 se aceptan; 301 se rechaza (replicada). |
| CA05 | Total calculado automáticamente | Sin caso propio. CP-HU01-05 se eliminó (D-01): esperaba el total redondeado y `main` lo guarda sin redondear. El total sí se comprueba dentro de CP-HU01-10 (2 × S/ 15 = S/ 30). |
| CA06 | Una de cinco modalidades | CP-HU01-06: Efectivo, Yape, Plin, Transferencia e Híbrido se aceptan; Tarjeta se rechaza (replicada). |
| CA07 | Híbrido: la suma debe ser igual al total | Sin caso. CP-HU01-07 se eliminó (D-02): exigía dos medios como mínimo y `main` acepta uno solo si la suma es exacta. |
| CA08 | No verifica el pago, solo lo registra | CP-HU01-08: el borrador guarda Yape y Transferencia tal como se declararon (replicada). |
| CA09 | Solo se registra si está completo | CP-HU01-09: producto válido y modalidad vacía → `MODALIDAD_INVALIDA` (replicada). |
| CA10 | Queda con total y pago, listo para comprobante | CP-HU01-10: 2 hamburguesas a S/ 15, Efectivo → total 30, Efectivo, Pendiente (replicada). Que aún no se vea en cocina es flujo entre pantallas. |

**Cambio en vivo:** en `public/shared/pedido-rules.js`, línea 2, cambia `MAX_CANTIDAD_PRODUCTO = 10` por `11` → falla **CP-HU01-03**, porque 11 pasa a ser aceptado.

**Pregunta probable:** «¿Esto prueba la página?» → «Estas 8 prueban la regla copiada en `pedido-rules.js`, porque en la página la regla está dentro de los eventos del formulario y no se puede importar sin cambiar el código desplegado. Comparamos cada regla con `registrar-pedido.js` y quitamos las que no coincidían (D-01 y D-02).»

### HU-02 · Emitir comprobante de pago

**Qué es:** la cajera emite boleta o factura del pedido; se valida DNI o RUC y se numera el comprobante. Prioridad 4, 8 puntos. **Archivo:** `tests/hu-02-emitir-comprobante.test.js` · `npx vitest run hu-02` · 11 casos (2 reales: `incrementCorrelativo` de `db.js` y `numeroALetras` de `utils.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | RUC, razón social, domicilio y series ya configurados | Sin prueba unitaria: vienen de la configuración en Firestore y se ven en el comprobante (interfaz). |
| CA02 | Necesita un pedido ya registrado | Sin prueba unitaria: es el paso entre la pantalla de HU-01 y la de HU-02 (interfaz). |
| CA03 | Boleta o factura, nunca ambas | CP-HU02-01: Boleta y Factura se aceptan; Ticket se rechaza (replicada). |
| CA04 | Boleta con DNI o boleta simple | CP-HU02-02: ambas variantes válidas (replicada). |
| CA05 | Boleta simple solo hasta S/ 700 | CP-HU02-03: S/ 700 sí, S/ 700.01 no. CP-HU02-06: la boleta simple no guarda datos del cliente (`null`) (replicadas). Que la opción se deshabilite es interfaz. |
| CA06 | Sobre S/ 700, DNI obligatorio | CP-HU02-03: con S/ 700.01 la boleta simple no se permite (replicada). Que la pantalla fuerce la opción es interfaz. |
| CA07 | Validar DNI y autocompletar nombre | CP-HU02-04: solo 8 dígitos (12345678 sí; 1234567 y 1234567A no). CP-HU02-05: DNI 123 y nombre vacío → `DNI_INVALIDO` y `NOMBRE_NO_VALIDADO` (replicadas). La consulta a RENIEC es servicio externo. |
| CA08 | Boleta con importe único, sin IGV aparte | Sin prueba unitaria: es cómo se dibuja la boleta (interfaz). |
| CA09 | Validar RUC con SUNAT | CP-HU02-07: 11 dígitos y empresa ACTIVO-HABIDO; 10 dígitos y BAJA se rechazan (replicada). La consulta a SUNAT es externa. `main` no exige domicilio (D-03). |
| CA10 | Factura con valor de venta, IGV 18 % y total en letras | CP-HU02-09: S/ 118 → base 100 e IGV 18 (replicada). CP-HU02-12: 118 → «CIENTO DIECIOCHO Y 00/100 SOLES» y 35.50 → «TREINTA Y CINCO Y 50/100 SOLES» (real). |
| CA11 | Leyenda en las copias | Sin prueba unitaria: texto impreso (interfaz). |
| CA12 | Serie y correlativo automático | CP-HU02-10: B001 y 25 → `B001-000025` (replicada). CP-HU02-11: correlativos 24 y 7 → 25 y 8, guardados (real). |
| CA13 | Datos mínimos en todo comprobante | Sin prueba unitaria: contenido del documento impreso (interfaz). |
| CA14 | Al emitir, el pedido pasa a cocina | Sin prueba unitaria: aparece en otra pantalla en tiempo real. |

**Cambio en vivo:** en `public/shared/comprobante-rules.js`, línea 2, cambia `TASA_IGV = 0.18` por `0.10` → falla **CP-HU02-09** (el IGV ya no es 18). Alternativa: línea 10, `<=` por `<` → falla CP-HU02-03.

**Pregunta probable:** «¿Por qué probaron 700.01 y no 800?» → «Porque el error típico está en el límite. Con 800 no se distingue `<` de `<=`; con 700 y 700.01 sí.» Dato extra: `numeroALetras` escribe 21 como «VEINTE Y UN» (OBS-02); no se agregó caso porque el criterio no fija la redacción.

### HU-03 · Consultar pedidos

**Qué es:** la cajera ve los pedidos del día, su estado y sus indicadores, y confirma la entrega. Prioridad 4, 3 puntos. **Archivo:** `tests/hu-03-consultar-pedidos.test.js` · `npx vitest run hu-03` · 10 casos (3 reales: `onPedidosDelDia`, `calculateOrderState`, `confirmarEntregaPedido`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Los 10 más recientes del día | CP-HU03-01: 12 pedidos → devuelve 10, el primero es el más reciente (replicada). |
| CA02 | Buscar por comprobante; avisar si no hay | CP-HU03-02: F001 → A02, #A01 → A01, B999 → lista vacía (replicada). El aviso en pantalla es interfaz. |
| CA03 | Solo pedidos de hoy | CP-HU03-12: con fecha del sistema 27/11, entra el pedido del 27/11 08:00 y no el del 26/11 23:00 (real). |
| CA04 | Ver el detalle de un pedido | Sin prueba unitaria: ventana de detalle (interfaz). |
| CA05 | Estado general automático | CP-HU03-11: Pendiente+Pendiente → Pendiente; En preparación+Pendiente → En preparación; Listo+Pendiente → En preparación; Listo+Listo → Listo (real). |
| CA06 | La cajera solo lee, salvo entregar | CP-HU03-05: solo un pedido Listo habilita la entrega (replicada). Que no haya otros botones es interfaz. |
| CA07 | Cambios de cocina en tiempo real | Sin prueba unitaria: tiempo real con dos sesiones. Está diseñada como INT-HU03-CA07-01 en el anexo, sin ejecutar. |
| CA08 | Confirmar entrega solo si está Listo | CP-HU03-05 (replicada) y CP-HU03-13: un pedido Listo pasa a Entregado (real). |
| CA09 | Un Listo sigue en cocina hasta la entrega | Sin prueba unitaria: sincronización entre pantallas. Relacionado: CP-HU08-04 muestra que la cola de cocina incluye los Listo. |
| CA10 | Indicadores de reposición y devolución | CP-HU03-06: muestra «Devolución procesada» antes que otros, y «Con reposición» (replicada). |
| CA11 | Incidencias solo en Entregados; sin segunda reposición | CP-HU03-07: Listo no habilita nada, Entregado sí. CP-HU03-08: sobre una reposición solo se permite devolución (replicadas). |
| CA12 | La incidencia no cambia el estado del pedido | Cubierto en otras historias: CP-HU04-10 y CP-HU05-09 comprueban que el pedido sigue Entregado (real). CP-HU03-09 se quitó porque no podía fallar. |
| CA13 | Cómo es un pedido de reposición | Se prueba en HU-04 (CP-HU04-08) y HU-08 (CP-HU08-05). |
| CA14 | Registrar incidencias va en otras historias | Sin prueba: es una aclaración de alcance, no una regla. |
| CA15 | Una sola solución inicial por pedido | CP-HU03-10: con devolución o reposición previa, no ofrece ninguna acción (replicada). |

**Cambio en vivo:** en `public/shared/utils.js`, función `calculateOrderState`, cambia `if (p.estado === 'En preparación' || p.estado === 'Listo')` por `if (p.estado === 'En preparación')` → fallan **CP-HU03-11** y **CP-HU09-07**. Fallan dos porque la misma función la usan la caja y la cocina: buen argumento de que se prueba el código real.

**Pregunta probable:** «¿Por qué Listo + Pendiente da En preparación?» → «Porque el criterio dice que es En preparación si al menos uno avanzó y no todos están listos.»

### HU-04 · Registrar reposición

**Qué es:** la cajera repone, sin costo, un producto reclamado de un pedido entregado. Prioridad 3, 5 puntos. **Archivo:** `tests/hu-04-registrar-reposicion.test.js` · `npx vitest run hu-04` · 10 casos (3 reales sobre `registrarReposicion` de `db.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Pedido Entregado y sin pasar las unidades libres | CP-HU04-01: Entregado sí, Listo no. CP-HU04-02: 3 unidades con 1 ya repuesta → quedan 2; reclamar 2 sí, 3 no. CP-HU04-07: cantidad 0 se rechaza (replicadas). |
| CA02 | Motivo de lista fija; observación ≤ 250, mínimo 10 si es «Otro» | CP-HU04-03: «Otro» con «Corto» se rechaza. CP-HU04-04: 250 caracteres sí, 251 no (replicadas). |
| CA03 | Solo el mismo producto | CP-HU04-05: mismo producto sí, otro no (replicada). |
| CA04 | Si no está disponible, no se repone | CP-HU04-06: mismo producto con `disponible=false` → rechazado (replicada). Orientar a devolución es interfaz. |
| CA05 | No ofrece productos alternativos | Sin prueba unitaria: es que la pantalla no muestre otros productos (interfaz). CP-HU04-05 ya rechaza un producto distinto. |
| CA06 | Importe S/ 0.00 sin modalidad | CP-HU04-08: total 0 y modalidad «Sin costo (S/ 0.00)» (real). |
| CA07 | Crea un pedido nuevo vinculado | CP-HU04-08: «Reposición del pedido #025», estado Pendiente, vinculado al original (real). |
| CA08 | Prioridad en la cola de cocina | Cubierto en HU-08: CP-HU08-05 y CP-HU08-06 sobre `onPedidosCocina` (real). |
| CA09 | El original muestra «Con reposición» sin cambiar su estado | CP-HU04-10: `tieneReposicion=true`, 1 unidad repuesta, sigue Entregado (real). |
| CA10 | La reposición solo lleva los reemplazos | CP-HU04-09: una sola línea, 1 hamburguesa, Pendiente (real). |
| CA11 | No hay reposición de una reposición | Cubierto por CP-HU03-08, que usa la misma regla. |

**Cambio en vivo:** en `public/shared/incidencia-rules.js`, línea 11, cambia `>= 10` por `>= 5` → falla **CP-HU04-03**, porque «Corto» (5 letras) pasa a ser válido.

**Pregunta probable:** «¿Cómo prueban que se guarda en Firebase sin tocar la base real?» → «Con un Firebase falso en memoria (`tests/soporte/firebase-falso.js`). La función real escribe ahí y la prueba lee lo que quedó guardado.»

### HU-05 · Solicitar devolución

**Qué es:** la cajera registra la solicitud de reembolso con los datos para depositar al cliente. Prioridad 3, 3 puntos. **Archivo:** `tests/hu-05-solicitar-devolucion.test.js` · `npx vitest run hu-05` · 10 casos (3 reales sobre `solicitarDevolucion` de `db.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | No pasar las unidades libres | CP-HU05-01: 2 unidades con 1 repuesta → 1 sí, 2 no (replicada). |
| CA02 | Motivo, igual que en reposición | Cubierto por CP-HU04-03 y CP-HU04-04 (misma función). |
| CA03 | Monto calculado, no editable | CP-HU05-02: 2 × S/ 15 + 1 × S/ 5 = S/ 35 (replicada). Que no se pueda editar es interfaz. |
| CA04 | Yape, Plin o Transferencia; no Efectivo | CP-HU05-03: Efectivo se rechaza (replicada). |
| CA05 | Teléfono de 9 dígitos; cuenta 10–20 o CCI 20 | CP-HU05-04: 987654321 sí, 887654321 no (el código exige que empiece en 9, DC-01). CP-HU05-05: cuenta de 10 y CCI de 20 sí; 3 dígitos no (replicadas). |
| CA06 | Nombre y teléfono de contacto | CP-HU05-06: sin nombre y teléfono 123 → `CONTACTO_INVALIDO` (replicada). |
| CA07 | Crea la solicitud en estado Solicitada | CP-HU05-07: solicitud completa válida (replicada). CP-HU05-08: pedido #030, S/ 15, Yape, Ana Pérez → guardada como Solicitada (real). |
| CA08 | El pedido muestra «Devolución solicitada» sin cambiar su estado | CP-HU05-09: `estadoDevolucion=Solicitada`, 1 unidad devuelta, sigue Entregado (real). |
| CA09 | El administrador la ve para procesarla | Sin prueba unitaria: aparece en otra pantalla en tiempo real. |
| CA10 | Devolución sobre una reposición cierra el caso | CP-HU05-10: la solicitud queda marcada como de reposición y el pedido #030 original también pasa a «Devolución solicitada» (real). |

**Cambio en vivo:** en `public/shared/db.js`, función `solicitarDevolucion`, en el `updateDoc` que lleva `productos: productosActualizados`, cambia `estadoDevolucion: 'Solicitada'` por `'Pendiente'` → falla **CP-HU05-09**. Ojo: hay otro `'Solicitada'` más abajo (el del pedido raíz); el que se cambia es el primero.

**Pregunta probable:** «¿Por qué 887654321 es inválido si tiene 9 dígitos?» → «Porque el código de `main` exige que empiece en 9 (celular peruano). Es más estricto que el criterio y lo dejamos anotado como DC-01.»

### HU-06 · Procesar devolución

**Qué es:** el administrador registra el reembolso con su comprobante y se emite la nota de crédito. Prioridad 3, 3 puntos. **Archivo:** `tests/hu-06-procesar-devolucion.test.js` · `npx vitest run hu-06` · 9 casos (7 reales sobre `procesarDevolucion` de `db.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Lista de solicitudes pendientes | Sin prueba unitaria: listado en tiempo real (interfaz e integración). |
| CA02 | Ver el detalle | Sin prueba unitaria: interfaz. |
| CA03 | Registrar adjuntando el comprobante | CP-HU06-01: voucher.pdf con destino Yape válido → aceptado (replicada). Subir el archivo es interfaz. |
| CA04 | Sin archivo no se procesa | CP-HU06-02: sin archivo → `COMPROBANTE_OBLIGATORIO` (replicada). |
| CA05 | No valida el archivo ni conecta con el banco | Sin prueba: es la ausencia de una conexión; no hay función que ejecutar. |
| CA06 | Pasa a Procesada con fecha y hora | CP-HU06-07: estado Procesada y `fechaProcesado` registrada (real). |
| CA07 | Cambiar canal o corregir datos, conservando los originales | CP-HU06-03: cuenta de 3 dígitos → `DESTINO_INVALIDO` (replicada). CP-HU06-11: original Yape 987654321, real Plin 912345678 → guarda Plin y conserva el original (real). |
| CA08 | El pedido muestra «Devolución procesada» | CP-HU06-12: pedido con `estadoDevolucion=Procesada` y nota BC01-00000004 (real). |
| CA09 | Solo el administrador | Sin prueba unitaria: permisos por rol. |
| CA10 | No se puede revertir | CP-HU06-10: procesar dos veces → el segundo intento da «ya fue procesada» (real). |
| CA11 | Nota de crédito BC01/FC01 con código 06 o 07 | CP-HU06-08: boleta de S/ 30, se devuelven 30, último BC01 = 3 → BC01-00000004, código 06. CP-HU06-09: factura de S/ 30, se devuelven 15 → FC01-00000001, código 07 (real). El PDF y la leyenda son interfaz. |

**Cambio en vivo:** en `public/shared/db.js`, cambia `esDevolucionTotal ? '06' : '07'` por `esDevolucionTotal ? '07' : '06'` → fallan **CP-HU06-08** y **CP-HU06-09**.

**Pregunta probable:** «¿Cómo decide si es total o parcial?» → «Compara el monto devuelto con el total del pedido; si la diferencia es menor a 5 céntimos es total (06), si no, parcial (07).»

### HU-07 · Gestionar disponibilidad de productos

**Qué es:** cocina marca cada producto como disponible o no. Prioridad 4, 3 puntos. **Archivo:** `tests/hu-07-disponibilidad.test.js` · `npx vitest run hu-07` · 2 casos, ambos reales (`updateProductoDisponibilidad` de `db.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Lista con nombre, precio y estado | Sin prueba unitaria: interfaz. |
| CA02 | Alternar con una acción | CP-HU07-03: se marca No disponible y luego Disponible; solo cambia ese campo (real). |
| CA03 | Se refleja de inmediato en caja | Sin prueba unitaria: tiempo real entre pantallas. |
| CA04 | No modifica pedidos ya registrados | CP-HU07-04: un pedido en preparación con ese producto queda idéntico (real). |
| CA05 | Sin motivo obligatorio | Sin prueba unitaria: es que la pantalla no pida motivo (interfaz). La función solo recibe id y estado. |
| CA06 | No se reinicia al cambiar de día | Sin prueba unitaria: depende de lo guardado en Firestore de un día a otro (integración). |
| CA07 | Solo cocina cambia la disponibilidad | Sin prueba unitaria: permisos por rol. |
| CA08 | Todos visibles, sin filtro | Sin prueba unitaria: interfaz. |

**Cambio en vivo:** en `public/shared/db.js`, cambia `await updateDoc(pDoc, { disponible });` por `await updateDoc(pDoc, { disponible: true });` → falla **CP-HU07-03**.

**Pregunta probable:** «¿Por qué solo dos casos?» → «Porque seis de los ocho criterios son de pantalla, tiempo real o permisos. La lógica de esta historia es una sola función y la probamos en ida y vuelta.»

### HU-08 · Visualizar pedidos en cocina

**Qué es:** cocina ve la cola de pedidos en orden de prioridad. Prioridad 4, 3 puntos. **Archivo:** `tests/hu-08-pedidos-cocina.test.js` · `npx vitest run hu-08` · 3 casos, todos reales (`onPedidosCocina` de `db.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Muestra Pendiente, En preparación y Listo; no Entregados | CP-HU08-04: 7 pedidos, uno Entregado → llegan los 6 restantes (real). |
| CA02 | Código, hora, productos y detalle | Sin prueba unitaria: interfaz. |
| CA03 | Reposiciones antes de los pendientes | CP-HU08-05: reposiciones 10:30 y 11:00 y pendiente normal 10:00 → orden repo 10:30, repo 11:00, normal (real). |
| CA04 | Un pedido En preparación no se mueve | CP-HU08-06: llega una reposición a las 12:00 y los dos En preparación siguen primeros (real). |
| CA05 | Color distintivo para reposición | Sin prueba unitaria: interfaz. |
| CA06 | Pedidos nuevos aparecen sin recargar | Sin prueba unitaria: tiempo real. |
| CA07 | Al entregar, desaparece | Sin prueba unitaria: dos sesiones. Relacionado: CP-HU08-04 confirma que un Entregado no entra en la cola. |
| CA08 | Cocina solo visualiza | Sin prueba unitaria: interfaz. |
| CA09 | Sin entregados ni días anteriores | CP-HU08-04 cubre los entregados. Ojo: `onPedidosCocina` filtra por estado, no por fecha. |

**Cambio en vivo:** en `public/shared/db.js`, función `onPedidosCocina`, cambia `p.esReposicion) return 2;` por `return 3;` → falla **CP-HU08-05**, porque la reposición deja de ir antes que el pedido normal.

**Pregunta probable:** «¿En qué orden van los En preparación?» → «Por hora de registro. El criterio dice por el momento en que cocina los tomó; esa diferencia está anotada como D-05.»

### HU-09 · Actualizar estado de productos

**Qué es:** cocina avanza el estado de cada producto y el estado general se recalcula. Prioridad 4, 3 puntos. **Archivo:** `tests/hu-09-estado-productos.test.js` · `npx vitest run hu-09` · 7 casos (1 real: `calculateOrderState`; el resto sobre `cocina-rules.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Ciclo según el tipo de producto | CP-HU09-01: con preparación, Pendiente → En preparación → Listo. CP-HU09-02: servicio inmediato, Pendiente → Listo (replicadas). |
| CA02 | Avanza de uno en uno, sin saltos | CP-HU09-03: avanza paso a paso y Listo ya no avanza (replicada). |
| CA03 | Cambio con una acción directa | Sin prueba unitaria: tocar el botón (interfaz). |
| CA04 | Botón «Iniciar preparación del pedido» | CP-HU09-04: solo se habilita si nada avanzó. CP-HU09-05: mueve el preparado y deja igual el servicio inmediato (replicadas). |
| CA05 | El cambio aplica a toda la cantidad | Sin prueba unitaria: el estado se guarda por línea de producto; no hay una regla aparte que probar. |
| CA06 | Estado general recalculado | CP-HU09-07: Pendientes → Pendiente; gaseosa Lista → En preparación; ambas Listas → Listo (real). |
| CA07 | Cocina no fija el estado general | Sin prueba unitaria: no existe ese botón (interfaz). |
| CA08 | Se ve en tiempo real | Sin prueba unitaria: tiempo real. |
| CA09 | Sin retroceso | CP-HU09-06: un servicio inmediato Listo no tiene estado siguiente (replicada). También CP-HU09-03. |
| CA10 | Solo pedidos visibles en cocina | Sin prueba unitaria: depende de la cola (relacionado con CP-HU08-04). |
| CA11 | Cocina no marca Entregado | Sin prueba unitaria: permisos e interfaz. |

**Cambio en vivo:** en `public/shared/cocina-rules.js`, línea 35, cambia `? 'Listo' : null` por `? 'En preparación' : null` → falla **CP-HU09-02**. Si prefieres código real, usa el cambio de HU-03 en `calculateOrderState`: falla CP-HU09-07.

**Pregunta probable:** «¿Cómo prueban que no se salta etapas?» → «CP-HU09-03 pide el siguiente estado desde cada etapa y comprueba que sea solo la siguiente; desde Listo no hay siguiente.»

### HU-10 · Gestionar usuarios

**Qué es:** el administrador crea y elimina las cuentas de cajera y cocina. Prioridad 3, 5 puntos. **Archivo:** `tests/hu-10-gestionar-usuarios.test.js` · `npx vitest run hu-10` · 8 casos (7 reales sobre `crearCuentaOperativa` y `eliminarCuentaOperativa` de `db.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Máximo una cajera y una cocina | CP-HU10-07: rol admin rechazado. CP-HU10-08: segunda cajera → «Ya existe una cuenta activa» (real). |
| CA02 | Tarjetas por rol, sin selector | Sin prueba unitaria: interfaz. |
| CA03 | Usuario de 4 a 20 letras o números; contraseña ≥ 6 | CP-HU10-09: `abc`, 21 letras, `caja 01` y `caja!` se rechazan; `coc1` se crea. CP-HU10-10: `12345` se rechaza (real). |
| CA04 | Usuario único | CP-HU10-11: existe `Equipo01` y se intenta `EQUIPO01` → «ya está siendo utilizado» (real). La validación mientras escribes es interfaz. |
| CA05 | Dominio @burger.local | CP-HU10-12: `Caja01` → `caja01@burger.local` en Authentication y en Firestore (real). |
| CA06 | Eliminar purga Firestore y Authentication | CP-HU10-13: se crea, se elimina y se vuelve a crear `Caja01` sin conflicto (real). |
| CA07 | Cierre forzado de la sesión eliminada | Sin prueba unitaria: dos navegadores en tiempo real. |
| CA08 | El historial no cambia | Sin caso. Se podría agregar uno igual a CP-HU11-12: eliminar la cuenta y comprobar que un pedido con ese usuario queda igual. |
| CA09 | Cajera y cocina no recuperan contraseña | CP-HU10-06: `cocina1` → sin recuperación (replicada). |

**Cambio en vivo:** en `public/shared/db.js`, cambia `if (passwordLimpia.length < 6) {` por `< 5` → falla **CP-HU10-10** (la contraseña `12345` pasa a ser aceptada).

**Pregunta probable:** «¿Encontraron algún problema?» → «Sí: `crearCuentaOperativa` guarda la contraseña en texto plano en Firestore (OBS-01). No rompe ningún criterio, pero es un riesgo de seguridad.»

### HU-11 · Gestionar productos

**Qué es:** el administrador crea, modifica y elimina productos del menú. Prioridad 3, 5 puntos. **Archivo:** `tests/hu-11-gestionar-productos.test.js` · `npx vitest run hu-11` · 8 casos, todos reales (`crearProducto`, `actualizarProducto`, `eliminarProducto` de `db.js` y `normalizarTipo` de `utils.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Nombre, precio positivo y tipo; id interno | CP-HU11-06: nombre vacío y precios 0, -1 y `abc` se rechazan. CP-HU11-07: «  Papas fritas » a 7.5 → nombre sin espacios y Servicio inmediato. CP-HU11-13: seis formas de escribir el tipo se normalizan. El id lo genera Firestore (real). |
| CA02 | Nombre único sin importar mayúsculas ni espacios | CP-HU11-08: existe «Hamburguesa Royal» y se intenta « hamburguesa ROYAL » → rechazado (real). Los espacios repetidos en medio no se ignoran (DC-02). |
| CA03 | Disponible al crearse | CP-HU11-07: queda `disponible=true` (real). |
| CA04 | Modificar nombre y precio; el id no cambia | CP-HU11-09: precio 19.9 y mismos ids. CP-HU11-10: renombrar a «HAMBURGUESA royal» → rechazado (real). |
| CA05 | El tipo no se edita | CP-HU11-11: se envía otro tipo al actualizar y sigue Con preparación (real). |
| CA06 | Modificar no altera pedidos registrados | Sin caso. Se podría agregar uno como CP-HU11-12 pero con `actualizarProducto`. |
| CA07 | Eliminado deja de mostrarse; el nombre queda libre | Sin prueba unitaria: dejar de mostrarse es interfaz. |
| CA08 | Eliminar no altera el historial | CP-HU11-12: el producto desaparece y el pedido que lo tenía queda idéntico (real). |
| CA09 | Reportes agrupan por id | Sin prueba unitaria: la agrupación está dentro de `public/admin/reportes.js`, no en una función que se pueda importar. |

**Cambio en vivo:** en `public/shared/db.js`, cambia `disponible: true, // CA03` por `disponible: false, // CA03` → falla **CP-HU11-07**.

**Pregunta probable:** «¿Cómo prueban que el tipo no cambia?» → «CP-HU11-11 manda un tipo distinto a `actualizarProducto` y luego lee el producto guardado: sigue siendo Con preparación, porque la función solo actualiza nombre y precio.»

### HU-12 · Consultar ganancias e incidencias

**Qué es:** el administrador consulta ventas, reembolsos e incidencias en un rango de fechas. Prioridad 3, 8 puntos. **Archivo:** `tests/hu-12-reportes.test.js` · `npx vitest run hu-12` · 5 casos (2 reales: `getPedidosRango` y `getDevolucionesRango` de `db.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Cualquier rango de fechas | CP-HU12-01: 01–27 válido, 27–01 inválido (replicada). CP-HU12-05: rango 01/11–30/11 incluye 01/11 00:00 y 30/11 23:59, y excluye 31/10 23:59 y 01/12 00:00 (real). |
| CA02 | Por defecto, hoy | Sin prueba unitaria: interfaz. |
| CA03 | Pestañas Ganancias e Incidencias | Sin prueba unitaria: interfaz. |
| CA04 | Total vendido sin contar reposiciones | CP-HU12-02: S/ 30 + S/ 20 + reposición S/ 0 → S/ 50 (replicada). |
| CA05 | Cobrado por modalidad | CP-HU12-02: Efectivo 30, Yape 10, Plin 10, Transferencia 0 (replicada). |
| CA06 | Ventas por producto y desglose | Sin caso. CP-HU12-03 se eliminó (D-09): `main` suma las reposiciones en las ventas por producto (DC-03). |
| CA07 | La devolución cuenta en la fecha en que se pagó | CP-HU12-06: solicitada 20/10 y pagada 05/11 → aparece en noviembre; la solicitada y pagada en octubre no (real). |
| CA08 | Listado de reposiciones | Sin prueba unitaria: interfaz. |
| CA09 | Listado de devoluciones | Sin prueba unitaria: interfaz. |
| CA10 | Abrir o descargar el comprobante | Sin prueba unitaria: interfaz. |
| CA11 | Resumen por motivo | CP-HU12-04: 2 «Producto incorrecto» y 1 «Otro» (replicada). |
| CA12 | Solo consulta | Sin prueba unitaria: interfaz. |
| CA13 | Solo el administrador | Sin prueba unitaria: permisos por rol. |
| CA14 | Sin exportación | Sin prueba: es la ausencia de un botón. |

**Cambio en vivo:** en `public/shared/db.js`, función `getPedidosRango`, cambia `return t >= inicioMs && t <= finMs;` por `return t > inicioMs && t <= finMs;` → falla **CP-HU12-05**, porque el pedido del 01/11 a las 00:00 queda fuera. Es el mejor ejemplo de valor frontera.

**Pregunta probable:** «¿Por qué probaron 23:59 y 00:00?» → «Porque son el último y el primer instante del rango; si el código usa `>` en vez de `>=`, el pedido del primer minuto se pierde.»

### HU-13 · Iniciar sesión

**Qué es:** administrador, cajera y cocina entran con sus credenciales y cada uno va a su pantalla. Prioridad 4, 3 puntos. **Archivo:** `tests/hu-13-iniciar-sesion.test.js` · `npx vitest run hu-13` · 8 casos (7 reales: `login`, `getUserRole`, `redirectToRoleHome` de `auth.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Dos campos; el rol sale de la credencial | CP-HU13-14: correos de admin, cajera y cocina → admin, cajera, cocina (real). Los dos campos en pantalla son interfaz. |
| CA02 | El administrador entra con su correo | CP-HU13-09: `admin@empresa.pe` → rol admin (real). |
| CA03 | Cajera y cocina con usuario o con el dominio | CP-HU13-10: `Cajera01` y `cajera01@burger.local` autentican el mismo correo (real). |
| CA04 | Mensaje genérico ante error | CP-HU13-11: contraseña errónea de admin y de cajera, correo inexistente y campos vacíos → «Credenciales inválidas.» en los cuatro (real). |
| CA05 | Cuenta no creada = credencial inválida | CP-HU13-12: `cocina01` existe en Authentication pero no en Firestore → mensaje genérico, cierra la sesión y no guarda rol (real). |
| CA06 | Redirige según el rol | CP-HU13-13: cajera, cocina y admin van a su ruta (real). |
| CA07 | Cada rol solo accede a lo suyo | CP-HU13-06: la cajera tiene su permiso y no el de admin (replicada). Bloquear una URL escrita a mano lo hace `requireAuth` en el navegador. |
| CA08 | La sesión se mantiene | CP-HU13-15: tras el login queda `currentUserRole=cajera` (real). Que siga al recargar depende de Firebase en el navegador. |
| CA09 | Una sola sesión por cuenta | **No está implementado** en `main` (D-10, D-11, DC-05). |
| CA10 | Sin bloqueo por intentos | Sin prueba unitaria: no hay bloqueo que probar; los intentos contra Firebase real son integración. |

**Cambio en vivo:** en `public/shared/auth.js`, función `redirectToRoleHome`, cambia `'../cocina/pedidos.html'` por `'../cocina/index.html'` → falla **CP-HU13-13**.

**Pregunta probable:** «¿Por qué no probaron la sesión única?» → «Porque la aplicación no la implementa. Había pruebas sobre un token que no existe en el código desplegado y las quitamos; lo dejamos registrado como diferencia.»

### HU-14 · Cerrar sesión

**Qué es:** cualquier usuario cierra su sesión. Prioridad 4, 1 punto. **Archivo:** `tests/hu-14-cerrar-sesion.test.js` · `npx vitest run hu-14` · 1 caso real (`logout` de `auth.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | Opción visible en toda pantalla | Sin prueba unitaria: interfaz. |
| CA02 | Cierra de inmediato y vuelve al login | CP-HU14-03: ejecuta `signOut`, borra la sesión local y redirige a `../login/index.html` (real). |
| CA03 | Sin «¿estás seguro?» | Sin prueba unitaria: interfaz. |
| CA04 | No se vuelve con «atrás» | Sin prueba unitaria: es el botón del navegador (D-12). |
| CA05 | No afecta las otras sesiones | Sin prueba unitaria: dos dispositivos (D-13). |

**Cambio en vivo:** en `public/shared/auth.js`, función `logout`, borra la línea `sessionStorage.clear();` que está dentro del `try` → falla **CP-HU14-03**, porque la sesión local ya no queda vacía.

**Pregunta probable:** «¿Una sola prueba basta?» → «Para la parte lógica sí: la función hace tres cosas y la prueba comprueba las tres. Los otros cuatro criterios son de pantalla o del navegador.»

### HU-15 · Recuperar contraseña (administrador)

**Qué es:** el administrador recibe un enlace por correo para cambiar su contraseña. Prioridad 3, 3 puntos. **Archivo:** `tests/hu-15-recuperar-password.test.js` · `npx vitest run hu-15` · 1 caso replicado (`auth-rules.js`; la lógica original está en `public/login/login.js`).

| CA | Qué exige | Cómo se probó |
| --- | --- | --- |
| CA01 | La opción aparece solo con correo | CP-HU15-01: `admin@empresa.pe` sí, `cajera01` no (replicada). Ojo: `main` muestra la opción con cualquier texto que tenga `@`, incluido `@burger.local` (D-14, DC-04). |
| CA02 | Envía el enlace con Firebase | Sin prueba unitaria: servicio externo (correo real). |
| CA03 | Mensaje neutro | Sin prueba unitaria: interfaz. |
| CA04 | Nueva contraseña de al menos 6 | Sin prueba unitaria: la página de cambio es de Firebase. |
| CA05 | Enlace de un solo uso y con expiración | Sin prueba unitaria: comportamiento de Firebase. |
| CA06 | Cierra sesiones anteriores | No implementado (DC-05). |
| CA07 | Sin esta opción para cajera y cocina | Sin caso propio; lo muestra CP-HU15-01 con `cajera01`, que el informe registra en CA01. |

**Cambio en vivo:** en `public/shared/auth-rules.js`, cambia `return normalizado.valido && normalizado.esAdmin;` por `return normalizado.valido;` → fallan **CP-HU15-01** y **CP-HU10-06** (las dos usan la misma regla).

**Pregunta probable:** «¿Por qué casi nada está probado?» → «Porque casi todo lo hace Firebase: envía el correo, gestiona el enlace y su expiración. Lo único propio es decidir a quién se le ofrece la opción, y eso sí está probado.»

## Demo en vivo paso a paso

La demo muestra en dos minutos que las pruebas detectan errores de verdad. Prepárala antes de que te toque.

**Antes de empezar** (en tu PC, en la carpeta del repositorio):

1. `git pull` y `npm install`.
2. `npx vitest --ui` y abre la dirección **con el token** que aparece en la terminal (`Ctrl + clic`).
3. Abre `public/shared/db.js` en VS Code y ubica la línea `disponible: true, // CA03` dentro de `crearProducto`.

**Durante la exposición:**

1. Muestra la interfaz: «15 archivos, uno por historia, y 101 pruebas en verde».
2. Despliega `hu-11-gestionar-productos.test.js` y muestra el caso CP-HU11-07: «comprueba que un producto nuevo queda Disponible, como pide el criterio CA03».
3. Cambia `true` por `false` en esa línea de `db.js` y guarda con `Ctrl + S`.
4. Señala la prueba en rojo: «simulamos un error en el código real y la prueba lo detectó al instante».
5. Vuelve a poner `true` y guarda: todo regresa a verde.

**Después:** ejecuta `git status`. Si `db.js` aparece modificado, restáuralo con `git restore public/shared/db.js` y no hagas commit de ese cambio.

## Cambios de código en vivo

El profesor puede pedir que modifiques código o pruebas delante de él. Estos siete ejercicios cubren lo más probable; cada uno se probó en el repositorio y da el resultado indicado. Practícalos hasta hacerlos sin mirar.

**Regla de oro:** antes de cambiar algo, di qué esperas que pase (qué prueba fallará o pasará). Después ejecuta y compara. Al terminar, deja todo como estaba con `git restore .`, que borra todos los cambios sin commit.

**Cómo leer un fallo:** Vitest muestra el caso en rojo, la línea del `expect` que falló y, debajo, `Expected` (lo que la prueba esperaba) y `Received` (lo que devolvió el código). Si el código está mal, se corrige el código; si cambió el requisito, se corrige la prueba.

### Ejercicio 1 · Ejecutar una historia, un criterio o un caso

```powershell
npx vitest run hu-01                # toda la historia → 8 passed
npx vitest run hu-01 -t CA03        # un criterio → 1 passed | 7 skipped
npx vitest run -t CP-HU01-03        # un caso → 1 passed | 100 skipped
```

Vitest acepta una parte del nombre del archivo, así que basta con el número de la historia; `-t` filtra por el texto del título. Para otra historia se cambia el número: `hu-02`, `hu-11`… El caso por ID no necesita la historia porque cada ID es único. Agrega `--reporter=verbose` para ver el nombre de cada caso.

Cuidados: escribe `hu-01` y no `hu-1` (con `hu-1` corren las historias 10 a 15), y `CA03` y no `CA3` (no coincide con ninguna prueba). Sin la historia, `-t CA03` ejecuta el CA03 de las 15 historias.

### Ejercicio 2 · Romper el código y ver qué prueba lo detecta

Abre `public/shared/comprobante-rules.js`, busca `total <= LIMITE_BOLETA_SIMPLE` y cambia `<=` por `<`. Guarda y ejecuta `npx vitest run`.

Resultado: falla `CP-HU02-03 · CA05 y CA06 · Aplica el límite exacto de S/ 700`, porque con `<` una boleta de exactamente S/ 700 ya no se permite. Explica: «la prueba de valor frontera detectó el error». Restaura con `git restore .`.

Otras líneas para romper, ya probadas:

| Archivo | Cambio | Prueba que falla |
| --- | --- | --- |
| `public/shared/db.js` | `disponible: true, // CA03` → `false` | CP-HU11-07 |
| `public/shared/utils.js` | `if (todosListos) return 'Listo';` → `'Pendiente'` | CP-HU03-11 y CP-HU09-07 |
| `public/shared/db.js`, línea 115 (`incrementCorrelativo`) | `+ 1` → `+ 2` | CP-HU02-11 |
| `public/shared/pedido-rules.js` | `cantidad <= MAX_CANTIDAD_PRODUCTO` → `<` | CP-HU01-03 |

En `db.js` la expresión `+ 1` aparece dos veces: la de la línea 115 es el correlativo de boletas y facturas; la de la línea 129 es el de notas de crédito y hace fallar también las pruebas de HU-06.

### Ejercicio 3 · Agregar un caso sobre el código de la aplicación

En `tests/hu-11-gestionar-productos.test.js`, dentro de `describe('Código de la aplicación', …)`, agrega después del último `it`:

```javascript
it('CP-HU11-14 · CA01 · Redondea el precio a dos decimales', async () => {
  const creado = await crearProducto({ nombre: 'Té helado', precio: '4.456', tipo: 'Servicio inmediato' });
  expect(leer('productos', creado.id).precio).toBe(4.46);
});
```

Resultado: pasa. Explica las tres partes de toda prueba: **preparar** los datos, **ejecutar** la función y **comprobar** el resultado con `expect`.

### Ejercicio 4 · Agregar un caso sobre una regla replicada

En `tests/hu-02-emitir-comprobante.test.js`, dentro de `describe('Reglas replicadas', …)`:

```javascript
it('CP-HU02-13 · CA05 · No permite boleta simple con total cero', () => {
  expect(puedeEmitirBoletaSimple(0)).toBe(false);
});
```

Resultado: pasa. Los IDs nuevos siguen la numeración de cada HU: en HU-02 el último es CP-HU02-12 y en HU-11, CP-HU11-13.

### Ejercicio 5 · Escribir una prueba que encuentra un defecto

En la sección «Código de la aplicación» de `tests/hu-02-emitir-comprobante.test.js`:

```javascript
it('CP-HU02-14 · CA10 · Escribe 21 en letras', () => {
  expect(numeroALetras(21)).toBe('VEINTIUN Y 00/100 SOLES');
});
```

Resultado: **falla**, con `Expected: "VEINTIUN Y 00/100 SOLES"` y `Received: "VEINTE Y UN Y 00/100 SOLES"`. Explica: «la prueba encontró un error real: los números del 21 al 29 se escriben mal en el comprobante. No se cambia la prueba para que pase; se registra el defecto y se corrige el código». Es la observación OBS-02 del anexo.

### Ejercicio 6 · Cambiar un requisito

Si el profesor dice «ahora se permiten hasta 15 unidades por producto»:

1. En `public/shared/pedido-rules.js` cambia `MAX_CANTIDAD_PRODUCTO = 10` por `15` y ejecuta: falla CP-HU01-03, porque todavía espera que 11 se rechace.
2. Actualiza la prueba en `tests/hu-01-registrar-pedido.test.js`: los valores frontera pasan a ser 15 (aceptar) y 16 (rechazar), y el título dice «1 y 15, pero rechaza 0 y 16».
3. Ejecuta de nuevo: 101 aprobadas.

Aclara: en la página real este límite está escrito dentro de `public/cajera/registrar-pedido.js` (líneas 76 y 95), así que también habría que cambiarlo allí. Por eso conviene extraer esas reglas a un módulo que la pantalla y la prueba compartan.

### Ejercicio 7 · Explicar una prueba que señale el profesor

Cualquier caso se lee igual: el `describe` indica la historia y la sección; el título del `it` da el ID, el criterio y qué se comprueba; dentro están los datos de entrada y cada `expect` con el resultado esperado. Practica con CP-HU01-03 (cantidades 0, 1, 10 y 11) y CP-HU04-08 (reposición sin costo).

## Números que hay que saber

Si solo recuerdas una frase: **101 pruebas, 101 aprobadas; 48 sobre el código real; cubren el 56 % de los criterios.**

| Dato | Valor |
| --- | --- |
| Historias de usuario | 15 |
| Criterios de aceptación | 153 |
| Pruebas ejecutadas | 101 |
| Aprobadas / fallidas | 101 / 0 |
| Sobre el código de la aplicación | 48 |
| Sobre reglas replicadas | 53 |
| Archivos de prueba (uno por historia) | 15 |
| Cumplimiento funcional | 100 % |
| Cobertura de criterios | 56,2 % (86 de 153) |
| Criterios con prueba sobre el código real | 45 de 153 (29,4 %) |
| Casos eliminados | 35: 14 diferían de la aplicación, 20 repetían una prueba sobre el código real y 1 no podía fallar |
| Alteraciones del código detectadas por las pruebas | 11 de 11 |
| Tiempo de ejecución de todas las pruebas | menos de 1 segundo |
| Estado final del informe | Aprobado con observaciones |

## Preguntas probables y respuestas

Responde corto y con un ejemplo. Si no sabes algo, dilo y muéstralo en el informe o el anexo.

**¿Qué es una prueba unitaria?** Una prueba que ejecuta una sola función aislada con datos controlados y compara el resultado con el esperado. No abre la página ni depende de servicios externos.

**¿Por qué son automatizadas?** Están escritas como código, se ejecutan con un solo comando y Vitest decide PASS o FAIL con las aserciones, sin que nadie revise a mano.

**¿Por qué no prueban contra Firebase real?** Una prueba unitaria debe ser aislada y rápida. Conectarse a la base de datos real corresponde a las pruebas de integración. Además, así no se ensucian los datos de la aplicación.

**¿Cómo saben que las pruebas sirven y no pasan siempre?** Alteramos a propósito 11 líneas del código, una por vez, y en los 11 casos falló la prueba correspondiente. Está en el anexo, y la demo lo muestra en vivo.

**¿Estas pruebas ejecutan el código del sistema?** 48 sí, directamente. Las otras 53 prueban reglas que en el sistema están dentro de las pantallas; las replicamos y revisamos que se comportan igual. El siguiente paso es extraerlas para que la pantalla y la prueba usen la misma función.

**¿Por qué la cobertura es solo del 56 %?** Porque muchos criterios dependen de la pantalla, del tiempo real o de servicios externos como RENIEC y SUNAT. Eso no se puede verificar con pruebas unitarias; corresponde a pruebas de interfaz o integración.

**¿Cómo eligieron los datos de prueba?** Con valores frontera: justo en el límite de cada regla y a ambos lados. Por ejemplo, cantidades 0, 1, 10 y 11 cuando se permiten de 1 a 10.

**¿Encontraron errores?** Sí. Las ventas por producto suman las reposiciones gratuitas, la recuperación de contraseña aparece para cuentas de cajera y cocina, y las contraseñas de esas cuentas se guardan sin cifrar. Están registrados en el anexo.

**¿Por qué eliminaron casos?** Quitamos 35: 14 esperaban un comportamiento distinto del que tiene la aplicación, 20 repetían algo que ya prueba un caso sobre el código real y 1 no podía fallar nunca. Preferimos menos pruebas, pero que cada una aporte evidencia; el motivo de cada caso está en el anexo.

**¿Por qué el estado es «Aprobado con observaciones» y no «Aprobado»?** Porque todas las pruebas pasaron, pero hay dos observaciones: 67 criterios no tienen prueba unitaria porque dependen de la interfaz o de servicios externos, y 53 casos prueban reglas replicadas en lugar del código de la aplicación.

**Si una prueba falla, ¿la cambias para que pase?** Solo si cambió el requisito. Si el requisito sigue igual, la prueba está haciendo su trabajo: se corrige el código. Ejemplo: el número 21 en letras (ejercicio 5).

**Si cambio una regla en la prueba, ¿cambia la página?** No. Las pruebas solo ejecutan el código; para cambiar la página hay que modificar la aplicación y publicarla. En las reglas replicadas, además, la regla real está en el archivo de la pantalla (ejercicio 6).

## Frases que no hay que decir

Estas frases suenan bien, pero el profesor puede desmentirlas con el informe en la mano.

| No digas | Por qué | Di en su lugar |
| --- | --- | --- |
| «La página pasa 101 pruebas unitarias.» | Solo 48 ejecutan el código de la página. | «101 pruebas aprobadas; 48 ejecutan el código real del sistema.» |
| «El sistema está 100 % probado.» | El 100 % es de las pruebas ejecutadas, no de los criterios. | «El 100 % de las pruebas pasó y cubren el 56 % de los criterios.» |
| «Probamos con la base de datos.» | Firebase está simulado en memoria. | «Probamos la lógica con Firebase simulado; la conexión real es tarea de integración.» |
| «No encontramos errores.» | Sí se encontraron defectos en la aplicación. | «Encontramos tres defectos y los registramos.» |
| «Las pruebas están aprobadas para producción.» | El estado es «Aprobado con observaciones» y faltan las pruebas de interfaz e integración. | «Las pruebas unitarias están completas para esta etapa; faltan interfaz e integración.» |

## Autoevaluación

Responde en voz alta sin mirar el documento. Marca cada pregunta cuando la puedas explicar con tus palabras y un ejemplo.

- [ ] ¿Qué diferencia hay entre una prueba unitaria y una prueba de interfaz?
- [ ] ¿Qué hace que una prueba sea automatizada?
- [ ] ¿Qué es una aserción? Da un ejemplo del proyecto.
- [ ] ¿Por qué se prueban 0, 1, 10 y 11 en la cantidad por producto?
- [ ] ¿Qué es Firebase simulado y por qué se usa?
- [ ] ¿Qué diferencia hay entre «código de la aplicación» y «reglas replicadas»?
- [ ] ¿Cuántas pruebas hay, cuántas aprobaron y cuántas ejecutan el código real?
- [ ] ¿Cómo se calculan el cumplimiento funcional y la cobertura de criterios, y cuánto dan?
- [ ] ¿Cómo demuestras que las pruebas detectan errores?
- [ ] ¿Qué defectos encontraron?
- [ ] ¿Por qué el estado final es «Aprobado con observaciones» y cuáles son las observaciones?
- [ ] ¿Cuál sería el siguiente paso para mejorar las pruebas?
- [ ] ¿Puedes romper una regla y decir antes qué prueba fallará?
- [ ] ¿Puedes agregar un caso nuevo con el ID correcto y hacerlo pasar?
- [ ] ¿Sabes leer `Expected` y `Received` en un fallo y decidir si se corrige el código o la prueba?
- [ ] ¿Puedes explicar HU-11, HU-02 y HU-06: qué hacen, qué criterios se prueban con qué datos y cuáles no se prueban y por qué?

Si dudas en alguna, vuelve a «Conceptos clave» o a «Preguntas probables y respuestas».
