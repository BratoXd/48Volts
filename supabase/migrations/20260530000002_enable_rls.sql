-- ============================================================
-- Fase B: RLS + políticas de seguridad
-- Regla general: anon solo escribe lo mínimo; admin (authenticated) lee todo.
-- discount_codes: sin acceso anon en ningún caso.
-- ============================================================

-- ── Activar RLS ─────────────────────────────────────────────
ALTER TABLE session_requests  ENABLE ROW LEVEL SECURITY;
ALTER TABLE gear_items         ENABLE ROW LEVEL SECURITY;
ALTER TABLE gear_selections    ENABLE ROW LEVEL SECURITY;
ALTER TABLE surveys            ENABLE ROW LEVEL SECURITY;
ALTER TABLE discount_codes     ENABLE ROW LEVEL SECURITY;

-- ── session_requests ────────────────────────────────────────
-- La banda puede enviar su solicitud; jamás leer otras bandas.
CREATE POLICY "session_requests_anon_insert"
  ON session_requests FOR INSERT TO anon
  WITH CHECK (band_name IS NOT NULL);

CREATE POLICY "session_requests_admin_select"
  ON session_requests FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "session_requests_admin_update"
  ON session_requests FOR UPDATE TO authenticated
  USING (true);

CREATE POLICY "session_requests_admin_delete"
  ON session_requests FOR DELETE TO authenticated
  USING (true);

-- ── gear_items ───────────────────────────────────────────────
-- La banda ve el catálogo activo para elegir su equipo.
CREATE POLICY "gear_items_anon_select"
  ON gear_items FOR SELECT TO anon
  USING (active = true);

CREATE POLICY "gear_items_admin_all"
  ON gear_items FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);

-- ── gear_selections ──────────────────────────────────────────
-- La banda guarda su selección de equipo vía /equipo/:token.
CREATE POLICY "gear_selections_anon_insert"
  ON gear_selections FOR INSERT TO anon
  WITH CHECK (true);

CREATE POLICY "gear_selections_admin_select"
  ON gear_selections FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "gear_selections_admin_update"
  ON gear_selections FOR UPDATE TO authenticated
  USING (true);

CREATE POLICY "gear_selections_admin_delete"
  ON gear_selections FOR DELETE TO authenticated
  USING (true);

-- ── surveys ──────────────────────────────────────────────────
-- La banda llena la encuesta post-sesión vía /encuesta/:token.
CREATE POLICY "surveys_anon_insert"
  ON surveys FOR INSERT TO anon
  WITH CHECK (true);

CREATE POLICY "surveys_admin_select"
  ON surveys FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "surveys_admin_update"
  ON surveys FOR UPDATE TO authenticated
  USING (true);

CREATE POLICY "surveys_admin_delete"
  ON surveys FOR DELETE TO authenticated
  USING (true);

-- ── discount_codes ───────────────────────────────────────────
-- Cero acceso anon. Validación solo por Edge Function con service_role.
CREATE POLICY "discount_codes_admin_all"
  ON discount_codes FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);
