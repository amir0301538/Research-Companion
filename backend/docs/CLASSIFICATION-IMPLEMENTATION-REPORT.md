# Computing classification implementation report

- Oracle snapshot 2026-12-04T05:41:40.257Z. 4292 unique publications and 113 Oracle areas.
- 77 scoped computing areas, 1344 computing, 364 non-computing and 2584 uncertain-domain records.
- 406 supported single-area proposals and 3522 held for review, including 938 in-domain records with insufficient area confidence.
- 24 computing BERTopic clusters, 134 HDBSCAN outliers, and 0 run failures.
- Worker runtime 45.46 seconds. Human review export contains 77 entries with blank human labels.
- Current Oracle writes performed for this implementation: 0. The preview and the limited automatic-write policy both await approval.

## Approval fingerprints

- Preview SHA-256 cd457a005d231064b527c65987b8119cfc283032467a9e3c9f873a7f0c1b2bf3
- Limited automatic write policy SHA-256 d57eef4a2f6b56ed0bef53846f7a6f3b5589364adff5bb1540cf4221fecbfd12

## Proposed distribution

| Research area | Oracle ID | Proposed assignments |
|---|---|---:|
| Vehicular Networks | 4000019 | 72 |
| WSN | 4000015 | 37 |
| Blockchain in Wireless Networks | 4000017 | 35 |
| Information Hiding | 4000077 | 26 |
| Brain-Computer Interfacing | 21 | 19 |
| Deep Learning | 3 | 17 |
| Fog/Edge Computing | 4000066 | 16 |
| Educational Data Mining | 1012 | 14 |
| Ad Hoc Networks | 4000048 | 14 |
| Cooperative Communication | 4000014 | 13 |
| Time Series Forecasting | 19 | 11 |
| Robotics path planning | 4000058 | 11 |
| Wireless Communications | 4000018 | 10 |
| Wireless mesh network | 4000084 | 10 |
| Federated Learning | 4000003 | 9 |
| Software Maintenance | 4000073 | 9 |
| Semantic Information retrieval | 9 | 8 |
| Internet of Things | 23 | 8 |
| Natural Language Processing | 4000035 | 8 |
| AI driven Cyber Security | 4000033 | 7 |
| Cloud Computing | 4000012 | 6 |
| Bioinformatics | 4000061 | 5 |
| Particle Swarm Optimization | 4000080 | 5 |
| Intrusion Detection | 4000049 | 4 |
| Artificial Swarms | 10 | 3 |
| Generative AI | 13 | 3 |
| Object detection | 25 | 3 |
| Named Data Networking | 27 | 3 |
| Applied Cryptography | 4000010 | 3 |
| Digital Twins | 4000067 | 3 |
| High Performance Computing | 1 | 2 |
| Data-driven Intelligence | 4000016 | 2 |
| Network Security | 5 | 1 |
| Agentic AI | 12 | 1 |
| Embedded Systems | 1001 | 1 |
| Digital Signal Processing | 4000006 | 1 |
| Cloud-based Frameworks | 4000032 | 1 |
| Few-Shot Learning | 4000050 | 1 |
| Self-Supervise Learning | 4000051 | 1 |
| IoT/IoV | 4000052 | 1 |
| Software Transition | 4000072 | 1 |
| Software defined networks | 4000083 | 1 |

## Representative real proposals

| Oracle ID | Publication | Proposed area | Similarity |
|---|---|---|---:|
| 3000583 | Watermarking Techniques for the Security of Medical Images and Image Sequences | Information Hiding | 0.528 |
| 3000538 | The Deep Learning ResNet101 and Ensemble XGBoost Algorithm with Hyperparameters Optimization Accurately Predict the Lung Cancer | Deep Learning | 0.482 |
| 3000982 | Optimized path planning for unmanned aircraft vehicle systems in crop surveillance | Robotics path planning | 0.469 |
| 44 | Vehicular Communications | Vehicular Networks | 0.753 |
| 3000270 | Overview of digital twin, architecture, and applications | Digital Twins | 0.719 |
| 3000730 | Performance analysis of single and multipath routings in wireless mesh networks | Wireless mesh network | 0.704 |
| 3001043 | The Role of Ad Hoc Networks in Mobile Telecommunication | Ad Hoc Networks | 0.697 |
| 3000803 | A framework for the prediction of earthquake using federated learning | Federated Learning | 0.679 |
| 3000295 | Blockchain‐Enhanced Secure Data‐Driven QoS Framework for Wireless Sensor Networks | Blockchain in Wireless Networks | 0.658 |
| 1965 | A Critical Analysis of Generative AI: Challenges, Opportunities, and Future Research Directions | Generative AI | 0.655 |
| 3001899 | Indoor mobile localization using wireless sensor networks (wsns) | WSN | 0.651 |
| 1530 | An integrated framework for course adapted student learning analytics dashboard | Educational Data Mining | 0.631 |
| 3001439 | Overview of Wireless Communications | Wireless Communications | 0.629 |
| 1968 | Generative AI revolution in cybersecurity: a comprehensive review of threat intelligence and operations | AI driven Cyber Security | 0.620 |
| 100111 | Microcontrollers and embedded systems | Embedded Systems | 0.617 |
| 3000440 | AI‐Enabled Energy‐Efficient Fog Computing for Internet of Vehicles | Fog/Edge Computing | 0.608 |
| 3000191 | Internet of things (IoT): Operating system, applications and protocols design, and validation techniques | Internet of Things | 0.596 |
| 3001650 | Eliciting theory for software maintenance SLA management framework | Software Maintenance | 0.594 |
| 3001224 | Low-complexity particle swarm optimization for time-critical applications | Particle Swarm Optimization | 0.590 |
| 670 | Revealing Method for the Intrusion Detection System | Intrusion Detection | 0.574 |

## V1 mistakes rechecked

- 390 · REVIEW_REQUIRED · preserved without an assignment.
- 447 · REVIEW_REQUIRED · preserved without an assignment.
- 1416 · OUT_OF_DOMAIN · preserved without an assignment.
- 3000949 · OUT_OF_DOMAIN · preserved without an assignment.

## Verification

- Windows live incremental test used six real titles from the Oracle snapshot and reused the fitted BERTopic model without refitting. No academic records were inserted for testing.
- Live browser tests on both configured origins verified the administrator dashboard, live classifications, domain filters, exact CSV downloads, public publication and area details, and a scholar avatar. The protected endpoints rejected a scholar. The save-only recommendations path returned Oracle assignments only.
- Python, NestJS and React tests ran on Windows. The existing historical full-corpus preview is still protected against apply.
- Python passed 10 tests. Backend passed 70 tests with 2 skipped, plus lint, the service builds and a five-process integration test. Frontend passed 42 tests, lint and build.
- The registry SHA-256 stayed identical after a full product restart. Startup found no pending work and created no duplicate runs.
- Final Oracle audit found 4,292 publications, 0 saved areas and 0 invalid area references. The live recommendation test therefore verified the saved-only path with an empty result.

Start from the Project root with: node .start-product.cjs

Run files: backend/.classification-runs/d87ed481-9063-4c5c-9f7e-ebe1bb936394/
