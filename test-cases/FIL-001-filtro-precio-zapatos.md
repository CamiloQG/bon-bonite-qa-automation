# FIL-001: Ordenar zapatos por precio más bajo primero

- Historia: Caso práctico de automatización de filtros
- Criterio: Propuesto — el catálogo debe permitir ordenar los zapatos por precio ascendente
- Prioridad: P1
- Tipo: funcional / regresión
- Precondiciones: Sitio disponible y página de inicio accesible
- Datos: Categoría `Zapatos`; orden `Precio: Más bajo primero`
- Pasos:
  1. Ingresar al home.
  2. Abrir la categoría `Zapatos`.
  3. Abrir `Filtros`.
  4. Seleccionar `Precio: Más bajo primero`.
  5. Presionar `FILTRAR`.
  6. Obtener los precios de las dos primeras tarjetas de producto.
- Resultado esperado: El primer precio es menor o igual al segundo precio.
- Automatización: Sí
- Prueba automatizada: `tests/e2e/shoes-filter.spec.ts`
- Estado: Pasó
