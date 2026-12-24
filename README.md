# Centro de Control y Seguimiento

Aplicación de seguimiento de pendientes, rutas documentales e integraciones por especialidad. Igor es el asistente de análisis.

## Inicio

```sh
npm install
npm run dev
```

En producción el dashboard carga automáticamente el resumen real almacenado en Neon. No requiere una sesión de Google ni un inicio de sesión propio.

## Conexión y publicación

Configurar DATABASE_URL en Vercel exclusivamente como secreto de producción con el rol de solo lectura del CCS. Ejecutar la migración db/002-public-dashboard.sql en el esquema correspondiente. La API consulta exclusivamente la instantánea revisada centro_seguimiento.public_dashboard, id=1. Igor actualiza la instantánea tras cada sincronización diaria, no se publican datos ficticios si falla la consulta.

## Datos expuestos

La vista es pública y no constituye un repositorio de mensajes. Contiene resúmenes de pendientes, directorio de rutas de Drive (sin modificar sus permisos), catálogo de integraciones y estado de las fuentes sin direcciones de correo. No publicar mensajes originales, enlaces de correo/evidencias, identificadores personales ni credenciales. La API filtra las propiedades permitidas y las rutas de Drive válidas. El repositorio GitHub no contiene registros reales ni secretos. Los demás módulos y datos internos siguen en Neon.
