# 48 Volts — Spec & Checklist (Fase 1 de plataforma)

> Documento spec-driven. Stack: **React (Vite + TypeScript) + Supabase + Vercel**.
> Idioma de la UI: **español (México)**. Enfoque: **mobile-first** (las bandas lo abren del cel).

---

## 0. Cómo usar este documento con Claude Code

El flujo spec-driven son tres cosas en orden, con revisión tuya entre cada paso: **spec** (qué se construye) → **plan** (en qué pasos) → **código** (contra el plan). No es vibe-coding: la estructura vive en el spec, no en tus prompts sueltos.

Para un proyecto solo como el tuyo, **no necesitas instalar spec-kit ni frameworks extra** — basta Claude Code nativo:

1. Pega la **sección 1 (Constitución)** en un archivo `CLAUDE.md` en la raíz del repo. Eso es la memoria/reglas que Claude Code respeta siempre.
2. Por cada módulo: dale a Claude Code el **spec del módulo** (sección 3) + el **modelo de datos** (sección 2), pídele que entre en **plan mode** y proponga el plan, lo revisas, y recién ahí implementa **tarea por tarea**.
3. Vas palomeando el **checklist** (sección 4). Pruebas → deploy a Vercel (preview) → revisas → sigues.

**Expectativa realista (pa' que no te frustres):** la generación de código es rapidísima, pero lo que de verdad come tiempo es estabilizar, integrar, sembrar datos y revisar. Por eso aquí van **criterios de aceptación explícitos** en cada módulo — entre más claro el spec antes de generar, menos retrabajo. Y arma **módulo por módulo, no todo de un jalón**.

---

## 1. Constitución del proyecto (esto va en `CLAUDE.md`)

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

---

## 2. Modelo de datos (Supabase / Postgres)

### `session_requests` — solicitudes de agenda (form de "agendar")
| Campo | Tipo | Notas |
|---|---|---|
| id | uuid (pk) | |
| created_at | timestamptz | default now() |
| band_name | text | requerido |
| genre | text | |
| members | jsonb | `[{name, instrument}]` — alimenta el input list |
| music_link | text | Spotify/YouTube |
| social_links | jsonb | `{instagram, tiktok, youtube}` |
| audience_size | text | estimado — screening Fase 0 |
| preferred_dates | text | fechas tentativas |
| num_songs | int | cuántas rolas quieren grabar |
| willing_to_share | bool | criterio Fase 0 |
| contact_email | text | |
| contact_whatsapp | text | |
| referral_source | text | cómo se enteró |
| discount_code | text | nullable |
| discount_percent | int | % aplicado (0–100) |
| status | text/enum | `nueva` \| `en_revision` \| `agendada` \| `completada` \| `rechazada` |
| scheduled_date | date | nullable, lo pone admin |
| access_token | uuid | token único pa' links de equipo/encuesta |
| admin_notes | text | |

### `gear_items` — inventario del estudio (catálogo)
| Campo | Tipo | Notas |
|---|---|---|
| id | uuid (pk) | |
| name | text | ej. "Shure SM7B" |
| quantity | int | cuántas unidades tienes (ej. 3 SM57) |
| category | text | `microfono_dinamico` \| `microfono_condensador` \| `di` |
| suitable_for | jsonb | tags: `["voz","guitarra"]` |
| description | text | |
| image_url | text | |
| is_selectable_by_band | bool | si la banda lo ve como opción o no |
| active | bool | |

### `gear_selections` — qué eligió cada banda (genera el input list)
| Campo | Tipo | Notas |
|---|---|---|
| id | uuid (pk) | |
| session_request_id | uuid (fk) | |
| source | text | ej. "voz principal", "guitarra 1", "bombo" |
| gear_item_id | uuid (fk, nullable) | null si lo decide el ingeniero |
| is_engineer_choice | bool | true = "lo definimos nosotros" |
| band_brings | text | backline que trae la banda (amps, etc.) |
| notes | text | |

### `surveys` — encuesta interna de mejora
| Campo | Tipo | Notas |
|---|---|---|
| id | uuid (pk) | |
| session_request_id | uuid (fk) | |
| created_at | timestamptz | |
| source_not_captured | text | ¿alguna fuente que no quedó bien? |
| missing_gear | text | ¿faltó mic/atril/cable/monitor? |
| setup_issues | text | ¿algo improvisado o que falló? |
| monitoring_feedback | text | ¿se escuchó bien en sus audífonos? |
| wishlist | text | ¿qué te hubiera gustado que tuviéramos? |
| overall_rating | int | 1–5, opcional |
| testimonial_text | text | opcional |
| testimonial_consent | bool | permiso pa' usarlo público |

### `discount_codes` — códigos de invitación / descuento
| Campo | Tipo | Notas |
|---|---|---|
| id | uuid (pk) | |
| code | text (unique) | |
| discount_percent | int | 0–100 (100 = sesión de cortesía Fase 0) |
| label | text | ej. "Banda de Victor — ref. Chucho" |
| max_uses | int | default 1 |
| used_count | int | default 0 |
| expires_at | timestamptz | nullable |
| active | bool | |

### Políticas RLS (intención)
- `session_requests`, `gear_selections`, `surveys`: **anon puede INSERT**; **solo admin SELECT/UPDATE**. (Para que la banda pueda escribir su propio registro vía su `access_token`, usar funciones/RPC con el token, no lectura libre.)
- `gear_items`: **anon SELECT** solo de `active = true`; admin todo.
- `discount_codes`: **sin acceso anon**. Validación solo por Edge Function.

### Seed del inventario (arsenal real — todo seleccionable por banda por ahora)
Todas las filas con `is_selectable_by_band = true` y `active = true`.

| name | quantity | category | suitable_for |
|---|---|---|---|
| Shure SM7B | 1 | microfono_dinamico | `["voz"]` |
| Shure SM58 | 1 | microfono_dinamico | `["voz"]` |
| Shure SM57 | 3 | microfono_dinamico | `["caja","toms","guitarra"]` |
| Shure Beta 52A | 1 | microfono_dinamico | `["bombo"]` |
| AKG P2 | 1 | microfono_dinamico | `["bombo"]` |
| AKG P4 | 4 | microfono_dinamico | `["caja","toms"]` |
| AKG P170 | 2 | microfono_condensador | `["overheads","hihat","acusticos"]` |
| Behringer ECM8000 | 1 | microfono_condensador | `["overhead","room"]` |
| Behringer DI20 | 2 | di | `["bajo","teclado","linea"]` |

> Nota: por ahora todo es seleccionable por la banda (decisión de Braulio). Si más adelante quieres que el mic'ing de batería sea solo tu decisión técnica, basta con poner `is_selectable_by_band = false` en esos items — no hay que recablear nada.

---

## 3. Specs por módulo

### 3.1 Landing + navegación + redes
**Objetivo:** casa de la marca + canal pa' que la gente agende.
**Contiene:**
- Hero con marca/logo + **manifiesto** (placeholder por ahora) + CTA principal **"Agenda tu sesión"** → `/agendar`.
- Sección "qué es el formato".
- Sección "sesiones" → embeds de las 2 grabadas (YouTube/IG; placeholder hasta que las subas).
- Sección "próximos lanzamientos".
- Sección "el estudio / el equipo" (bloque BTS — por ahora vive aquí, no es página aparte).
- **Botones/íconos a redes** (Instagram, YouTube, TikTok) en header y footer.

**Criterios de aceptación:** carga bien en móvil; CTA lleva a `/agendar`; embeds responsivos; links de redes correctos; footer con redes.

---

### 3.2 Agendar sesión (booking)
**Objetivo:** capturar solicitudes y **pre-calificar Fase 0** (audiencia, disposición a compartir, permiso).
**Flujo:** usuario llega (posiblemente con `?code=XXXX` desde un QR) → llena el form → si trae código válido, ve "descuento aplicado: X%" (o "sesión de cortesía / acceso exclusivo" si es 100%) → submit → guarda en `session_requests` → pantalla de gracias.
**Campos:** los de `session_requests`.
**Validación de código:** al cargar `?code=` o al escribirlo, llamar Edge Function `validate-discount(code)` → `{valid, percent}`. No exponer la tabla.

**Criterios de aceptación:** valida campos requeridos; submit crea fila en `session_requests`; código inválido no rompe el form; código válido aplica `discount_percent`; confirmación clara; mobile-first.

---

### 3.3 Elige tu equipo (gear selector → input list)
**Objetivo:** la banda arma su setup de forma divertida; a ti te genera el **input list**.
**Acceso:** por sesión, vía `/equipo/:token` (usa el `access_token` de la solicitud). Se manda a la banda después de confirmar fecha.
**Flujo:** la banda ve sus integrantes/fuentes → por cada fuente:
- elige de tu arsenal **lo que es seleccionable por banda** (ej. mic de voz: **SM7B vs SM58**, que ahí sí hay decisión estética real),
- declara el **backline que trae** (amps, etc.),
- las fuentes técnicas (mic'ing de batería, overheads) se muestran como **"lo definimos nosotros"** (visibles, no editables).
Guardan → se crean filas en `gear_selections`.
**Admin:** vista que **compila el input list** por sesión (canal → fuente → mic/DI).

**Criterios de aceptación:** muestra solo inventario `active`; respeta `is_selectable_by_band`; guarda selección ligada a la sesión por token; admin ve el input list compilado; mobile.

---

### 3.4 Encuesta de satisfacción (interna — feedback de mejora)
**Objetivo:** detectar huecos de equipo/setup → **lista de compras priorizada por datos reales**. (No es vanidad de testimonios.)
**Acceso:** link post-sesión `/encuesta/:token`.
**Campos:** los de `surveys`.
**Admin:** vista que **agrega** respuestas → "qué equipo falta más seguido" (conteo de menciones en `missing_gear` / `source_not_captured`).

**Criterios de aceptación:** guarda ligado a la sesión; **interna, no pública**; admin ve el agregado; el campo testimonio solo se reutiliza si `testimonial_consent = true`.

---

### 3.5 Códigos de descuento + panel admin
**Objetivo:** invitar bandas con **códigos personales** (incluido 100% = cortesía Fase 0) que generen sensación de "te elegimos".
**Admin — códigos:** crear/editar/desactivar (`code`, `%`, `label`, `max_uses`, `expires_at`) y **generar el QR** del link `/agendar?code=XXXX` pa' mandar por WhatsApp.
**Validación:** Edge Function `validate-discount`; al **confirmar** un booking con código, incrementar `used_count`.
**Panel admin (general):**
- Lista de `session_requests` con filtros por `status` y cambio de estado.
- Vista de **input list** compilado por sesión.
- Vista de **encuestas agregadas**.
- CRUD de **inventario** y de **códigos**.
**Auth:** Supabase Auth, tu cuenta; rutas `/admin/*` protegidas.

> **Nota honesta:** la exclusividad **real** (un código personal por banda + su QR) ya genera el "te elegimos" sin que tengas que inventar contadores de clientes falsos que luego tendrías que sostener. El código personalizado hace el trabajo, y no te deja expuesto.

---

## 4. Checklist de construcción (orden recomendado para Claude Code)

> Puedes **lanzar con Fase A→D** (landing + agendar) pa' ya tener dónde mandar a Victor, y seguir con el resto después.

### Fase A — Setup
- [ ] Crear repo + proyecto React (Vite + TypeScript)
- [ ] Crear proyecto en Supabase; guardar URL + anon key
- [ ] Conectar repo a Vercel (deploy automático + env vars)
- [ ] Crear `CLAUDE.md` con la Constitución (sección 1)
- [ ] Configurar cliente Supabase en el front (`.env`, `supabaseClient.ts`)
- [ ] Layout base + routing + estilos base (mobile-first)

### Fase B — Base de datos
- [ ] Migraciones: crear todas las tablas (sección 2)
- [ ] Activar RLS + políticas en todas las tablas
- [ ] Seed del inventario (`gear_items`) con tu arsenal real
- [ ] Edge Function `validate-discount`

### Fase C — Landing + redes
- [ ] Hero + manifiesto (placeholder) + CTA
- [ ] Secciones: formato, sesiones (embeds), próximos lanzamientos, el estudio
- [ ] Botones a redes (header/footer)
- [ ] Deploy + revisar en móvil

### Fase D — Agendar sesión
- [ ] Form + validación de campos
- [ ] Lectura de `?code=` + validación vía Edge Function + mostrar descuento
- [ ] Submit → insert en `session_requests` + pantalla de gracias
- [ ] Probar con código válido / inválido / 100%

### Fase E — Panel admin (mínimo)
- [ ] Supabase Auth (tu cuenta) + rutas `/admin/*` protegidas
- [ ] Lista de `session_requests` + cambiar `status`
- [ ] CRUD de `discount_codes` + generar QR del link
- [ ] Gestión de inventario (`gear_items`)

### Fase F — Elige tu equipo
- [ ] Token por sesión + ruta `/equipo/:token`
- [ ] UI selector por fuente (seleccionable vs "lo definimos nosotros") + backline
- [ ] Guardar `gear_selections`
- [ ] Admin: vista de input list compilado por sesión

### Fase G — Encuesta
- [ ] Ruta `/encuesta/:token` + form
- [ ] Guardar `surveys`
- [ ] Admin: vista agregada (qué equipo falta más seguido)

### Fase H — Pulido + lanzamiento
- [ ] Revisión móvil completa, estados de carga y errores
- [ ] (Opcional) Notificación a tu correo al llegar una solicitud
- [ ] Deploy final + dominio

---

## 5. Decisiones abiertas / pendientes tuyos
- [ ] **Confirmar y completar el inventario real** de equipo (el seed es solo arranque).
- [ ] **Subir las 2 sesiones** a YouTube/IG para poder embeberlas (esto ya lo tenías pendiente de redes).
- [ ] **Copy del manifiesto** (cuando lleguemos a esa parte).
- [ ] ¿Notificación por correo al llegar solicitud? (Edge Function + servicio de correo — fase posterior).
- [ ] ¿Dominio definitivo?
