-- Run ONCE in SQL Developer as the same Oracle schema used by Research Companion.
-- This migration does not modify existing account passwords, email addresses or scholar data.
ALTER TABLE SCHOLARS ADD (GOOGLE_AUTH_SUB VARCHAR2(255 CHAR));
CREATE UNIQUE INDEX RC_GOOGLE_AUTH_SUB_UQ ON SCHOLARS (GOOGLE_AUTH_SUB);
-- Protect against simultaneous normal and Google registration with the same email.
-- If duplicate active emails already exist, stop and review them; do not delete records automatically.
CREATE UNIQUE INDEX RC_AUTH_EMAIL_UQ ON SCHOLARS
 (CASE WHEN PASSWORD_HASH IS NOT NULL THEN LOWER(EMAIL) ELSE NULL END);
