# Bon-Bonite QA

Proyecto local de análisis y futura automatización E2E para [Bon-Bonite](https://www.bon-bonite.com/).

## Estado actual

- Fase: registro, actualización de usuario y llegada a Wompi automatizados.
- Automatizaciones: `REG-001`, `UPD-001`, `PUR-001` y `FIL-001` implementadas con POM.
- Casos ejecutados: `REG-001`, `UPD-001`, `PUR-001` y `FIL-001` pasaron en el sitio real.
- XLSX entregable: se entrega por fuera del proyecto para mantener el repositorio enfocado en el código.
- Repositorio remoto: https://github.com/CamiloQG/bon-bonite-qa-automation

## Próximo punto de decisión

Antes de crear pruebas automatizadas se debe elegir la arquitectura para este proyecto:

- POM
- Screenplay
- Mixta, con responsabilidades documentadas

La decisión debe respetar el skill `qa-playwright-workflow` del agente QA.

## Documentación

- [Alcance y estrategia](docs/alcance-y-estrategia.md)
- [Caso PUR-001](test-cases/PUR-001-compra-hasta-wompi.md)
- [Caso UPD-001](test-cases/UPD-001-actualizar-telefono.md)
- [Caso FIL-001](test-cases/FIL-001-filtro-precio-zapatos.md)

## Entrega

- Rama principal: `main`
- Rama de entrega: `feature/qa-automation-delivery`
- El XLSX se entrega fuera del proyecto para mantener separado el artefacto documental del código fuente.

## Datos de prueba

La prueba genera una cédula y un correo YOPmail únicos en cada ejecución desde `data/registration-data.factory.ts`. Se puede fijar un identificador para reproducir una ejecución con `TEST_RUN_ID` y cambiar la contraseña con `TEST_PASSWORD` sin editar el test.

## Ejecutar pruebas desde VS Code

Instala la extensión recomendada **Playwright Test for VS Code** (`ms-playwright.playwright`) y recarga VS Code. El botón verde junto a `UPD-001 - actualizar teléfono en Datos` aparecerá en la pestaña **Testing**.
