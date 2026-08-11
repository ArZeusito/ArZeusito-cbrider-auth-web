# CB Rider — Auth Bridge

Página puente de autenticación para la app de escritorio **CB Rider** (Tauri).
Diseñada para alojarse en Vercel y recibir redirecciones de Supabase Auth.

## Ruta

| Ruta | Propósito |
|------|-----------|
| `/auth/desktop-callback` | Callback tras verificar email u OAuth Google → deep link a la app |

## Desarrollo local

```bash
cp .env.example .env
npm install
npm run dev
```

## Variables de entorno

- `VITE_DESKTOP_PROTOCOL` — protocolo personalizado (default: `cbrider`)
- `VITE_SUPABASE_URL` — URL del proyecto Supabase
- `VITE_SUPABASE_ANON_KEY` — anon key de Supabase

## Deep link

Tras autenticación, la callback abre:

```
cbrider://auth/callback?<params>
```

Configura en Supabase → Authentication → URL Configuration:

- **Site URL**: `https://tu-dominio.vercel.app`
- **Redirect URLs**: `https://tu-dominio.vercel.app/auth/desktop-callback`
