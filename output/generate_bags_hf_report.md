# HF bag generation report (flan-t5-large)

**Model:** `D:/nlp/Research-Companion/models/flan-t5-large`  
**Output:** `generated_bags_hf.json`  
**Note:** Zero-shot HF keywords are cleaned and merged with deterministic name/synonym seeds.

## Summary

- Bags generated: **3**
- Skipped (already in bags_of_words.json): **0**
- Production `bags_of_words.json`: **unchanged** (35 areas)

## Generated bags (examples)

### `quantum computing` (25)
quantum computing, quantum, qubit, quantum algorithm, quantum entanglement, quantum gate, quantum circuit, variational quantum, quantum cryptography, nisq, …

### `human computer interaction` (26)
human computer interaction, hci, user interface, usability, interaction design, user experience, human factors, accessibility, gesture recognition, eye tracking, …

### `digital twin` (25)
digital twin, cyber physical, digital replica, real time simulation, asset twin, predictive maintenance, iot twin, digital shadow, smart manufacturing, digital thread, …

## How to run

```bash
pip install -r requirements-hf.txt

python generate_bags_hf.py --area "quantum computing"
python generate_bags_hf.py --areas-file new_areas.txt
python generate_bags_hf.py --from-csv --final-dir "D:\nlp\Final Data"
```

Review `generated_bags_hf.json` before promoting with `--write-existing`.
Classifier continues to use `bags_of_words.json` by default.
