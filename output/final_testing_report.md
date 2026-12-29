# Final Testing Report: Publication Classification Coverage

**Branch:** `feature/rc-website`  
**Snapshot time:** 20 December 2026, 12:38 PKT  
**Data source:** live Oracle `RESEARCH_COMPANION`  
**Scope:** analysis only. No code or database rows were changed.  
**Classifier replay:** title-only, venue ignored, one area per publication, candidate areas = original scholar areas plus `MODEL_SUGGESTED_AREAS`. Replay matched the database on all 7,025 publications.

## 1. Current Stats

| Metric | Value |
|---|---:|
| Total publications | 7,025 |
| Classified publications | 4,489 |
| Unclassified publications | 2,536 |
| Coverage | 63.90% |
| Total scholars | 84 |
| Scholars with publications | 81 |
| Research areas in `RESEARCH_AREAS` | 172 |
| Rows in `MODEL_SUGGESTED_AREAS` | 256 |
| Scholars with at least one suggested area | 72 |
| Original scholar-area links | 306 |
| Average original areas per scholar | 3.64 |
| Average model-suggested areas per scholar | 3.05 |
| Average combined areas per scholar | 6.69 |

Averages use all 84 scholars. Combined areas are the unique union of original and suggested `RESEARCH_AREA_ID`s. Three scholars have no original area. Twelve scholars have no stored suggestion.

Coverage rose from the earlier original-area-only result of 2,548 classified publications (36.27%) to 4,489 classified publications (63.90%) after additive model suggestions.

## 2. Bag of Words

| Metric | Value |
|---|---|
| Areas with a bag | 35 |
| Average keywords per bag | 32.89 |
| Smallest bag | 30 keywords (`network security` and several others) |
| Largest bag | 35 keywords |
| Bag source used by live classification | `nlp/Research-Companion/bags_of_words.json` only |
| Generated bags used in the live run | No |

The live suggestion step ran with bag generation disabled. Classification therefore used only the existing `bags_of_words.json` file. `kept_areas.json` lists the same 35 canonical areas.

Every bag currently in use has 30–35 keywords. The coverage gap is missing vocabulary and missing area mapping.

### Areas used on scholars that do not resolve to a bag

These 45 `RESEARCH_AREAS` names are linked to scholars, either as original areas or as mapped suggestions, and do not normalize onto a kept bag area. Classification ignores them.

