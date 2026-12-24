# Centro de Control y Seguimiento

Aplicación modular de seguimiento de pendientes, rutas documentales e integraciones por especialidad. Igor es el asistente que analiza fuentes y propone actualizaciones; no es el nombre de la aplicación.

## Privacidad

Repositorio público: nunca guardar correos reales, enlaces internos, usuarios, documentos, contraseñas o exportaciones de producción en Git. La interfaz inicial usa exclusivamente ejemplos ficticios. Los datos reales se almacenarán en PostgreSQL y se servirán exclusivamente tras autenticar al usuario.

## Desarrollo

```sh
npm install
npm run dev
```

## Arquitectura

Next.js / React, API del servidor, PostgreSQL en Neon. El esquema nuevo y aislado se define en `db/001-centro-seguimiento.sql` (no aplicado). El catálogo existente de integraciones y rutas se reutilizará mediante consultas de solo lectura cuando se confirme su estructura.

## Roadmap

- Dashboard con búsqueda, filtros, estado independiente de prioridad y acciones de seguimiento.
- Rutas Drive organizadas por tipo, especialidad y contexto; enlaces y verificación de acceso.
- Catálogo por especialidad con trazabilidad y relación de integración, fuente y pendientes.
- Dos buzones independientes: detectar mensajes por cuenta y message ID, agrupar por asunto/identificador/evidencia sin confundir destinatarios con buzón autorizado.
- Sincronización por lotes idempotentes, registro de última ejecución y revisión humana de cierres.
- Autenticación y acceso privado antes de conectar datos reales en Vercel.

La versión inicial es una demostración local; sin sincronización activa, credenciales, migración aplicada o publicación de datos reales.
