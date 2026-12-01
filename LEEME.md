# NEXO · Tu círculo, tu seguridad

Proyecto web de HTML, CSS y JavaScript. Incluye círculos, ubicación voluntaria, lugares guardados, alertas SOS y enlaces para navegar con Waze.

## Archivos y carpetas

```text
index.html
styles.css
js/
  config.js
  datos.js
  supabase.js
  app.js
supabase/
  esquema.sql
```

## Probar sin Supabase (modo local)

1. Abre el proyecto con un servidor local (por ejemplo, Live Server en VS Code).
2. Deja `supabaseUrl` y `supabaseAnonKey` vacíos en `js/config.js`.
3. Entra con una de estas cuentas DEMO locales:
   - `usuario@gmail.com` / `usuario1234`
   - `arym@gmail.com` / `1234567`

Estas cuentas locales son solo de demostración. No son autenticación segura y sus datos viven en ese navegador; no se comparten entre dispositivos. Los usuarios creados en modo local se guardan en `localStorage`.

## Activar Supabase (modo nube)

1. Crea un proyecto en Supabase.
2. En **SQL Editor**, ejecuta el archivo completo `supabase/esquema.sql`.
3. En **Authentication → Providers → Email**, configura la confirmación de correo según cómo quieras probar el registro. Si está activada, los usuarios deberán confirmar el correo.
4. En **Project Settings → API**, copia el **Project URL** y la clave **anon/public**.
5. Pega esos dos valores en `js/config.js`.
6. Publica el proyecto con HTTPS para que el GPS del navegador esté disponible.

**Importante:** no pegues una clave `service_role` en el navegador. No borres ni vuelvas a crear tus cuentas existentes. La app inicia sesión con las cuentas que ya estén registradas en el proyecto Supabase configurado.

## Privacidad y límites

- La ubicación empieza oculta y solo se solicita cuando la persona activa compartir ubicación.
- Si el GPS no está disponible, NEXO no inventa coordenadas.
- Un SOS puede enviarse sin ubicación; en ese caso no mostrará navegación a Waze.
- El navegador puede pausar el GPS cuando la pestaña está en segundo plano o la pantalla está bloqueada.
- La eliminación de una cuenta de Supabase no se hace desde el navegador: requiere una función segura del servidor. El botón informa esta limitación y no simula que la cuenta fue borrada.

## Importante para probar

El modo local y el modo nube son independientes. Si configuraste Supabase, las cuentas locales de demostración no inician sesión en Supabase. Para volver al modo local, deja vacíos los dos campos de `js/config.js`.
