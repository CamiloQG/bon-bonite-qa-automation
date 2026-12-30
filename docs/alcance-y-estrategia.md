# Alcance y estrategia de pruebas — Bon-Bonite

Fecha de revisión: 2026-12-30  
URL revisada: https://www.bon-bonite.com/  
Destino del código: proyecto local `bon-bonite-qa`; repositorio remoto aún no definido.

## Contexto del ejercicio

El enunciado solicita preparar un único archivo XLSX con una pestaña de alcance y estrategia y una pestaña por escenario automatizado. También solicita automatizar tres escenarios, incluido uno de compra de producto, probar el registro y la modificación de datos del usuario, e incluir la URL del repositorio publicado.

El XLSX no se crea en esta fase porque primero se debe confirmar el alcance ejecutable y la arquitectura de automatización.

## Estado observado en el sitio

La revisión pública del sitio permitió observar:

- Home con acceso a Shoes, Handbags y Contact Us.
- Catálogos de zapatos y bolsos con ordenamiento, filtros y productos paginados.
- Ficha de producto con referencia, precio, color, talla, cantidad y botón Add to cart.
- Carrito con total, notas de pedido, estimación de envío y acceso a checkout.
- Selector de idioma y moneda, búsqueda y promoción de primera compra.
- Formulario de contacto.
- Políticas de términos, privacidad, devoluciones y envíos.

En la revisión interactiva posterior se confirmó la presencia de registro, Mi cuenta, modificación de datos, PQRS, cinturones, accesorios, outlet y bonos de regalo en la URL objetivo. El registro se ejecutó con éxito; la modificación de datos queda pendiente para el siguiente caso.

## Alcance propuesto

### Incluido para la primera versión

1. Navegación y disponibilidad de la tienda.
2. Catálogo de zapatos y bolsos.
3. Búsqueda, filtros y ordenamiento.
4. Detalle de producto y selección de variantes.
5. Carrito: agregar producto, cantidad, eliminación y totales.
6. Flujo de checkout hasta el límite permitido sin completar una compra real.
7. Registro y actualización de usuario, si la funcionalidad está habilitada en el entorno objetivo.
8. Contacto/PQRS, solo si existe como módulo diferenciable en el entorno objetivo.

### Fuera de alcance inicial

- Pago real, uso de tarjetas o creación de órdenes reales.
- Validación de inventario/back-office, facturación, contabilidad o logística interna.
- Pruebas de carga, seguridad ofensiva, accesibilidad exhaustiva y compatibilidad de todos los navegadores.
- Módulos no observados hasta recibir confirmación del entorno o de los requisitos.

## Estrategia

- Priorizar un smoke de compra sin pago real.
- Cubrir las rutas de mayor valor con pruebas funcionales positivas y negativas.
- Mantener datos aislados, no usar cuentas reales y evitar mutaciones irreversibles.
- Usar el MCP/CPD de Playwright para explorar y validar la aplicación cuando esté disponible en la sesión.
- Antes de crear automatizaciones, solicitar al usuario la elección entre POM, Screenplay o una arquitectura mixta.
- Ejecutar y reportar cada test individualmente; después de cada test preguntar si se continúa con el siguiente.
- Capturar trazas, capturas y vídeo según la configuración del proyecto cuando una prueba falle.

## Escenarios candidatos

| ID | Escenario | Prioridad | Automatización inicial | Estado | Observación |
|---|---|---:|---|---|---|
| SC-01 | Navegar al catálogo de zapatos y abrir una ficha de producto | P0 | Sí | Pendiente | Flujo base observado |
| SC-02 | Filtrar y ordenar productos en el catálogo | P1 | Sí | Pendiente | Validar resultado y cantidad visible |
| SC-03 | Agregar producto con talla/color y validar carrito | P0 | Sí | Pasó | Se seleccionó la primera talla disponible |
| SC-04 | Actualizar cantidad, eliminar producto y validar total | P1 | Sí | Pendiente | Requiere no dejar datos persistentes |
| SC-05 | Avanzar al checkout y validar campos/restricciones sin pagar | P0 | Sí, hasta Wompi | Pasó | Se llegó a Wompi sin completar el pago |
| SC-06 | Buscar un producto existente y uno inexistente | P1 | Sí | Pendiente | Cubrir resultado vacío |
| SC-07 | Validar registro exitoso y modificación de datos | P0 | Parcial | Registro pasó; actualización pendiente | La cuenta de prueba ya fue creada |
| SC-08 | Validar contacto/PQRS con datos válidos e inválidos | P1 | Condicional | Bloqueado por confirmar | Contact Us observado; PQRS no confirmado |
| SC-09 | Validar navegación entre Shoes, Handbags y políticas | P2 | Sí | Pendiente | Regresión de enlaces principales |
| SC-10 | Validar módulos Cinturones, Accesorios, Outlet y Bonos de regalo | P1 | Condicional | Bloqueado por confirmar | Requisitos del ejercicio no observados |

## Selección recomendada de tres escenarios

La propuesta inicial para los tres escenarios exigidos es:

1. **SC-01/SC-03 — Compra de producto hasta carrito:** seleccionar un producto, elegir variante, agregarlo y verificar producto, cantidad, precio y total.
2. **SC-02 — Descubrimiento de catálogo:** navegar, filtrar y ordenar; verificar que los resultados correspondan al filtro y al orden elegido.
3. **SC-07 — Registro y actualización de usuario:** registrar una cuenta de prueba y modificar sus datos, condicionado a que el módulo exista y sea seguro para probar.

Si el módulo de usuario no está disponible, el tercer escenario debe reemplazarse por SC-08 o SC-04 y documentar la desviación frente al enunciado.

## Riesgos y preguntas pendientes

| ID | Pregunta/riesgo | Impacto |
|---|---|---|
| R-01 | El dominio redirige al sitio `bon-bonite.us`; confirmar cuál URL debe quedar como oficial. | Alto |
| R-02 | La cuenta de prueba ya fue creada; el registro no es repetible con el mismo correo sin limpiar o cambiar datos. | Alto |
| R-03 | La actualización de datos aún no ha sido ejecutada. | Alto |
| R-04 | No está confirmado si se permite crear órdenes o solo llegar al checkout. | Alto |
| R-05 | No están definidos datos de prueba, país, moneda, correo ni estrategia de limpieza. | Alto |
| R-06 | No está disponible en esta sesión una herramienta MCP de Playwright expuesta para exploración interactiva. | Medio |

## Criterio para comenzar la automatización

No se crearán pruebas permanentes hasta que se confirme:

1. el entorno y URL objetivo;
2. los tres escenarios definitivos;
3. los datos y límites de compra;
4. la arquitectura: POM, Screenplay o mixta;
5. que el MCP/CPD de Playwright está conectado o que se autoriza otra forma de exploración.
