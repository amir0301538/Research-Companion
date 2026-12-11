# Research Companion Windows Oracle classification preview

Run 6cc36c22-4b37-41c4-8c2b-59cc45c0ac3e used a transaction-consistent Oracle snapshot. The browser catalogue and admin API counts matched the database.

- Snapshot 2026-12-04T05:08:13.686Z included 4292 unique publications, 113 unique canonical areas, and 50 publication-linked scholars.
- Corpus SHA-256 f5aef61ee5edcb6c59b686733a933c86149f9eadb021acdb9c022eb99c3ae41c.
- Taxonomy SHA-256 b8c5cf0beecab18cb0ac9edc30cc1ceb2c098d0e94c4890d4787d26519316be8.
- 4292 single-label predictions, 72 BERTopic clusters, 579 outliers, 0 unusable texts, and 3266 weak or ambiguous predictions.
- Oracle had 0 assigned publications and 4292 unclassified publications at extraction.
- The proposed update covers 4292 unclassified publications, including 3266 flagged for review.
- 113 of 113 areas received proposed assignments.
- Processing took 129.49 seconds on Windows CPU.
- Preview SHA-256 3b25f4ed912f6cba835a1a55344dac7ef3964038f813a8ae5e9cfa02b3b15482.
- Oracle records updated for this preview total 0.

## Verification

- Windows Python 3.12.10 uses the project-local 64-bit CPU environment. PyTorch 2.8.0+cpu, Sentence Transformers 3.4.1, Transformers 4.49.0, BERTopic 0.17.4, UMAP 0.5.7, HDBSCAN 0.8.44, and NumPy 2.2.6 installed from Windows-compatible wheels. Imports and `pip check` passed.
- MiniLM revision `1110a243fdf4706b3f48f1d95db1a4f5529b4d41` produced 384-dimensional embeddings locally. The corpus was title-only because Oracle has no publication abstract or description column.
- Each of the 4,292 CSV rows matches the JSON publication and area IDs. The scores were independently checked against the 80/20 formula for topic-aware records and document similarity for outliers. The human-review template contains 60 rows with blank human labels.
- The 3,266 review flags include 1,383 close competing scores, 244 low similarities, and 1,639 with both. A sheep-ration paper proposed for Cryptography illustrates a poor match in the reviewed output. Keep this preview for review before applying it.
- Windows Python tests passed 7 of 7, including live artifact validation. Backend lint, all five builds, and the isolated cross-process suite passed. Backend unit tests passed 68 with 2 skipped. Frontend build and lint passed, and 42 tests passed.
- The live Oracle admin browser started this run. Both origins displayed real results and completed weak-filter and byte-identical CSV export checks. The Apply button remained disabled. The live gateway returned HTTP 403 to a scholar attempting to start a run. Browser test sessions were signed locally for existing accounts.
- Both frontend origins served live Oracle publication lists and details, research-area details, and scholar avatars while the run was active. The live scholar preference and recommendation history reads returned HTTP 200. The older broad browser suites did not complete their scholar selection and university checkbox checks.
- Post-apply verification awaits authorization. The final Oracle read still reported 0 classified and 4,292 unclassified publications.

## Proposed distribution

