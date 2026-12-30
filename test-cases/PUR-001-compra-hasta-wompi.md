# TC-PUR-001: Compra hasta Wompi sin completar el pago

- Historia: US-PUR-001
- Criterio: AC-PUR-001 — El usuario autenticado puede seleccionar un producto, diligenciar el checkout y llegar a la pasarela Wompi sin ejecutar el pago.
- Prioridad: P0
- Tipo: funcional / integración
- Arquitectura: POM
- Precondiciones: Playwright puede crear una cuenta de prueba; el checkout y Wompi están disponibles.
- Datos: sesión creada por `tests/e2e/auth.setup.ts` con `storageState`; dirección sintética en `data/purchase-data.ts`.
- Pasos:
  1. Crear una cuenta nueva y guardar su sesión en `playwright/.auth/user.json`.
  2. Abrir el home autenticado.
  3. Seleccionar `Mostrar detalles` en la primera tarjeta.
  4. Seleccionar la primera talla disponible.
  5. Seleccionar `Comprar Ahora`.
  6. Completar contacto, dirección, departamento, ciudad, teléfono y género.
  7. Marcar la autorización de tratamiento de datos.
  8. Seleccionar `Pagar ahora`.
  9. Verificar que la URL corresponda a Wompi.
- Resultado esperado: se carga Wompi y el flujo se detiene antes de cualquier pago.
- Automatización: Sí — `tests/e2e/purchase.spec.ts`.
- Estado: Pasó
- Evidencia: setup y compra pasaron en `34.9 s`; no se completó ninguna transacción.
