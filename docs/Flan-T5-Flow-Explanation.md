# How Flan-T5 is used in Research Companion

This note explains the live website flow: when the local Flan-T5 model is called, which code calls it, what text it receives, how the answer is cleaned, where the result is stored, how publication classification uses that result, and how the research-area name finally appears in the frontend.

The short version:

- Flan-T5 does **not** classify a paper directly.
- It suggests up to four extra research areas for a scholar, using that scholar’s current areas and publication titles.
- Those suggestions are saved as extra links on the scholar.
- A separate title-only classifier then assigns each publication to **one** of that scholar’s areas, or leaves it unclassified.
- The website reads the saved research-area name from Oracle and displays it.

The model files are local:

`RC Website/nlp/Research-Companion/models/flan-t5-large`

The live path loads that folder only. It does not download the model and does not fine-tune it.

---

## 1. When and why Flan-T5 is called

### Simple explanation

A scholar scraped from Google Scholar often has only a few declared research areas. Their papers may clearly belong to another area that was never written on the profile. Flan-T5 is asked to propose missing areas that the titles support.

The model is called only for scholars who still need that help. It is not called for every page view, and it is not called again for a scholar who has already been processed.

### When the live job runs

The academic backend starts the job in two situations:

1. **Backend startup**, once the academic service has booted.
2. **Every 60 seconds**, while that service stays running.

Both triggers run the same script. The 60-second check exists so a scholar scraped while the backend is already running can still be picked up without another restart.

The job is skipped when `DATA_MODE` is not `oracle`, or when `AREA_SUGGESTION_AUTO_ENABLED=false`.

### Which scholars are sent to the model

A scholar is a candidate when all of these are true:

- The scholar has at least one publication with a title.
- The scholar has fewer than 4 research areas, **or** at least one linked publication is still unclassified (`PUBLICATIONS.RESEARCH_AREA_ID` is empty).
- The scholar is not already listed in `processed-scholars.json`.
- The scholar does not already have a linked area whose `RESEARCH_AREAS.SOURCE` is `MODEL`.

If no scholar matches, Flan-T5 is not loaded.

### What Flan-T5 is not used for in this live path

Publication classification itself is **not** done by Flan-T5. Classification uses the title and a keyword list in `bags_of_words.json`.

The same model class can also generate keyword bags in the offline script `generate_bags_hf.py`. The live website job turns that bag generation off (`generate_bags=False`).

A separate BERTopic “computing classification” service also starts with the academic backend. That service is not Flan-T5.

---

## 2. Exact files and functions that invoke the model

Call chain, from backend startup to the model:

1. `RC Website/backend/apps/academic-service/src/app.module.ts`  
   Registers `AreaSuggestionService`.

2. `RC Website/backend/apps/academic-service/src/area-suggestion.service.ts`  
   - `onApplicationBootstrap()` starts the startup run and the 60-second timer.  
   - `run()` starts `scripts/run-area-enrichment.cjs`.

3. `RC Website/backend/scripts/run-area-enrichment.cjs`  
   `main()` exports Oracle data, finds pending scholars, then runs the Python suggestion script.

4. `RC Website/backend/scripts/suggest_scholar_areas_live.py`  
   - `main()` selects scholars and creates the model wrapper.  
   - It loads the model with:
     `FlanT5BagGenerator(model_path, device="cpu", max_new_tokens=64)`  
   - For each selected scholar it calls `run_suggestion(...)`.

5. `RC Website/nlp/Research-Companion/suggest_scholar_areas.py`  
   - `run_suggestion()` prepares titles and candidate areas, then calls `suggest_areas_with_model()`.  
   - `suggest_areas_with_model()` builds the prompts and calls `generator.generate_raw(prompt)`.

6. `RC Website/nlp/Research-Companion/generate_bags_hf.py`  
   - `FlanT5BagGenerator.__init__()` loads the tokenizer and `AutoModelForSeq2SeqLM` from the local folder.  
   - `FlanT5BagGenerator.generate_raw()` tokenizes the prompt, runs greedy generation, and decodes the text.

That `generate_raw()` call is the exact point where Flan-T5 runs.

---

## 3. What input is given to the model

### Data collected before the prompt

