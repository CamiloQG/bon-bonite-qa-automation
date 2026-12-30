# TC-REG-001: Registro exitoso de usuario

- Historia: US-REG-001
- Criterio: AC-REG-001 — El usuario puede registrarse con datos válidos y autorización de tratamiento de datos.
- Prioridad: P0
- Tipo: funcional
- Arquitectura: POM
- Precondiciones: correo de prueba no registrado; acceso a `https://www.bon-bonite.com/mi-cuenta/`.
- Datos: Camilo Quintero, cédula y correo YOPmail únicos generados por `data/registration-data.factory.ts`. La contraseña queda centralizada en la fábrica y no se replica en este documento.
- Pasos:
  1. Abrir Mi cuenta.
  2. Diligenciar cédula, nombres, apellidos, correo, contraseña y confirmación.
  3. Marcar `Autorizo el tratamiento de mis datos personales`.
  4. Seleccionar `REGISTRARME`.
  5. Verificar la redirección a la cuenta y el saludo del usuario.
- Resultado esperado: se crea la cuenta y se muestra la vista de Mi cuenta con el saludo personalizado.
- Automatización: Sí — `tests/e2e/registration.spec.ts`.
- Estado: Pasó
- Evidencia observada: redirección a `/mi-cuenta/orders/`, saludo `Hola, Camilo.` y pestañas `PEDIDOS`, `DATOS`, `CRÉDITOS` y `PQRS`.
- Reutilización: cada ejecución genera un usuario nuevo; `TEST_RUN_ID` permite fijar el identificador de una ejecución para reproducirla.
