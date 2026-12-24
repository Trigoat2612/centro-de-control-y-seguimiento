# Centro de Control y Seguimiento

Aplicación modular de seguimiento de pendientes, rutas documentales e integraciones por especialidad. Igor es el asistente de análisis; no es el nombre de la aplicación.

## Inicio
```sh
npm install
npm run dev
```
El dashboard inicia en modo demostración, con ejemplos ficticios y filtros interactivos. No publica información del usuario.

## Modo privado
La API de lectura requiere una sesión de Google con NextAuth y una cuenta autorizada. Configurar en el entorno del servidor: DATABASE_URL (conexión de rol de lectura), GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NEXTAUTH_SECRET, NEXTAUTH_URL, ALLOWED_EMAILS. Registrar la URL de retorno /api/auth/callback/google en el cliente OAuth. No activar la conexión antes de confirmar el proyecto y probar db/001-centro-seguimiento.sql en una rama de Neon. La API no usa ni expone tokens de correo. No se envía correo desde la aplicación.

## Módulos
- Pendientes: estado y prioridad independientes, área, acción siguiente, fuente.
- Drive: directorio de rutas, categorías, especialidad, fecha de verificación.
- Integraciones: catálogo por especialidad, estado y prioridad, evidencia.
- Cuentas: registro de buzones autorizados, fecha de sincronización y estado independiente.
- Esquema aislado para evidencias de mensajes deduplicadas por buzón/id, vínculos entre temas y especialidades, e historial de estados.

## Seguridad
Repositorio público: no incluir mensajes, rutas privadas, usuarios, credenciales ni exportaciones reales. Guardar estos datos exclusivamente en Neon, con acceso privado. La API aplica autorización en servidor y no cachea resultados. El prototipo no implementa escritura ni sincronización automática. Conectar cada buzón de Gmail independientemente mediante autorización explícita; vincular mensajes recibidos/enviados sin asumir que estar en copia significa acceso al buzón. No considerar un tema cerrado por una respuesta sin evidencia.

## Siguiente etapa
Confirmar base existente, probar migración, mapear fuentes mediante conectores, reconciliar integraciones sin duplicar catálogos existentes, configurar autorización privada, probar importación idempotente y automatización programada.