`export-oracle-classification-input.cjs` reads:

| Oracle source | Fields used |
|---|---|
| `SCHOLARS` | `SCHOLAR_ID`, `SCHOLAR_NAME` |
| `SCHOLAR_RESEARCH_AREAS` joined to `RESEARCH_AREAS` | scholar id, area id, `AREA_NAME`, `SOURCE` |
| `PUBLICATIONS` | `PUBLICATION_ID`, `TITLE`, `RESEARCH_AREA_ID` |
| `SCHOLAR_PUBLICATIONS` | `SCHOLAR_ID`, `PUBLICATION_ID` |
| `RESEARCH_AREAS` | `RESEARCH_AREA_ID`, `AREA_NAME`, `SOURCE` |

For one scholar, the suggestion code uses:

- current area names
- publication titles
- the fixed list of 35 area names in `bags_of_words.json`

Before prompting, the code does **not** send every title. `sample_titles()` keeps up to 40 titles and about 3,500 characters. `shortlist_candidates()` then scores missing bag areas by keyword overlap in the titles and keeps up to 8 candidate names. Those candidate names are included in the prompt.

Current area names are normalized first by `normalize_scholar_areas()` and `normalize_area()` in `classifier.py`. For example, `A.I` becomes `artificial intelligence`.

### The two prompts

`suggest_areas_with_model()` tries a few-shot prompt first. If that answer cannot be cleaned into a usable area, it tries a second instruction prompt.

Few-shot prompt, filled in at runtime:

```text
Suggest missing research areas for a scholar from paper titles. Return comma-separated names or none.

Current areas: machine learning
Titles: BERT applications in natural language processing; Sentiment analysis of tweets using transformers; Named entity recognition for clinical text
Candidates: natural language processing, deep learning, computer vision, cybersecurity
Answer: natural language processing

Current areas: {scholar current areas}
Titles: {up to 25 sampled titles, separated by semicolons}
Candidates: {up to 8 title-evidence candidates}
Answer:
```

Second prompt, used only if the first answer is unusable:

```text
Scholar's current research areas: {areas}
Here are paper titles from this scholar:
- {title}
- {title}

Suggest only 0-4 additional research areas that are strongly supported by these papers but missing from the current list.
Prefer from this candidate list when possible: {candidates}
Do not suggest areas already covered.
Return only a comma-separated list of area names, or none.
```

### Example for one real scholar

Dr. Umer Farooq was scraped with these declared areas:

- Artificial Intelligence
- Fuzzy sets
- Neural networks

A filled few-shot prompt for that scholar has this shape:

```text
Current areas: artificial intelligence, fuzzy sets, neural networks
Titles: <sampled publication titles>
Candidates: <areas whose keywords appear in those titles>
Answer:
```

The live run does not store the raw Flan-T5 sentence in Oracle. After cleaning and title-evidence checks, the saved suggestions for that scholar were:

- Cybersecurity
- Cloud Computing
- Information Security
- Machine Learning

Those four names are the cleaned result that later entered the database. The raw model text is only an intermediate string inside `suggest_areas_with_model()`.

### How the model is asked to generate

`generate_raw()`:

- truncates the prompt to 512 tokens
- generates at most 64 new tokens on the live path
- uses greedy decoding (`do_sample=False`, `num_beams=1`)
- runs on CPU in the live job

---

## 4. How the model response is received and cleaned

`generate_raw()` returns plain text, for example a comma-separated list.

`parse_suggested_areas()` then:

1. Rejects empty answers and words such as `none`, `n/a`, `no`, `nothing`, `nil`.
2. Removes a leading `Answer:` or `Area:`.
3. Splits on commas, semicolons, new lines, `|`, or `/`.
4. Cleans each piece with `clean_keyword()`: lowercases it, strips punctuation, and removes leading numbering.
5. Normalizes the name with `normalize_area()`.
6. Drops an area the scholar already has.
7. Keeps the name only if it is in the candidate list.
8. Stops after 4 areas.

If the first prompt produces nothing usable, the second prompt is tried. If both fail and a candidate shortlist exists, the code falls back to the top title-evidence candidates. The raw pieces are joined into `model_raw_suggestion`, but that raw text is not written to the database.

