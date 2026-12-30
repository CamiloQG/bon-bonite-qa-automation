# TC-UPD-001: Actualizar teléfono en Datos

- Historia: US-UPD-001
- Criterio: AC-UPD-001 — El usuario autenticado puede modificar su teléfono y guardar la información.
- Prioridad: P0
- Tipo: funcional / regresión
- Arquitectura: POM
- Precondiciones: existe una sesión autenticada en `playwright/.auth/user.json`.
- Datos: teléfono de 10 dígitos generado por `data/profile-data.factory.ts`.
- Pasos:
  1. Abrir el home con `storageState`.
  2. Pasar el cursor sobre el perfil del encabezado.
  3. Seleccionar la segunda opción `Datos`.
  4. Seleccionar `Actualizar Información`.
  5. Reemplazar el teléfono por un número de 10 dígitos.
  6. Seleccionar `Guardar`.
  7. Verificar que el teléfono actualizado aparezca en la cuenta.
- Resultado esperado: el nuevo teléfono queda guardado y visible en los datos personales.
- Automatización: Sí — `tests/e2e/profile-update.spec.ts`.
- Estado: Pasó
- Evidencia: setup y actualización pasaron en `21.6 s`; el teléfono generado quedó visible después de guardar.
