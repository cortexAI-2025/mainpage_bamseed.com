-- Migration 003 : points d'intégration modules AIWORKPAY
-- Tables de liaison légères, sans duplication de logique

CREATE TABLE module_integrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  module_name TEXT NOT NULL CHECK (module_name IN ('revenueos', 'redlac', 'acda', 'apk_factory')),
  enabled BOOLEAN NOT NULL DEFAULT false,
  config JSONB,
  last_sync_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Entrées initiales (désactivées par défaut)
INSERT INTO module_integrations (module_name, enabled) VALUES
('revenueos', false),
('redlac', false),
('acda', false),
('apk_factory', false)
ON CONFLICT DO NOTHING;