`run_suggestion()` then does a second filter:

- It combines the model picks with the title-evidence shortlist.
- `filter_to_supported()` keeps an area only when at least 2 titles support it.
- At most 4 areas are kept.

So a Flan-T5 phrase is not saved just because the model printed it. It must survive cleaning, candidate matching, and title evidence.

`suggest_scholar_areas_live.py` then maps each kept name onto an existing `RESEARCH_AREAS` row when possible, using `map_canonical_to_db_area()`. If no database area matches, the suggestion is still kept, with `researchAreaId` empty, so the save step can insert a new area.

The suggestions are written to a working file, not directly to Oracle:

`RC Website/backend/.classification-runs/area-enrichment/model-suggested-areas.json`

---

## 5. Where the result is stored in the database

`RC Website/backend/scripts/save-model-suggested-areas.cjs` writes the cleaned suggestions.

### If the area already exists

The script finds the row in `RESEARCH_AREAS` by id or by name. It does **not** change that row’s `SOURCE`. An older Google Scholar area stays `GOOGLE_SCHOLAR` even when the model suggests the same name for a new scholar.

### If the area does not exist

It inserts a new row:

| Table | Column | Value |
|---|---|---|
| `RESEARCH_AREAS` | `RESEARCH_AREA_ID` | generated identity |
| `RESEARCH_AREAS` | `AREA_NAME` | suggested area name |
| `RESEARCH_AREAS` | `SOURCE` | `MODEL` |

Existing taxonomy rows keep the default `SOURCE = 'GOOGLE_SCHOLAR'`.

### Linking the area to the scholar

The script inserts a link only when that scholar-area pair is not already present:

| Table | Columns |
|---|---|
| `SCHOLAR_RESEARCH_AREAS` | `SCHOLAR_ID`, `RESEARCH_AREA_ID`, `AREA_NAME` |

Original scholar areas are not deleted. Model suggestions are additive.

There is no separate `MODEL_SUGGESTED_AREAS` table in the current design.

After suggestions are saved, `processed-scholars.json` records the scholar ids that were sent through suggestion. That file is a local skip list, not an Oracle table:

`RC Website/backend/.classification-runs/area-enrichment/processed-scholars.json`

### What classification writes later

Classification does not store the Flan-T5 text. It updates only one publication column:

| Table | Column | Meaning |
|---|---|---|
| `PUBLICATIONS` | `RESEARCH_AREA_ID` | the one chosen area id, or `NULL` if unclassified |

`apply-publication-areas.cjs` updates a row only when the new id differs from the current id. Other publication columns are left unchanged.

---

## 6. How classification uses those results

After suggestions are saved, `run-area-enrichment.cjs` exports Oracle again. The new export includes the scholar’s original areas **and** the newly linked suggested areas, because both are rows in `SCHOLAR_RESEARCH_AREAS`.

`RC Website/backend/scripts/classify_live_publications.py` then classifies every publication:

1. Find the scholars linked to the publication through `SCHOLAR_PUBLICATIONS`.
2. Collect every research area linked to those scholars.
3. Normalize those area names.
4. Call `classify()` in `nlp/Research-Companion/classifier.py`.
5. Use the title only. The live script sets `venue_weight_factor` to `0`.
6. Keep only scholar areas that exist in `bags_of_words.json`.
7. Score the title against each remaining area’s keyword bag.
8. Choose one best area, or `Unclassified`.
9. Map that canonical name back to one of the scholar’s `RESEARCH_AREA_ID` values.

If the title matches an area that the model added, that added area can now be assigned. Without the extra scholar-area link, the classifier would not be allowed to choose it, because classification is restricted to the publication’s scholars’ areas.

A publication gets at most one area. If the title is too short or junk, the reason is `BAD_TITLE`. If no scholar area matches, the publication stays unclassified.

---

## 7. How the final research area reaches the frontend

The frontend never calls Flan-T5. It only reads the saved Oracle values through the API.

### Publication area

`OracleCatalogRepository` reads:

```sql
PUBLICATIONS.RESEARCH_AREA_ID
RESEARCH_AREAS.AREA_NAME
```

joined on the publication’s research-area id. The API returns `areaId` and `areaName`.

The browser calls:

