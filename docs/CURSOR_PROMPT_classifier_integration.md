# Cursor Prompt: Integrate Full-Domain Publication Classifier

You are integrating a rule-based bag-of-words research area classifier into the Research Companion website (NestJS backend + Oracle DB).

## Context
- Existing advanced classifier in `backend/apps/academic-service` focuses on computing-domain using MiniLM + BERTopic.
- A simpler bag-of-words classifier from `feature/publication-classification` is included here under `backend/nlp/`.
- Assigns a single area based on title matched to scholar's areas only.
- Coverage ~62.5%. Handles computing + non-computing (medicine, agriculture, biology, chemistry, materials science, power systems).
- Do not force assignment on bad titles or no keyword match → Unclassified.

## Tasks
1. Integrate the Python classifier via child process similar to existing worker.
2. Map areas to Oracle IDs. Confirm and insert the 6 new areas with team lead before DB write.
3. Admin preview + optional apply endpoint.
4. Frontend display and filter.
5. Remove any previously added areas with zero publications.

See full prompt and files for details. Re-validate accuracy (~90% on spot check).