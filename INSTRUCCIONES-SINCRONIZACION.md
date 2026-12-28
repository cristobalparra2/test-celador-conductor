# Sincronización entre dispositivos (Supabase gratuito)

La app ya trae la pantalla de cuenta (correo + contraseña) y la sincronización.
Solo falta crear tu proyecto gratuito en Supabase y pasarle a Muse dos datos
públicos. Sin eso, la app sigue funcionando en local como hasta ahora.

## Lo que tienes que hacer tú (una sola vez, ~5 minutos)

1. Entra en https://supabase.com y crea tu cuenta gratuita (puedes entrar con Google).
2. Pulsa **New project**. Nombre: `test-celador-conductor`. Te pedirá una
   contraseña para la base de datos: inventa una y guárdala donde guardes tus
   contraseñas. **No me la pases a mí.** Región: la de Europa (eu-west o eu-central).
   Plan: **Free**. Pulsa **Create new project** y espera a que termine de crearse.
3. En el menú de la izquierda entra en **SQL Editor**, pulsa **New query**,
   pega este bloque entero y pulsa **Run**:

```sql
create table public.progreso (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progreso enable row level security;
create policy "solo mi progreso" on public.progreso
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

4. En el menú de la izquierda entra en **Authentication → Sign In / Providers**,
   abre **Email** y desactiva **Confirm email** (así entras directamente sin
   esperar correo de confirmación). Guarda con **Save**.
5. En el menú de la izquierda entra en **Project Settings → API** y cópiame
   solo estos dos datos en el chat:
   - **Project URL** (algo como `https://abcdefgh.supabase.co`)
   - La clave **anon public** (la que pone `anon` / `public`)

   Esos dos datos son públicos y seguros: con las reglas del paso 3, cada
   usuario solo puede ver su propio progreso. **No me pases** la clave
   `service_role` ni ninguna contraseña.

## Después

Muse rellena `www/sync-config.js` con la URL y la clave anon, recompila el
APK y el IPA, y en cada móvil abres la app, bajas en la portada hasta
**Cuenta y sincronización**, creas tu cuenta con tu correo y una contraseña
(la misma en iPhone y Android) y tu progreso se comparte solo. Sin internet
puedes seguir estudiando: se sincroniza al volver la conexión.

Aviso del plan gratuito: si el proyecto pasa una semana sin uso, Supabase lo
pausa y te avisa por correo. Se reactiva entrando en supabase.com y pulsando
**Resume project**. Estudiando a diario no se pausa.
