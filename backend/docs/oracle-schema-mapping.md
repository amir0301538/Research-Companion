# Oracle schema mapping

Status **PENDING_SCHEMA_VERIFICATION** for every academic and analytics mapping. `Research_Companion_ERD_Listing_Exact_Names_V2.docx` is an ERD listing, not a live metadata export. It describes candidate entities and relationships but does not verify the actual owner, object names, columns, constraints, grants, views or database version. No Oracle repository may use those names until the collaborator supplies authoritative sanitized metadata. The expected owner `RESEARCH_COMPANION` is unverified and not used by code.

Required: actual owner, database version, tables and columns/types/nullability, PK/FK and constraint columns, indexes, views, authorization grants, publication-authorship and research-area associations, publication years and citation semantics. Follow `oracle-schema-requirements.md` and `collaborator-oracle-verification.md`. All live access remains read-only.
