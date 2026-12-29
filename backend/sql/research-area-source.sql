-- Mark research areas by origin. Existing Google Scholar areas stay GOOGLE_SCHOLAR.
-- Model-created areas use SOURCE = 'MODEL' and are linked through SCHOLAR_RESEARCH_AREAS.

ALTER TABLE RESEARCH_AREAS ADD SOURCE VARCHAR2(40) DEFAULT 'GOOGLE_SCHOLAR' NOT NULL;
