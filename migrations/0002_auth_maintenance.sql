-- Phase 14: auth maintenance — additive (IF NOT EXISTS), no changes to existing tables.
-- Supports the bounded cleanup and per-address pending-challenge limit in functions/api/auth/_auth.mjs:
--   * delete expired challenges/sessions in batches of AUTH_CLEANUP_BATCH rows (never a full table scan);
--   * drop the oldest pending challenges for an address above AUTH_MAX_PENDING_PER_ADDRESS.
-- Apply once per D1 database:
--   wrangler d1 execute <DATABASE_NAME> --file migrations/0002_auth_maintenance.sql
-- (<DATABASE_NAME> is your D1 binding's database id; the repository does not hardcode a name.)

CREATE INDEX IF NOT EXISTS idx_auth_challenges_expires ON auth_challenges (expires_at);
CREATE INDEX IF NOT EXISTS idx_auth_challenges_address ON auth_challenges (address, issued_at);
CREATE INDEX IF NOT EXISTS idx_auth_sessions_expires ON auth_sessions (expires_at);
