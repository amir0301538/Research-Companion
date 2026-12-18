# Cleanup log (final pipeline)

Removed unused testing leftovers. Kept core code, production artifacts, models/, and key audit/accuracy docs.

## Removed from repo (tracked)

- `generated_bags.json`, `generated_bags_hf.json`, `new_areas.txt`
- `Template -  03 - Proposal Presentation.pptx`
- Old reports: `output/report.md`, `report_new_data.md`, `report_improved.md`, `report_smart_norm.md`
- Old accuracy/spot checks: `accuracy_report.md`, `accuracy_report_smart.md`, `accuracy_spot_check.csv`, `accuracy_spot_check_smart.csv`, `spot_check.csv`
- Demo runs: `demo_*.md`, `demo_ali_daud_full.csv`
- Experimental bag reports: `generate_bags_report.md`, `generate_bags_hf_report.md`
- One-off suggestion demo: `scholar_area_suggestions.json`, `scholar_area_suggestions.md`
- Misc: `classified_csv_location.txt`, `scholar_area_extensions.json`

## Kept

- `suggestion_accuracy_report.md`, `audit_single_area_and_scholar_only.md`
- Pipeline outputs: `pipeline_suggestions.json`, `pipeline_bags.json`, `pipeline_scholar_areas.csv`, `pipeline_report.md`
- Core: classifier/run/api/prepare/generate_*/suggest_*/pipeline.py, bags, config, aliases, tests, README

## Removed locally (gitignored / scratch)

- `output/classified*.csv`, `prepared_full_data.csv`, temp JSON/raw HF logs
- `_eval_suggestions.py`, `_make_smart_reports.py`

## Removed under D:\nlp (prompts / duplicates only)

- `cursor_prompt.md`, `cursor_prompt_2.md`, `cursor_prompt_3.md`, `CURSOR_PROMPT_new_data_classification.md`
- `areas_update.patch`, `bags_of_words_25_ready (1).json`

Data CSVs (`Full data.csv`, `Full_data_updated.csv`, `labels_dev_100.csv`) were **not** deleted.