`GET http://127.0.0.1:3000/api/v1/catalog/publications/:id`

The gateway forwards that to the academic service. The page component `PublicationArea.jsx` shows `areaName`, or `Unclassified` when no area is assigned.

### Scholar areas

For a researcher, the catalog loads every linked area:

```sql
SCHOLAR_RESEARCH_AREAS
JOIN RESEARCH_AREAS
```

The API returns `areaIds` and `areaNames`. The scholar profile shows those names, including areas that were added from a model suggestion.

Relevant frontend files:

- `RC Website/frontend/src/services/api.js` — API base URL `http://127.0.0.1:3000/api/v1`
- `RC Website/frontend/src/components/common/PageController.jsx` — loads `/catalog/:type/:id`
- `RC Website/frontend/src/components/common/PublicationArea.jsx` — displays the publication area
- `RC Website/frontend/src/pages/Researchers/ResearcherDetailsPage.jsx` — scholar profile, including associated areas

---

## 8. What happens on backend startup

1. `npm run start:dev` starts the academic service, among the other backend services.
2. Nest creates `AreaSuggestionService`.
3. `onApplicationBootstrap()` checks Oracle mode, then starts `run-area-enrichment.cjs --startup`.
4. The script ensures `RESEARCH_AREAS.SOURCE` exists.
5. It exports the current scholars, areas, publications, and links.
6. It asks `pending-area-enrichment-scholars.cjs` which scholars still need suggestion.
7. If the exported data are unchanged **and** no scholar is pending, the job stops and logs that it skipped.
8. Otherwise it runs Flan-T5 only for pending scholars, saves any new area links, reclassifies publications, and updates changed `PUBLICATIONS.RESEARCH_AREA_ID` values.
9. The academic log prints lines such as `Pending scholars found: X`, `Processing scholar: ...`, and `Classified Y publications`.
10. After that, the same check repeats every 60 seconds. If a run is already active, the overlapping check is ignored.

The website can already be used while this job is running. Classification results appear after the job writes Oracle and the page loads the catalog again.

---

## 9. What happens when a new scholar is scraped

1. The scraper inserts the scholar into `SCHOLARS`, the publications into `PUBLICATIONS`, the authorship links into `SCHOLAR_PUBLICATIONS`, and any declared areas into `RESEARCH_AREAS` and `SCHOLAR_RESEARCH_AREAS`.
2. The new scholar is not yet in `processed-scholars.json`.
3. On the next backend startup, or on the next 60-second check, the pending query sees the new scholar.
4. If the scholar has titles and either fewer than 4 areas or unclassified publications, the scholar is pending.
5. Flan-T5 is loaded and asked for extra areas from the titles.
6. Accepted areas are linked to that scholar. Original areas stay.
7. Classification runs again with the enlarged area list.
8. Each of that scholar’s publications receives one `RESEARCH_AREA_ID`, or stays `NULL` if the title does not match.
9. The scholar profile and publication pages then show the stored area names.

If the scholar was already processed, a later check skips the model for that scholar. Publications whose titles do not match any linked area remain unclassified. That is a classification result, not a second Flan-T5 call.

---

## 10. Full flow diagram

