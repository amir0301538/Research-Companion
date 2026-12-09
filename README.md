# Google Scholar Scraper — Clean web edition

## Windows startup
1. Extract the entire ZIP into a new folder.
2. Double-click START_SCHEMA.bat (Python with the `py` launcher is required).
3. On first launch the script creates .venv and installs dependencies and Chromium.
4. Enter your existing Oracle password at the hidden prompt.
5. Open http://127.0.0.1:8769/scraper.

The local-only web interface includes profile scraping, refresh, deletion, exports and Oracle import.
See DATABASE_SETUP.md for database scope and limitations. Back up Oracle before import.
Existing output, CSV/JSON, snapshots, ID registry and record linkage are preserved.
A new dedicated browser profile will be created; manual Google verification may be needed again.
The original archive remains your backup for desktop GUI, development tests and Git history.
