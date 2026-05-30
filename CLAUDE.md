**Stack y herramientas**
- Frontend: React + Vite + TypeScript.
- Backend: Supabase (Postgres + Auth + Row Level Security + Edge Functions).
- Deploy: Vercel (deploy automático desde el repo + variables de entorno + preview deployments).
**Principios**
- Mobile-first siempre. Simple, rápido, sin over-engineering.
- Se construye y se publica **por módulo**, no se espera a tener todo.
- UI en español, tono de la marca (crudo, directo, nada corporativo).
**Convenciones de código**
- TypeScript estricto, componentes funcionales con hooks.
- Estructura: `/src/components`, `/src/pages`, `/src/lib` (cliente supabase, helpers), `/supabase/migrations`, `/supabase/functions`.
- Nombres de tablas y campos en inglés (snake_case); UI en español.
**Seguridad (no negociable)**
- **RLS activado en TODAS las tablas.**
- El cliente anónimo (la banda) solo puede **INSERT** en lo que necesita (`session_requests`, `gear_selections`, `surveys`) y **nunca leer** datos de otras bandas.
- La tabla `discount_codes` **no se expone al cliente**: la validación de códigos se hace por **Edge Function** (o RPC) que solo devuelve `{valid, percent}`.
- La `service_role key` **jamás** va en el frontend (solo en Edge Functions). En el front solo `anon key`.
- Variables de entorno: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` en el front.
**Admin**
- Una sola cuenta (tú) vía Supabase Auth. Todas las rutas `/admin/*` protegidas.