| Area ID | Area | Proposed updates |
| --- | --- | ---: |
| 4000018 | Wireless Communications | 267 |
| 15 | Medical Imaging | 205 |
| 4000008 | Biomedical Engineering | 138 |
| 4000061 | Bioinformatics | 131 |
| 4000056 | GenAI | 126 |
| 4000019 | Vehicular Networks | 108 |
| 3 | Deep Learning | 107 |
| 22 | fNIRS | 97 |
| 1003 | BCI | 93 |
| 4000036 | Education | 92 |
| 4000080 | Particle Swarm Optimization | 86 |
| 4000052 | IoT/IoV | 82 |
| 1006 | HEI Rankings | 81 |
| 4000075 | Medical Image processing | 81 |
| 4 | IoT | 78 |
| 4000006 | Digital Signal Processing | 72 |
| 4000073 | Software Maintenance | 72 |
| 4000010 | Applied Cryptography | 71 |
| 4000048 | Ad Hoc Networks | 68 |
| 35 | Information and Technology | 64 |
| 4000053 | DIP | 64 |
| 32 | Artificial | 63 |
| 6 | Machine Learning | 60 |
| 16 | Cost estimation | 57 |
| 1012 | Educational Data Mining | 57 |
| 4000012 | Cloud Computing | 57 |
| 9 | Semantic Information retrieval | 56 |
| 4000017 | Blockchain in Wireless Networks | 53 |
| 4000069 | Data Mining | 53 |
| 17 | Image recognition | 51 |
| 4000062 | Adaptive Systems | 51 |
| 25 | Object detection | 50 |
| 7 | Computer Vision | 48 |
| 4000060 | Wireless Networks | 48 |
| 4000035 | Natural Language Processing | 44 |
| 4000077 | Information Hiding | 44 |
| 10 | Artificial Swarms | 41 |
| 31 | Pattern Recognition | 40 |
| 4000033 | AI driven Cyber Security | 38 |
| 4000014 | Cooperative Communication | 36 |
| 4000084 | Wireless mesh network | 36 |
| 1011 | Learning and Testing Systems | 35 |
| 1013 | MOOCs | 35 |
| 4000058 | Robotics path planning | 35 |
| 28 | NLP | 34 |
| 1009 | Cryptology | 34 |
| 19 | Time Series Forecasting | 32 |
| 4000042 | Cybersecurity | 31 |
| 4000064 | Communications | 30 |
| 4000068 | digital communication | 29 |
| 4000007 | Communication Systems | 28 |
| 4000031 | Stochastic Modeling | 28 |
| 4000066 | Fog/Edge Computing | 28 |
| 4000070 | Software Engineering | 28 |
| 4000049 | Intrusion Detection | 26 |
| 23 | Internet of Things | 25 |
| 20 | Robotics | 24 |
| 5 | Network Security | 22 |
| 4000059 | Edge Computing | 22 |
| 4000074 | NetworkingWSN | 22 |
| 1001 | Embedded Systems | 20 |
| 1002 | Image Processing | 20 |
| 4000034 | Data driven Networks | 20 |
| 4000044 | Business | 20 |
| 4000065 | Optimization | 20 |
| 30 | Computer Neural Network | 19 |
| 4000024 | Data Science | 19 |
| 1 | High Performance Computing | 18 |
| 4000005 | Diverse Domains with AI | 18 |
| 4000081 | Heuristic Computing | 18 |
| 24 | Computer Networks | 17 |
| 4000032 | Cloud-based Frameworks | 17 |
| 4000043 | Smart Devices | 17 |
| 21 | Brain-Computer Interfacing | 15 |
| 4000015 | WSN | 15 |
| 8 | Applied AI | 14 |
| 4000003 | Federated Learning | 14 |
| 12 | Agentic AI | 13 |
| 4000029 | Computer Architecture | 13 |
| 4000071 | Software Process Engineering | 13 |
| 29 | Computer Science | 12 |
| 4000021 | Security | 12 |
| 4000051 | Self-Supervise Learning | 12 |
| 4000063 | Signal Processing | 12 |
| 1005 | Automation | 11 |
| 4000011 | Cloud Forensic | 11 |
| 4000054 | ML | 11 |
| 11 | Collective Intelligence | 10 |
| 13 | Generative AI | 10 |
| 4000037 | Information Systems | 10 |
| 4000050 | Few-Shot Learning | 10 |
| 4000083 | Software defined networks | 10 |
| 4000025 | Machine/Deep Learning | 9 |
| 4000030 | Convex Optimization | 9 |
| 4000076 | Digital twin | 9 |
| 4000016 | Data-driven Intelligence | 8 |
| 4000055 | ANN | 8 |
| 4000072 | Software Transition | 8 |
| 34 | Digital Forensics | 7 |
| 4000078 | Artificial Intel | 7 |
| 27 | Named Data Networking | 6 |
| 4000046 | Game Theory | 5 |
| 33 | Cyber Security | 4 |
| 1007 | Cryptography | 4 |
| 14 | Reinforcement Learning | 3 |
| 18 | Artificial Intelligence | 3 |
| 4000022 | Computing | 3 |
| 4000045 | Information Theory | 3 |
| 4000057 | AI | 3 |
| 4000067 | Digital Twins | 3 |
| 2 | A.I | 2 |
| 4000079 | Wireless Comm. | 2 |
| 26 | Information Security | 1 |

