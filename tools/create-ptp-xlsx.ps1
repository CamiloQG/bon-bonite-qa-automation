param([string]$OutputPath = 'C:\Users\dcaan\qa-automation\bon-bonite-qa\outputs\ptp-camilo-quintero-30122026\PTP_Camilo_Quintero_30122026.xlsx')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression

function E([string]$v) { if ($null -eq $v) { return '' }; [System.Security.SecurityElement]::Escape($v) }
function C([string]$v, [int]$s=0) { "<c t=`"inlineStr`" s=`"$s`"><is><t xml:space=`"preserve`">$(E $v)</t></is></c>" }
function RR($row) { $cells = ($row.Values | ForEach-Object { C ([string]$_) $row.Style }) -join ''; "<row ht=`"$($row.Height)`" customHeight=`"1`">$cells</row>" }
function S($sheet) {
  $cols = ''; for ($i=0; $i -lt $sheet.Widths.Count; $i++) { $n=$i+1; $cols += "<col min=`"$n`" max=`"$n`" width=`"$($sheet.Widths[$i])`" customWidth=`"1`"/>" }
  $rows = ($sheet.Rows | ForEach-Object { RR $_ }) -join ''
  "<?xml version=`"1.0`" encoding=`"UTF-8`"?><worksheet xmlns=`"http://schemas.openxmlformats.org/spreadsheetml/2006/main`"><sheetViews><sheetView workbookViewId=`"0`" showGridLines=`"0`"/></sheetViews><cols>$cols</cols><sheetData>$rows</sheetData></worksheet>"
}
function Row($values, [int]$style=0, [int]$height=18) { [pscustomobject]@{Values=$values; Style=$style; Height=$height} }

$w=@(3,24,42,42,30,28)
$base=@(
  (Row @('', 'Plan de pruebas de automatizacion Bon-Bonite') 1 28),
  (Row @('', 'Alcance y estrategia de pruebas') 3 22),
  (Row @('', 'Fecha de inicio de pruebas','30/12/2026')), (Row @('', 'Arquitectura','Page Object Model (POM)')),
  (Row @('', 'Aplicacion','https://www.bon-bonite.com/')), (Row @('', 'Repositorio','Pendiente de publicacion en GitHub. Codigo trabajado localmente en bon-bonite-qa.')),
  (Row @('', 'Objetivo','Validar los flujos criticos de comercio electronico de la primera version del sitio.')),
  (Row @('', 'Alcance incluido','Registro reutilizable con datos variables; actualizacion de datos; compra hasta Wompi; ordenamiento de zapatos por precio.') 0 30),
  (Row @('', 'Fuera de alcance','Pago real, pruebas de carga, seguridad, compatibilidad exhaustiva y conexion remota a GitHub.') 0 30),
  (Row @('', 'Estrategia','Priorizar P0/P1 y regresion de flujos criticos. Reutilizar storageState en escenarios autenticados. Datos aislados y generados por ejecucion.') 0 35),
  (Row @('', 'Evidencia','Playwright genera HTML report, screenshots, video y trace segun la configuracion del proyecto.') 0 24),
  (Row @('', 'Riesgos','El sitio puede cambiar productos, precios, disponibilidad o selectores. El pago no se completa por ausencia de medio de prueba autorizado.') 0 30),
  (Row @('', 'Resultado de ejecucion','REG-001, UPD-001, PUR-001 y FIL-001 pasaron en el sitio real.') 0 24),
  (Row @('', 'Escenario','Prioridad','Automatizacion','Estado','Observacion') 2 22),
  (Row @('', 'REG-001 Registro','P0','Si','Paso','Datos unicos generados por ejecucion')),
  (Row @('', 'UPD-001 Actualizacion','P1','Si','Paso','Reutiliza sesion autenticada')),
  (Row @('', 'PUR-001 Compra hasta Wompi','P0','Si','Paso','Se detiene antes del pago real')),
  (Row @('', 'FIL-001 Filtro de precio','P1','Si','Paso','Compara los dos primeros precios'))
)
function Scenario($id,$title,$history,$criterion,$priority,$pre,$data,$steps,$expected,$automation,$strategy,$note='') {
  $rows=@((Row @('', ($id + ' - ' + $title)) 1 26),(Row @('', 'Historia',$history)),(Row @('', 'Criterio',$criterion)),(Row @('', 'Prioridad',$priority)),(Row @('', 'Tipo','Funcional / regresion')),(Row @('', 'Precondiciones',$pre)),(Row @('', 'Datos',$data) 0 24),(Row @('', 'Pasos',$steps) 0 48),(Row @('', 'Resultado esperado',$expected) 0 30),(Row @('', 'Automatizacion',('Si - ' + $automation))),(Row @('', 'Estado','Paso') 4),(Row @('', 'Estrategia tecnica',$strategy) 0 30)); if($note){$rows += Row @('', 'Nota',$note) 0 24}; [pscustomobject]@{Name=($id + ' ' + $title);Widths=@(3,20,32,42,30,24,24);Rows=$rows}
}
$sheets=@(
  [pscustomobject]@{Name='Alcance y estrategia';Widths=$w;Rows=$base},
  (Scenario 'REG-001' 'Registro' 'Acceso al sitio mediante registro de usuario' 'Crear un usuario valido con autorizacion de datos personales' 'P0' 'Usuario no registrado; sitio disponible' 'Nombre y apellido variables; correo YOPmail unico; cedula unica; contrasena desde factory' 'Abrir Mi cuenta; completar datos; marcar autorizacion; seleccionar Registrarme.' 'El usuario se registra correctamente y queda disponible una sesion reutilizable.' 'tests/e2e/registration.spec.ts y auth.setup.ts' 'POM + Registration Data Factory + storageState.'),
  (Scenario 'UPD-001' 'Actualizacion' 'El usuario registrado puede modificar datos personales' 'El telefono actualizado debe guardarse y mostrarse correctamente' 'P1' 'StorageState de usuario autenticado' 'Numero telefonico colombiano aleatorio de 10 cifras' 'Abrir perfil; entrar a Datos; seleccionar Actualizar Informacion; cambiar telefono; guardar.' 'El nuevo telefono queda guardado y visible.' 'tests/e2e/profile-update.spec.ts' 'POM + storageState + Profile Data Factory.'),
  (Scenario 'PUR-001' 'Compra Wompi' 'El cliente autenticado puede iniciar una compra' 'Llegar al checkout Wompi sin completar pago real' 'P0' 'StorageState; producto y talla disponibles' 'Primer producto; primera talla disponible; direccion de prueba' 'Abrir producto; mostrar detalles; seleccionar talla; Comprar ahora; completar contacto/direccion; aceptar datos; Pagar ahora.' 'La navegacion llega a Wompi y no ejecuta el pago real.' 'tests/e2e/purchase.spec.ts' 'POM + storageState.' 'No se valida la transaccion financiera.'),
  (Scenario 'FIL-001' 'Filtro precio' 'El catalogo permite ordenar zapatos por precio ascendente' 'El primer precio visible es menor o igual al segundo' 'P1' 'Sitio disponible; categoria Zapatos accesible' 'Precio: Mas bajo primero' 'Abrir Zapatos; abrir Filtros; seleccionar precio mas bajo; presionar FILTRAR; comparar los dos primeros precios.' 'El primer precio es menor o igual al segundo.' 'tests/e2e/shoes-filter.spec.ts' 'POM; comparacion numerica de precios.' 'Caso adicional de regresion.')
)

$dir=Split-Path -Parent $OutputPath; New-Item -ItemType Directory -Force -Path $dir | Out-Null; if(Test-Path $OutputPath){Remove-Item $OutputPath -Force}
$zip=[IO.Compression.ZipFile]::Open($OutputPath,[IO.Compression.ZipArchiveMode]::Create)
function Add([string]$name,[string]$text){$e=$zip.CreateEntry($name);$st=$e.Open();$sw=New-Object IO.StreamWriter($st,[Text.UTF8Encoding]::new($false));$sw.Write($text);$sw.Dispose();$st.Dispose()}
$ct='<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';for($i=1;$i -le $sheets.Count;$i++){$ct+="<Override PartName=`"/xl/worksheets/sheet$i.xml`" ContentType=`"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml`"/>"};$ct+='</Types>'
$wb='<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'; $wr='<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'; $rel='<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
for($i=0;$i -lt $sheets.Count;$i++){ $n=$i+1;$wb+="<sheet name=`"$(E $sheets[$i].Name)`" sheetId=`"$n`" r:id=`"rId$($n+1)`"/>";$rel+="<Relationship Id=`"rId$($n+1)`" Type=`"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet`" Target=`"worksheets/sheet$n.xml`"/>" };$wb+='</sheets></workbook>';$rel+='</Relationships>'
$styles='<?xml version="1.0" encoding="UTF-8"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Aptos"/></font><font><b/><sz val="10"/><name val="Aptos"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF173F73"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCE6F1"/></patternFill></fill></fills><borders count="2"><border/><border><bottom style="thin"><color rgb="FFB7C9DD"/></border></borders><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" applyAlignment="1"><alignment wrapText="1" vertical="center" horizontal="center"/></xf><xf numFmtId="0" fontId="1" fillId="3" borderId="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="0" fontId="1" fillId="3" borderId="0" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf></cellXfs></styleSheet>'
Add '[Content_Types].xml' $ct;Add '_rels/.rels' $wr;Add 'xl/workbook.xml' $wb;Add 'xl/_rels/workbook.xml.rels' $rel;Add 'xl/styles.xml' $styles;for($i=0;$i -lt $sheets.Count;$i++){Add "xl/worksheets/sheet$($i+1).xml" (S $sheets[$i])};$zip.Dispose();Write-Output $OutputPath
