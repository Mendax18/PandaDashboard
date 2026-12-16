# Daily Activity Chart

- [x] Transcribir y verificar la serie diaria proporcionada por el usuario.
- [x] Definir escalas, series y tooltips para DAU, transacciones e instruction calls.
- [x] Integrar la chart en `/app` manteniendo la estética naranja/navy.
- [x] Añadir procedencia, rango temporal y nota metodológica.
- [x] Validar valores, responsive y legibilidad.
- [x] Guardar un checkpoint y entregar la actualización.

## Data provenance

La serie fue proporcionada directamente por el usuario mediante una captura de una consulta. No se debe etiquetar como RPC propio ni como feed en tiempo real. El rango visible en la captura va del 2026-08-14 al 2026-09-07, con las columnas `day`, `daily_active_users`, `daily_transactions` y `daily_instruction_calls`.

## Invalid time value fix

- [x] Identificar todos los formateadores de fechas usados por `/` y `/app`.
- [x] Añadir parseo y fallback seguros para valores de fecha inválidos.
- [x] Comprobar `pnpm check`, `pnpm build` y el render de ambas rutas.
- [x] Guardar un checkpoint de la corrección.

## MetaDAO decisions integration

- [x] Revisar la página oficial de decisiones y localizar sus fuentes públicas de datos.
- [x] Definir campos para decisión, mercado, resultado, participantes y fecha de creación.
- [x] Elegir entre consumo directo, API pública o reconstrucción on-chain con procedencia visible.
- [x] Implementar y validar el módulo sólo después de confirmar la fuente y su estabilidad.

## Pandata Decision Observatory redesign

- [x] Diferenciar visualmente `/app` del sitio de MetaDAO con una identidad de observatorio Pandata.
- [x] Añadir chart live de participantes por propuesta con enlaces de evidencia.
- [x] Añadir ranking comparativo de participación por proyecto/DAO.
- [x] Añadir lecturas de distribución de outcomes y concentración de participación.
- [x] Validar estados live, fallback, responsive, accesibilidad, tests y checkpoint.

## Observatory polish follow-up

- [x] Reforzar la identidad visual Pandata con Signal Green como color de medición, manteniendo naranja para marca y alertas.
- [x] Añadir validación explícita de accesibilidad: skip link, landmarks, labels y focus states.
- [x] Guardar un checkpoint posterior al rediseño final y volver a validar `/app` desde ese estado.

## MetaDAO companies treasury comparison

- [x] Auditar la lista oficial de companies y resolver sus páginas individuales.
- [x] Recopilar treasury total, moneda/unidad, fecha de captura y URL de evidencia para cada company.
- [x] Definir reglas de cobertura y comparabilidad sin inferir valores ausentes.
- [x] Añadir proxy live y gráfica comparativa de treasuries en `/app`.
- [x] Validar cifras, estados de carga/fallback, responsive, accesibilidad, tests y checkpoint final.

## Capital Map interaction and chart watermarks

- [x] Convertir Capital Map de barras horizontales a columnas verticales.
- [x] Añadir filtros All 10 / Top 6 y lectura USD / Share %.
- [x] Permitir selección de compañía desde barras, chips y ledger.
- [x] Añadir watermark PANDATA a todas las charts de `/app` y la página pública.
- [x] Validar desktop, móvil, accesibilidad, interacción, tipado, tests y build.
- [x] Guardar checkpoint final.

## Vertical charts and Look On-Chain

- [x] Auditar treasuryAddr de diez perfiles oficiales de MetaDAO.
- [x] Construir enlaces Squads únicamente desde las cuentas Treasury Wallet verificadas.
- [x] Hacer que cada barra del Capital Map abra la tesorería correspondiente en Squads.
- [x] Añadir CTA Look On-Chain y enlaces Squads al dossier y ledger.
- [x] Convertir todas las visualizaciones del sitio a columnas verticales.
- [x] Sustituir el watermark diagonal por un sello PANDATA discreto.
- [x] Validar desktop, móvil, interacción Rip Cars, accesibilidad, tipado, 12 tests y build.
- [x] Guardar checkpoint final.