| Area name | Original links | Suggested links | Normalized form |
|---|---:|---:|---|
| Adaptive Systems | 1 | 0 | adaptive systems |
| Algorithm design and analysis | 1 | 0 | algorithm design and analysis |
| ANN | 1 | 0 | ann |
| Artificial Swarms | 1 | 0 | artificial swarms |
| Automation | 1 | 0 | automation |
| Blockchain in Wireless Networks | 1 | 0 | blockchain in wireless networks |
| Business | 1 | 0 | business |
| Computer Neural Network | 1 | 0 | computer neural network |
| Context-Aware Computing | 1 | 0 | context-aware computing |
| Convex Optimization | 1 | 0 | convex optimization |
| Cooperative Communication | 1 | 0 | cooperative communication |
| Cost estimation | 1 | 0 | cost estimation |
| Data driven Networks | 1 | 0 | data driven networks |
| Data Science and Computer | 1 | 0 | data science and computer |
| Data-driven Intelligence | 1 | 0 | data-driven intelligence |
| Digital twin | 1 | 0 | digital twin |
| Digital Twins | 1 | 0 | digital twins |
| Enterprise Resource Planning Implementation | 1 | 0 | enterprise resource planning implementation |
| Few-Shot Learning | 1 | 0 | few-shot learning |
| Game Theory | 1 | 0 | game theory |
| Heuristic Computing | 1 | 0 | heuristic computing |
| Human-aware Computing | 1 | 0 | human-aware computing |
| Information and Technology | 1 | 0 | information and technology |
| Information Systems | 1 | 0 | information systems |
| Information Theory | 1 | 0 | information theory |
| Intelligent Transportation Systems (I | 1 | 0 | intelligent transportation systems (i |
| Learning and Testing Systems | 1 | 0 | learning and testing systems |
| Named Data Networking | 1 | 0 | named data networking |
| NetworkingWSN | 1 | 0 | networkingwsn |
| Particle Swarm Optimization | 1 | 0 | particle swarm optimization |
| Pervasive Systems | 1 | 0 | pervasive systems |
| Robotics path planning | 1 | 0 | robotics path planning |
| Self-Supervise Learning | 1 | 0 | self-supervise learning |
| Semantic Information retrieval | 1 | 0 | semantic information retrieval |
| Sensors | 1 | 0 | sensors |
| Smart Devices | 1 | 0 | smart devices |
| Social Network Analysis | 1 | 0 | social network analysis |
| Software defined networks | 1 | 0 | software defined networks |
| Statistical analysis | 1 | 0 | statistical analysis |
| Stochastic Modeling | 1 | 0 | stochastic modeling |
| Synthetic Data Generation | 1 | 0 | synthetic data generation |
| Wireless Comm. | 1 | 0 | wireless comm |
| Wireless mesh network | 1 | 0 | wireless mesh network |
| \|\| Quantum Cryptography | 1 | 0 | quantum cryptography |
| \|\| Smart Grid Security | 1 | 0 | smart grid security |

Several of these names already have aliases in `area_aliases.json`, but the alias key does not survive area-name cleanup:

- `|| Quantum Cryptography` is stripped to `quantum cryptography`, while the alias key is `|| quantum cryptography`.
- `|| Smart Grid Security` is stripped to `smart grid security`, while the alias key is `|| smart grid security`.
- `Wireless Comm.` is stripped to `wireless comm`, while the alias key is `wireless comm.`.

`GIS` does resolve, but it maps to the `agriculture` bag. That bag is a weak fit for GIS-labelled records that are not agricultural.

All 172 database areas are linked to at least one scholar. The unused-area list is empty.

## 3. Unclassified Analysis

Replay of the current classifier on the live snapshot:

| Reason | Count | Share of unclassified |
|---|---:|---:|
| No keyword match against the scholar's bag areas | 2,499 | 98.54% |
| Bad or junk title | 30 | 1.18% |
| Score reached, then blocked by the medical-imaging guard | 7 | 0.28% |
| Below `min_score` | 0 | 0% |
| No usable scholar area | 0 | 0% |

Every unclassified publication still has at least one scholar area that maps to a bag. The remaining gap is almost entirely a title that shares no bag keyword with those areas.

`min_score` is already `0.5`. A single keyword hit scores `1.0`, so lowering the threshold would not classify these records.

### Sample of 25 unclassified publications

| # | Title | Scholar areas (original + suggested) | Why it stayed Unclassified |
|---|---|---|---|
| 1 | An EKF based estimation scheme for sedimentation processes in vessels using EIT-type measurement data | Original: Electrical Impedance Tomography; Optimization Algorithms. Suggested: Computer Networks; Image Processing; Machine Learning; Signal Processing | Medical imaging matched `eit` with score 1.0, then the medical-imaging guard rejected it because the title lacked the required imaging/computational cues. |
| 2 | Reproducibility of ellipsoid zone (EZ) parameters measured under different OCT scan settings in retinitis pigmentosa (RP) | Original: Cost estimation; Deep Learning; Image recognition; Medical Imaging. Suggested: Bioinformatics; GIS; Healthcare; Machine Learning | Medical imaging matched `retin` and `scan` with score 2.0. OCT is not treated as a strong imaging cue, and the title has no computational cue, so the guard blocked the assignment. |
| 3 | Imran | Original: Artificial Intelligence. Suggested: Bioinformatics; GIS; Healthcare | Bad title: too short and too few letters. |
| 4 | CNN–LSTM | Original: Artificial Intelligence; Brain-Computer Interfacing; Machine Learning; Robotics; fNIRS. Suggested: Computer Science; Deep Learning; Internet of Things | Bad title under the letter-count check, even though `cnn` and `lstm` are in the deep-learning bag. |
| 5 | Khan | Original: Information Security; Internet of Things; Named Data Networking. Suggested: Artificial Intelligence; Computer Networks; Cybersecurity; Machine Learning | Bad title: author-name fragment. |
| 6 | ICMSSP 2016 | Original: Biomedical Engineering; Communication Systems; Digital Signal Processing; Machine Learning. Suggested: Computer Networks; Computer Science; Education; Robotics | Bad title: conference stub with too little alphabetic content. |
| 7 | Test case prioritization for nunit based test plans in agile environment | Original: Applied AI; Machine Learning; Semantic Information retrieval. Suggested: Cloud Computing; Computer Networks; Education; Internet of Things | No keyword match. The software-engineering bag contains `test case`, `agile`, and `testing`, but that area is not on this scholar. |
| 8 | Automatic inspection system using machine vision | Original: Automation; BCI; Embedded Systems; Image Processing; Robotics. Suggested: Artificial Intelligence; Deep Learning; Internet of Things; Machine Learning | No keyword match. Image-processing and robotics bags lack `machine vision` and `inspection`. Computer vision is not a candidate area. |
| 9 | OpenRank–a novel approach to rank universities using objective and publicly verifiable data sources | Original: Educational Data Mining; HEI Rankings; Learning and Testing Systems; MOOCs. Suggested: none | No keyword match. Education is the only usable bag, and it lacks `university`, `rank`, and `ranking`. |
| 10 | Time series analysis of soil radon in Northern Pakistan: Implications for earthquake forecasting | Original: Cryptography; Information Security. Suggested: Computer Science; Cybersecurity; Generative AI; Medical Imaging | No keyword match. The title is outside the scholar's security and computing areas. Machine learning has `forecasting`, but that area was not suggested. |
| 11 | A survey of trajectory planning techniques for autonomous systems | Original: Cryptology; Digital Forensics; Information Security. Suggested: Computer Networks; Cybersecurity; Healthcare; Image Processing | No keyword match. Robotics is the natural area and was not suggested. |
| 12 | EkmEx-an extended framework for labeling an unlabeled fault dataset | Original includes Software testing and Software fault tolerance on a coauthor; also Machine Learning and related areas. Suggested areas include several computing fields | No keyword match. Software-engineering bag has `software defect` and `bug prediction`, but not `fault dataset` or `fault labeling`. |
| 13 | Determination of total phenolic, flavonoid, carotenoid, and mineral contents in peel, flesh, and seeds of pumpkin (Cucurbita maxima) | Original: Agentic AI; Artificial Swarms; Collective Intelligence; Generative AI; Reinforcement Learning. Suggested: Computer Science; Computer Vision; Medical Imaging; Robotics | No keyword match. The paper is chemistry/food science, and chemistry was not suggested. |
| 14 | Urdu language processing: a survey | Original: Agentic AI; Machine Learning; Time Series Forecasting. Suggested: Artificial Intelligence; Deep Learning; Information Security; Natural Language Processing | No keyword match. NLP is a candidate, but the bag has `natural language` and `nlp`, not `language processing` or `Urdu`. |
| 15 | A review of career selection models | Original includes Machine Learning, Computer Vision, and Social Network Analysis. Suggested includes Artificial Intelligence, Computer Science, and NLP | No keyword match. The title has no bag term from the candidate areas. |
| 16 | List of Reviewers for the 11th International Conference on Frontiers of Information Technology (FIT 2013) | Original includes Education, Information Systems, and Machine Learning. Suggested includes Computer Science and Data Science | No keyword match. This is a reviewer list, not a research title with area keywords. |
| 17 | CVit-Net: A conformer driven RGB-D salient object detector with operation-wise attention learning | Original: Artificial Intelligence; Computer Vision; Deep Learning; Object detection. Suggested: none | No keyword match. Computer vision has `object detection`, but the title uses `object detector`. Stemming does not equate those forms. |
| 18 | Optimizing the performance of data warehouse by query cache mechanism | Original includes Information Security, IoT, and `|| Quantum Cryptography`. Suggested: Artificial Intelligence; Computer Networks; Cybersecurity; Internet of Things; Machine Learning | No keyword match. Data-warehouse and query-cache terms are absent from the candidate bags. Quantum cryptography also failed to map because of the `||` alias key. |
| 19 | A note on activation energy and magnetic dipole aspects for Cross nanofluid subjected to cylindrical surface | Original: IoT; Machine Learning; NLP. Suggested: Education; GIS | No keyword match. The title is applied physics/fluids. Chemistry and materials science were not suggested. |
| 20 | Results in Engineering | Original includes ERP, IoT, Machine Learning, and NLP. Suggested includes Bioinformatics, Education, GIS, and Healthcare | No keyword match. The stored title is a journal name. |
| 21 | A survey on various unimodal biometric techniques | Original: Artificial; Computer Neural Network; Computer Science; Deep Learning; Pattern Recognition. Suggested: Data Mining; Machine Learning | No keyword match. Computer vision is a candidate through Pattern Recognition, but the bag has no `biometric` term. `Computer Neural Network` and `ANN`-style names do not map to deep learning. |
| 22 | The impact of digital transformation on business performance: A study of small & medium enterprises | Original: Cyber Security; Digital Forensics; Information and Technology; Network Security. Suggested: Information Security; Internet of Things | No keyword match. Management/business vocabulary is outside the candidate bags. |
| 23 | Human gait recognition subject to different covariate factors in a multi-view environment | Original: Automation; BCI; Embedded Systems; Image Processing; Robotics. Suggested: Artificial Intelligence; Deep Learning; Internet of Things; Machine Learning | No keyword match. Image processing and robotics bags lack `gait`. Computer vision was not suggested. |
| 24 | Using segformer for effective semantic cell segmentation for fault detection in photovoltaic arrays | Original: Automation; BCI; Embedded Systems; Image Processing; Robotics. Suggested: Artificial Intelligence; Deep Learning; Internet of Things; Machine Learning | No keyword match. `segmentation` is in the computer-vision and medical-imaging bags, not as a standalone image-processing keyword. Deep learning has `transformer` but not `segformer`. |
| 25 | Design, closed-form modeling and analysis of SU-8 based electrothermal microgripper for biomedical applications | Original: Automation; BCI; Embedded Systems; Image Processing; Robotics. Suggested: Artificial Intelligence; Deep Learning; Internet of Things; Machine Learning | No keyword match. Robotics has `actuator` and `mechatronics`, but not `microgripper` or `electrothermal`. |

### Main reasons publications remain unclassified

1. **Title keywords are missing from the scholar's candidate bags.** 2,499 of 2,536 unclassified publications have usable bag areas and still score zero. Many titles are clearly about vision, software testing, NLP, chemistry, or education, but the matching bag either lacks the title wording or is not among that scholar's areas.
2. **Scholar area lists are narrower than the publication record.** A what-if replay that scored every unclassified title against all 35 bags would classify 1,326 of the current 2,536 unclassified publications and raise coverage from 63.90% to 82.78%. Those 1,326 titles already match some existing bag; they remain unclassified because that bag is not attached to the scholar.
3. **A further 1,180 titles match none of the 35 bags.** Even an unrestricted bag search would leave these unclassified, plus the 30 bad titles. Bag expansion is required for this remainder.
4. **Forty-five scholar area names never enter classification** because they do not map to a bag. The largest unclassified groups sit with scholars whose original area is unmapped or very broad:
   - Muhammad Shabbir Hassan: 414 unclassified of 663; only original area is Enterprise Resource Planning Implementation.
   - Saif Ullah Awan: 413 unclassified of 812; only original area is Artificial Intelligence.
   - Farooq Ahmad: 226 unclassified of 387.
   - MUHAMMAD SUFYAN KHAN: 183 unclassified of 557.
5. **Suggestion output is capped and sometimes off-topic.** Suggestions are limited to four kept areas and require title evidence. Several scholars received `GIS`, which becomes the agriculture bag, instead of the area that actually dominates their unclassified titles.
6. **Guard and title-quality rules account for a small remainder.** Seven medical-imaging titles were blocked after a keyword hit. Thirty titles are stubs such as `Khan`, `Imran`, or `CNN–LSTM`.
7. **`min_score` is not holding coverage back.** No unclassified publication failed only because its score was below 0.5.

Title probes on the 2,536 unclassified records found frequent leftover vocabulary: education-like terms 85, computer-vision-like terms 91, software-engineering-like terms 63, wireless terms 59, chemistry terms 58, medicine terms 49, and power-system terms 46. These counts are title-word probes, not confirmed labels.

## 4. Coverage Improvement Suggestions

These are recommendations only. None of them were applied.

1. **Repair alias keys before adding new bags.** Normalize alias keys with the same cleanup used for scholar area names. Map `quantum cryptography` to `cryptography`, `smart grid security` to `cybersecurity` or `power systems`, and `wireless comm` to `wireless communications`. This is a small change with immediate effect on scholars who currently lose those areas.
2. **Add aliases for frequent unmapped scholar areas.** Highest-value mappings from the unclassified set:
   - `Enterprise Resource Planning Implementation` → management sciences, or a new ERP bag
   - `Cost estimation` → software engineering or management sciences
   - `Information Systems` → computer science or management sciences
   - `Cooperative Communication`, `Wireless mesh network`, `Named Data Networking`, `Software defined networks`, `NetworkingWSN` → computer networks or wireless communications
   - `ANN`, `Computer Neural Network` → deep learning
   - `Few-Shot Learning`, `Self-Supervise Learning` → machine learning
   - `Robotics path planning`, `Automation` → robotics
   - `Particle Swarm Optimization` → artificial intelligence
   - `Semantic Information retrieval` → natural language processing
3. **Expand weak bags with the title forms that currently miss.**
   - NLP: `language processing`, `urdu`, `low resource language`
   - Computer vision: `object detector`, `salient object`, `gait`, `biometric`, `machine vision`, `rgb-d`
   - Image processing: standalone `segmentation`, `inspection`
   - Deep learning: `segformer`, `conformer`, `cnn-lstm` as a recoverable short title only if the bad-title rule is relaxed
   - Education: `university ranking`, `hei ranking`, `rank universities`
   - Software engineering: `fault dataset`, `fault localization`, `nunit`, `test plan`
   - Robotics: `electromyography`, `microgripper`, `gait`
   - Medicine: keep clinical terms, and add OCT if medical-imaging assignment is intended
4. **Improve suggestion logic for the scholars who dominate the unclassified set.** Re-run suggestions for scholars with many leftover unclassified titles, allow more than four suggestions when title evidence supports them, and reject suggestions whose bag does not match the leftover titles. Saif Ullah Awan and Muhammad Shabbir Hassan alone account for 827 unclassified publications.
5. **Add bags only for areas that remain unmapped after alias repair and that occur often.** ERP, information systems, and cost estimation are the strongest candidates. Rare one-scholar labels can stay aliased onto an existing kept area.
6. **Keep `min_score` at 0.5.** The current threshold is already low enough that a single keyword hit classifies a title. Lowering it further would not recover the 2,499 no-match titles.
7. **Review the medical-imaging guard on OCT and EIT titles.** Seven publications already scored against the medical-imaging bag and were then dropped. If those titles should count as medical imaging, add `oct` and `eit` to the strong imaging cues.
8. **Clean junk titles separately from coverage tuning.** Thirty records are stubs or venue fragments. Repairing those titles in the source data would help more than changing the classifier.
9. **Do not classify against all 35 bags for every scholar.** That what-if raises coverage to 82.78%, and it also weakens the current rule that a publication may use only its scholars' areas. Prefer better aliases, better suggestions, and fuller bags.

## 5. Practical Next Step

The largest safe coverage gain is alias repair plus suggestion review for the high-unclassified scholars, followed by targeted bag expansion for NLP, computer vision, education, and software engineering. A second classification pass after those changes can be measured against the current baseline of 4,489 classified publications and 63.90% coverage.
