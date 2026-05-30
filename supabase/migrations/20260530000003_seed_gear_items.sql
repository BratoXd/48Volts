-- ============================================================
-- Fase B: seed del inventario real (arsenal de 48 Volts)
-- Todos seleccionables por banda; description/image_url se llenan desde admin.
-- ============================================================

INSERT INTO gear_items (name, quantity, category, suitable_for, is_selectable_by_band, active) VALUES
  ('Shure SM7B',        1, 'microfono_dinamico',     '["voz"]',                        true, true),
  ('Shure SM58',        1, 'microfono_dinamico',     '["voz"]',                        true, true),
  ('Shure SM57',        3, 'microfono_dinamico',     '["caja","toms","guitarra"]',      true, true),
  ('Shure Beta 52A',    1, 'microfono_dinamico',     '["bombo"]',                      true, true),
  ('AKG P2',            1, 'microfono_dinamico',     '["bombo"]',                      true, true),
  ('AKG P4',            4, 'microfono_dinamico',     '["caja","toms"]',                true, true),
  ('AKG P170',          2, 'microfono_condensador',  '["overheads","hihat","acusticos"]', true, true),
  ('Behringer ECM8000', 1, 'microfono_condensador',  '["overhead","room"]',            true, true),
  ('Behringer DI20',    2, 'di',                     '["bajo","teclado","linea"]',     true, true);
