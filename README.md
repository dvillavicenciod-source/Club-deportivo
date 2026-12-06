# BSC LegalTech CLM — Barcelona Sporting Club

Aplicación web de **Contract Lifecycle Management (CLM)** diseñada para el equipo legal de **Barcelona Sporting Club (Ecuador)**, con clasificación automática de contratos y gestión integral en 7 módulos:

1. **Jugadores** — Contratos laborales deportivos, préstamos/cesiones, cláusulas de rescisión FEF/FIFA/LigaPro.
2. **Auspicios** — Patrocinios de indumentaria, Estadio Monumental y activaciones comerciales.
3. **Administradores** — Contratos de gerencia, dirección deportiva, mandatos y poderes.
4. **Créditos** — Líneas de crédito, pagarés, garantías y tablas de amortización.
5. **Licencias** — Licencias de marca, merchandising, propiedad intelectual (SENADI) y software.
6. **Acuerdos de Pagos** — Convenios de pago, actas transaccionales, cronogramas de cuotas y finiquitos.
7. **Proveedores** — Suministros, mantenimiento del estadio, seguridad, logística y servicios.

## Ejecución local

```bash
npm install
npm run dev
```

## Despliegue en Railway

1. Conecta este repositorio (`dvillavicenciod-source/Club-deportivo`) en Railway.
2. Railway ejecutará automáticamente `npm install`, `npm run build` y `npm start` (`vite preview` en `0.0.0.0:$PORT`).
