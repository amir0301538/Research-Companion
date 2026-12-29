RESEARCH COMPANION — CLEAN VERSION

This is a complete clean source distribution of the supplied RC Website.zip.
All retained original files have identical content to the supplied ZIP.

HOW TO START (WINDOWS)
1. Extract into a NEW folder. Keep your original project/backup and Git repository.
2. In RC Website\backend: npm ci
3. In RC Website\frontend: npm ci
4. Start the backend: npm run start:dev
5. In another CMD in frontend: npm run dev
6. Open http://127.0.0.1:5173
Use the same Oracle database/schema as before. No database migration or reset is needed for this cleanup itself.
If you use the existing project instead of a new folder, copying the clean files over it will not delete the old extra files.

PRESERVED
- Active video and thumbnail; six theme assets; university and scholar images.
- All active pages, APIs, SQL, scraper code, dependencies' package-lock files, tests and setup tools.
- Existing classification-run history and dataset files (used by the classification service).
- Original local .env configuration (private). Do not share this archive or commit .env files to Git.
- Startup voice/sound logic is preserved; the removed audio files were not connected to active pages.
- Historical design/developer tooling and its supporting code are kept where future use cannot be ruled out.
- Original Git history stays in the supplied original ZIP; this export is not a Git clone.

REMOVED (file counts and uncompressed sizes)
- Git metadata/history (original archive retained): 542 files, 119.04 MiB
- Reinstallable dependencies/generated output/cache: 43,043 files, 346.98 MiB
- Obsolete patches, media, backups, or unused files: 45 files, 3.66 MiB
- Accidental nested duplicate frontend: 4 files, 10.28 MiB

INDIVIDUAL OBSOLETE/DUPLICATE FILES REMOVED
FIX-CINEMATIC.cjs
FIX-CINEMATIC.cmd
FIX-VIDEO-CONTROLS.cjs
GOOGLE-DIRECT-LOGIN-INSTALL.txt
INSTALL-AAA-NEXUS.txt
INSTALL-CINEMATIC.cjs
INSTALL-CINEMATIC.cmd
INSTALL-Map-Audio.txt
INSTALL-THEMES.txt
INSTALL-VIDEO.txt
INSTALL.txt
ONBOARDING-REDESIGN-INSTALL.txt
OTP-DOMINO-UPDATE.txt
OTP-FIX-INSTALL.txt
READ-ME.txt
VIDEO-CONTROLS.cmd
backend/oracle-metadata-review.txt
backend/oracle-repository-review.log
frontend/FRONTEND-UPDATE.txt
frontend/SCHOLAR-PROFILE-UPDATE.txt
frontend/docs/build-output.log
frontend/docs/format-output.log
frontend/public/landing/INSTALL-CINEMATIC.cjs
frontend/public/landing/INSTALL-CINEMATIC.cmd
frontend/public/landing/INSTALL-VIDEO.txt
frontend/public/landing/ambient-v3.wav
frontend/public/landing/ambient.wav
frontend/public/landing/brand-glacier.png
frontend/public/landing/brand-solar.png
frontend/public/landing/frontend/public/landing/rc-cinematic-thumbnail.jpg
frontend/public/landing/frontend/public/landing/rc-cinematic.mp4
frontend/public/landing/frontend/src/pages/Home/components/CinematicVideoPlayer.jsx
frontend/public/landing/frontend/src/pages/Home/components/cinematic-video-player.css
frontend/public/landing/logo.svg
frontend/public/landing/preview.mp4
frontend/public/landing/rc-brand.png
frontend/public/landing/research-companion-intro.mp3
frontend/public/landing/step-1.svg
frontend/public/landing/step-2.svg
frontend/public/landing/step-3.svg
frontend/public/landing/step-4.svg
frontend/public/landing/tutorial.mp4
frontend/src/components/common/BackgroundMusic.jsx
frontend/src/components/common/CatalogProvider.jsx
frontend/src/components/common/ResearchCursor.jsx
frontend/src/pages/Home/components/CinematicVideoPlayer.jsx.before-controls-fix
frontend/src/pages/Home/components/CinematicVideoPlayer.jsx.before-video-repair
frontend/src/pages/Home/components/LandingExperience.jsx.before-video-repair
frontend/src/pages/Home/components/cinematic-video-player.css.before-controls-fix

No retained source file was rewritten, and no Oracle database operation was performed.