## Representative classifications

| ID | Publication | Proposed area | Score | Topic | Review |
| --- | --- | --- | ---: | --- | --- |
| 44 | Vehicular Communications | Vehicular Networks (4000019) | 0.819 | 12 | No |
| 3001439 | Overview of Wireless Communications | Wireless Communications (4000018) | 0.801 | 28 | No |
| 100111 | Microcontrollers and embedded systems | Embedded Systems (1001) | 0.748 | 45 | No |
| 3001043 | The Role of Ad Hoc Networks in Mobile Telecommunication | Ad Hoc Networks (4000048) | 0.742 | 7 | No |
| 2037 | Edge computing: architecture and security | Edge Computing (4000059) | 0.710 | 15 | No |
| 3001798 | Innocuous communication via HTML hiding data in plain sight | Information Hiding (4000077) | 0.690 | 52 | No |
| 3001146 | Optimal path planning for mobile robots using memory efficient A | Robotics path planning (4000058) | 0.686 | 8 | No |
| 1968 | Generative AI revolution in cybersecurity: a comprehensive review of threat intelligence and operations | AI driven Cyber Security (4000033) | 0.685 | 3 | No |
| 3001650 | Eliciting theory for software maintenance SLA management framework | Software Maintenance (4000073) | 0.672 | 27 | No |
| 39 | Z. Jan Deep learning methods and applications | Deep Learning (3) | 0.664 | 66 | No |
| 1842 | Signal Processing for Brain–Computer Interfaces | BCI (1003) | 0.663 | 2 | Yes |
| 3001635 | Performance evaluation of cloud computing resources | Cloud Computing (4000012) | 0.658 | 29 | No |
| 3001224 | Low-complexity particle swarm optimization for time-critical applications | Particle Swarm Optimization (4000080) | 0.799 | Outlier | No |
| 3001413 | Principles of transmission and detection of digital signals | Digital Signal Processing (4000006) | 0.699 | Outlier | No |
| 3001074 | Power Control in Ad Hoc Networks | Ad Hoc Networks (4000048) | 0.692 | Outlier | No |
| 3001766 | Towards Sustainable IoT: A Digital Signature‐Enhanced Federated Learning Approach | Federated Learning (4000003) | 0.666 | Outlier | No |
| 447 | Effects of pioglitazone on the components of diabetic dyslipidemia: Results of double-blind, multicenter, randomized studies | DIP (4000053) | 0.018 | 61 | Yes |
| 3000949 | Effect of different types of dried animal excreta on the digestibility of various nutrients of a composite sheep ration. | Cryptography (1007) | 0.028 | 14 | Yes |
| 390 | Proton re-irradiation in the adjuvant setting for head and neck squamous cell carcinoma with high risk features | Network Security (5) | 0.032 | 21 | Yes |
| 1416 | Qualitative Analysis of Two Phenolic isomers of Carvacrol and Thymol by using Briggs-Rauscher Oscillator System | Artificial (32) | 0.037 | 21 | Yes |

## Reviewed update and rollback

The human-review CSV leaves human labels blank. Similarity scores and operational coverage do not measure human-validated accuracy.

Before applying an approved digest, the application rechecks both live digests under locks and writes a private before-image of all publication-area mappings and the proposed updates. The parameterized transaction fills pending assignments and rolls back before commit on a mismatch or error. After commit, a separately approved rollback compares each current area ID with the applied area ID and restores the backed-up values for matching rows after checking for intervening changes.

The run files are stored under backend/.classification-runs/6cc36c22-4b37-41c4-8c2b-59cc45c0ac3e/.
