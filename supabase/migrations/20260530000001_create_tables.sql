-- ============================================================
-- Fase B: creación de tablas
-- Orden: gear_items → session_requests → gear_selections → surveys → discount_codes
-- ============================================================

-- Catálogo de equipo del estudio
CREATE TABLE gear_items (
  id                    uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  name                  text        NOT NULL,
  quantity              int         NOT NULL DEFAULT 1,
  category              text        NOT NULL
                                    CHECK (category IN ('microfono_dinamico','microfono_condensador','di')),
  suitable_for          jsonb,
  description           text,
  image_url             text,
  is_selectable_by_band bool        NOT NULL DEFAULT false,
  active                bool        NOT NULL DEFAULT true
);

-- Solicitudes de agenda (form principal)
CREATE TABLE session_requests (
  id               uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at       timestamptz NOT NULL DEFAULT now(),
  band_name        text        NOT NULL,
  genre            text,
  members          jsonb,
  music_link       text,
  social_links     jsonb,
  audience_size    text,
  preferred_dates  text,
  session_type     text CHECK (session_type IN ('Live Session','EP','Disco')),
  num_songs        int,
  willing_to_share bool,
  contact_email    text,
  contact_whatsapp text,
  referral_source  text,
  discount_code    text,
  discount_percent int         NOT NULL DEFAULT 0,
  status           text        NOT NULL DEFAULT 'nueva'
                               CHECK (status IN ('nueva','en_revision','agendada','completada','rechazada')),
  scheduled_date   date,
  access_token     uuid        NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  admin_notes      text
);

-- Selección de equipo por sesión (genera el input list)
CREATE TABLE gear_selections (
  id                 uuid  PRIMARY KEY DEFAULT gen_random_uuid(),
  session_request_id uuid  NOT NULL REFERENCES session_requests(id) ON DELETE CASCADE,
  source             text  NOT NULL,
  gear_item_id       uuid  REFERENCES gear_items(id),
  is_engineer_choice bool  NOT NULL DEFAULT false,
  band_brings        text,
  notes              text
);

-- Encuesta interna de satisfacción post-sesión
CREATE TABLE surveys (
  id                  uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_request_id  uuid        NOT NULL REFERENCES session_requests(id) ON DELETE CASCADE,
  created_at          timestamptz NOT NULL DEFAULT now(),
  source_not_captured text,
  missing_gear        text,
  setup_issues        text,
  monitoring_feedback text,
  wishlist            text,
  overall_rating      int         CHECK (overall_rating BETWEEN 1 AND 5),
  testimonial_text    text,
  testimonial_consent bool        NOT NULL DEFAULT false
);

-- Códigos de descuento / cortesía
CREATE TABLE discount_codes (
  id               uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  code             text        UNIQUE NOT NULL,
  discount_percent int         NOT NULL CHECK (discount_percent BETWEEN 0 AND 100),
  label            text,
  max_uses         int         NOT NULL DEFAULT 1,
  used_count       int         NOT NULL DEFAULT 0,
  expires_at       timestamptz,
  active           bool        NOT NULL DEFAULT true
);