```text
[Backend startup or 60-second timer]
        |
        v
AreaSuggestionService.onApplicationBootstrap() / run()
        |
        v
backend/scripts/run-area-enrichment.cjs
        |
        +--> ensure RESEARCH_AREAS.SOURCE exists
        |
        +--> export Oracle
        |      SCHOLARS
        |      SCHOLAR_RESEARCH_AREAS + RESEARCH_AREAS
        |      PUBLICATIONS
        |      SCHOLAR_PUBLICATIONS
        |
        +--> pending-area-enrichment-scholars.cjs
        |      pending if titles exist AND
        |      (fewer than 4 areas OR unclassified publications)
        |      AND scholar not already processed
        |
        +--> if nothing changed and nobody is pending: stop
        |
        v
backend/scripts/suggest_scholar_areas_live.py
        |
        +--> load local flan-t5-large on CPU
        |      FlanT5BagGenerator.generate_raw()
        |
        +--> for each pending scholar:
        |      sample titles
        |      shortlist candidate areas from title keywords
        |      prompt Flan-T5 with current areas, titles, candidates
        |      clean and normalize the reply
        |      keep at most 4 areas with title support
        |
        v
.classification-runs/area-enrichment/model-suggested-areas.json
        |
        v
backend/scripts/save-model-suggested-areas.cjs
        |
        +--> reuse RESEARCH_AREAS row, or insert AREA_NAME with SOURCE='MODEL'
        +--> insert SCHOLAR_RESEARCH_AREAS link for that scholar
        +--> do not delete original scholar areas
        |
        v
export Oracle again, now including the new scholar-area links
        |
        v
backend/scripts/classify_live_publications.py
        |
        +--> title only
        +--> candidate areas = areas linked to the publication's scholars
        +--> classifier.py scores the title against bags_of_words.json
        +--> one area, or Unclassified
        |
        v
backend/scripts/apply-publication-areas.cjs
        |
        +--> UPDATE PUBLICATIONS.RESEARCH_AREA_ID only
        |
        v
Academic catalog API
  GET /api/v1/catalog/publications/:id  -> areaName
  GET /api/v1/catalog/researchers/:id   -> areaNames
        |
        v
Frontend pages show the research-area name
```

---

## 11. Important code files

| Role | Path |
|---|---|
| Starts the job on boot and every 60 seconds | `RC Website/backend/apps/academic-service/src/area-suggestion.service.ts` |
| Registers that service | `RC Website/backend/apps/academic-service/src/app.module.ts` |
| Orchestrates export, suggestion, save, classify, and apply | `RC Website/backend/scripts/run-area-enrichment.cjs` |
| Reads scholars and publications from Oracle | `RC Website/backend/scripts/export-oracle-classification-input.cjs` |
| Finds scholars who still need the model | `RC Website/backend/scripts/pending-area-enrichment-scholars.cjs` |
| Selects scholars and calls the suggestion function | `RC Website/backend/scripts/suggest_scholar_areas_live.py` |
| Builds the prompt, calls Flan-T5, and cleans the reply | `RC Website/nlp/Research-Companion/suggest_scholar_areas.py` |
| Loads Flan-T5 and generates text | `RC Website/nlp/Research-Companion/generate_bags_hf.py` |
| Local model files | `RC Website/nlp/Research-Companion/models/flan-t5-large` |
| Keyword bags and area-name normalization | `RC Website/nlp/Research-Companion/bags_of_words.json`, `classifier.py`, `area_aliases.json` |
| Saves suggested areas and scholar links | `RC Website/backend/scripts/save-model-suggested-areas.cjs` |
| Classifies publication titles | `RC Website/backend/scripts/classify_live_publications.py` |
| Writes `PUBLICATIONS.RESEARCH_AREA_ID` | `RC Website/backend/scripts/apply-publication-areas.cjs` |
| Serves area names to the website | `RC Website/backend/apps/academic-service/src/oracle-catalog.repository.ts` |
| Gateway catalog routes | `RC Website/backend/apps/api-gateway/src/phase2.controller.ts` |
| Displays the area name | `RC Website/frontend/src/components/common/PublicationArea.jsx` |

---

## 12. Database objects involved

| Object | Role in this flow |
|---|---|
| `SCHOLARS.SCHOLAR_ID`, `SCHOLAR_NAME` | identifies the scholar sent to the suggestion step |
| `SCHOLAR_PUBLICATIONS.SCHOLAR_ID`, `PUBLICATION_ID` | connects a scholar to titles |
| `PUBLICATIONS.PUBLICATION_ID`, `TITLE` | title text used for suggestion evidence and later classification |
| `PUBLICATIONS.RESEARCH_AREA_ID` | final classified area written after Flan-T5 suggestions are saved |
| `RESEARCH_AREAS.RESEARCH_AREA_ID`, `AREA_NAME`, `SOURCE` | area catalogue; `SOURCE='MODEL'` only for a newly inserted model area |
| `SCHOLAR_RESEARCH_AREAS.SCHOLAR_ID`, `RESEARCH_AREA_ID`, `AREA_NAME` | original areas plus additive model suggestions |

The frontend displays `RESEARCH_AREAS.AREA_NAME`. It does not display the raw Flan-T5 output.
