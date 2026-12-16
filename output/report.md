# Publication classification report

## Phase 3 — updated research areas

Scholar research areas were expanded (12 hand-added areas via `always_keep_areas`, plus synonyms). Input: `Full_data_updated.csv` (SCHOLAR_RESEARCH_AREAS changed for 16 scholars).

**Note:** The old `labels_dev_100.csv` labels were written for the previous area set. Their accuracy/coverage are **not** current quality metrics and are omitted here.

## Full corpus

- **Coverage over all rows**: 3119/4993 = **62.5%**
- **Venue-only matches** (classified from venue keywords with no title hit): **130**
- Prior all-row coverage (phase 2 bags, old areas): 20.2% (1008/4993)

## Kept and dropped areas

Kept areas (35; ≥2 scholars **or** listed in `always_keep_areas`):
- machine learning (24 scholars)
- artificial intelligence (18 scholars)
- deep learning (14 scholars)
- internet of things (11 scholars)
- computer networks (9 scholars)
- computer vision (9 scholars)
- cybersecurity (7 scholars)
- natural language processing (7 scholars)
- agriculture (6 scholars)
- information security (6 scholars)
- wireless communications (6 scholars)
- medicine (5 scholars)
- biology (4 scholars)
- chemistry (4 scholars)
- cloud computing (3 scholars)
- computer science (3 scholars)
- data mining (3 scholars)
- data science (3 scholars)
- medical imaging (3 scholars)
- robotics (3 scholars)
- signal processing (3 scholars)
- agentic ai (2 scholars)
- brain-computer interfacing (2 scholars)
- computer architecture (2 scholars)
- cryptography (2 scholars)
- digital forensics (2 scholars)
- education (2 scholars)
- embedded systems (2 scholars)
- generative ai (2 scholars)
- image processing (2 scholars)
- management sciences (2 scholars)
- network security (2 scholars)
- materials science (1 scholars)
- power systems (1 scholars)
- software engineering (1 scholars)

Dropped areas (72):
- ad hoc networks (1 scholar)
- adaptive systems (1 scholar)
- ai driven cyber security (1 scholar)
- ann (1 scholar)
- applied cryptography (1 scholar)
- artificial swarms (1 scholar)
- automation (1 scholar)
- bioinformatics (1 scholar)
- biomedical engineering (1 scholar)
- blockchain in wireless networks (1 scholar)
- business (1 scholar)
- cloud forensic (1 scholar)
- cloud-based frameworks (1 scholar)
- collective intelligence (1 scholar)
- communication systems (1 scholar)
- communications (1 scholar)
- computer neural network (1 scholar)
- computing (1 scholar)
- convex optimization (1 scholar)
- cooperative communication (1 scholar)
- cost estimation (1 scholar)
- cryptology (1 scholar)
- data driven networks (1 scholar)
- data-driven intelligence (1 scholar)
- digital communication (1 scholar)
- digital twin (1 scholar)
- digital twins (1 scholar)
- dip (1 scholar)
- diverse domains with ai (1 scholar)
- edge computing (1 scholar)
- educational data mining (1 scholar)
- enterprise resource planning implementation (1 scholar)
- federated learning (1 scholar)
- few-shot learning (1 scholar)
- fog/edge computing (1 scholar)
- game theory (1 scholar)
- hei rankings (1 scholar)
- heuristic computing (1 scholar)
- high performance computing (1 scholar)
- image recognition (1 scholar)
- information and technology (1 scholar)
- information systems (1 scholar)
- information theory (1 scholar)
- intrusion detection (1 scholar)
- iot/iov (1 scholar)
- learning and testing systems (1 scholar)
- medical image processing (1 scholar)
- moocs (1 scholar)
- named data networking (1 scholar)
- networkingwsn (1 scholar)
- object detection (1 scholar)
- optimization (1 scholar)
- particle swarm optimization (1 scholar)
- pattern recognition (1 scholar)
- reinforcement learning (1 scholar)
- robotics path planning (1 scholar)
- secure software development (1 scholar)
- self-supervise learning (1 scholar)
- semantic information retrieval (1 scholar)
- smart devices (1 scholar)
- software defined networks (1 scholar)
- software maintenance (1 scholar)
- software process engineering (1 scholar)
- software transition (1 scholar)
- stochastic modeling (1 scholar)
- synthetic data generation (1 scholar)
- time series forecasting (1 scholar)
- vehicular networks (1 scholar)
- wireless comm. (1 scholar)
- wireless mesh network (1 scholar)
- wireless networks (1 scholar)
- wsn (1 scholar)

## Counts per predicted area

- medicine: 663
- agriculture: 278
- wireless communications: 271
- machine learning: 236
- computer networks: 164
- internet of things: 159
- chemistry: 159
- biology: 126
- brain-computer interfacing: 111
- signal processing: 94
- deep learning: 89
- artificial intelligence: 76
- management sciences: 71
- robotics: 69
- data mining: 57
- cybersecurity: 57
- education: 56
- natural language processing: 52
- computer vision: 46
- information security: 42
- cloud computing: 37
- cryptography: 34
- software engineering: 27
- medical imaging: 23
- data science: 23
- embedded systems: 17
- power systems: 16
- image processing: 14
- materials science: 12
- network security: 8
- digital forensics: 8
- agentic ai: 7
- computer science: 7
- generative ai: 6
- computer architecture: 4

## Counts per REASON

- MATCH: 3119
- NO_MATCH: 1816
- BAD_TITLE: 55
- NO_COMMON_AREA: 3

## Per-scholar classification rate

Scholars under 20% classified are flagged (possible wrong Google Scholar profile data).

| Scholar | Total | Classified | % | Flag |
|---|---:|---:|---:|---|
| Dr. Muhammad Sajid Qureshi (1002) | 3 | 0 | 0.0% | LOW |
| Ahmad Din (4) | 37 | 7 | 18.9% | LOW |
| Musharif Ahmed (2000031) | 20 | 5 | 25.0% |  |
| Ammad Noor (16) | 3 | 1 | 33.3% |  |
| Muhammad Muneeb Ullah (2) | 12 | 5 | 41.7% |  |
| Dr. Maria Zuraiz (15) | 7 | 3 | 42.9% |  |
| Zia Ul-Qayyum (3) | 52 | 23 | 44.2% |  |
| Faiza Iqbal (2000008) | 58 | 26 | 44.8% |  |
| Muhammad Shabbir Hassan (2000032) | 663 | 307 | 46.3% |  |
| Dr. Adnan Abid (2000010) | 187 | 87 | 46.5% |  |
| Muhammad Omer Bin Saeed (2000019) | 46 | 22 | 47.8% |  |
| MUHAMMAD SHAHZAD (13) | 162 | 79 | 48.8% |  |
| Dr. Muhammad Shahid Khan (10) | 2 | 1 | 50.0% |  |
| Dr. Samra Kanwal (11) | 4 | 2 | 50.0% |  |
| Ahmad Maaz (2000021) | 4 | 2 | 50.0% |  |
| Dr. Muhammad Zubair (2000028) | 57 | 29 | 50.9% |  |
| Saad Mustafa (2000017) | 32 | 17 | 53.1% |  |
| M Munawwar Iqbal Ch (2000015) | 15 | 8 | 53.3% |  |
| Kashif Javed (2000009) | 39 | 21 | 53.8% |  |
| Ahmad Salman Khan (2000024) | 48 | 27 | 56.2% |  |
| Ali Daud (7) | 239 | 140 | 58.6% |  |
| Dr. Iram Noreen (2000016) | 29 | 17 | 58.6% |  |
| Dr Mansoor Ahmed Khan (1004) | 13 | 8 | 61.5% |  |
| Saif ur Rehman (2000012) | 8 | 5 | 62.5% |  |
| Dr. Muhammad Khalil Afzal, Tenured Professor (2000004) | 165 | 105 | 63.6% |  |
| MUHAMMAD SUFYAN KHAN (5) | 557 | 356 | 63.9% |  |
| Bilal Jan (1) | 50 | 32 | 64.0% |  |
| Saif Ullah Awan (6) | 812 | 534 | 65.8% |  |
| Nasir Ayub (2000001) | 73 | 50 | 68.5% |  |
| Dr. Basit Raza (2000006) | 107 | 74 | 69.2% |  |
| Ali Raza (2000018) | 26 | 18 | 69.2% |  |
| Dr.Arif Ullah (2000025) | 65 | 45 | 69.2% |  |
| Asrar U. H. Sheikh (2000022) | 340 | 238 | 70.0% |  |
| Yasir Niaz Khan (2000011) | 14 | 10 | 71.4% |  |
| Hasan Mahmood (2000013) | 116 | 84 | 72.4% |  |
| Muhammad Awais Javed (2000005) | 169 | 123 | 72.8% |  |
| Shahzad Amin Sheikh (PhD) (2000002) | 86 | 63 | 73.3% |  |
| KHAN FARHAN RAFAT (2000027) | 58 | 43 | 74.1% |  |
| Dr. Asif Mehmood (14) | 8 | 6 | 75.0% |  |
| Sarah Iqbal (2000020) | 8 | 6 | 75.0% |  |
| Saddam Hussain (12) | 89 | 70 | 78.7% |  |
| Muhammad Tahir (2000007) | 66 | 52 | 78.8% |  |
| Prof. Dr. Umar Shahbaz Khan (1001) | 145 | 116 | 80.0% |  |
| Safi Ullah (2000014) | 11 | 9 | 81.8% |  |
| Noman Naseer (8) | 187 | 155 | 82.9% |  |
| Faizan Younas (2000023) | 12 | 10 | 83.3% |  |
| Tanvir Fatima Naik Bukht, Ph.D (2000026) | 37 | 31 | 83.8% |  |
| Khwaja Mansoor (2000003) | 21 | 18 | 85.7% |  |
| Takreem Haider (1003) | 17 | 15 | 88.2% |  |
| Anum Naseem (9) | 4 | 4 | 100.0% |  |
| Zeeshan Ali (2000029) | 1 | 1 | 100.0% |  |
| Syed Sherjeel Gilani (2000030) | 9 | 9 | 100.0% |  |

## Frequent words in NO_MATCH titles

energy (72), detection (66), performance (61), networks (55), learning (54), management (54), optimization (50), smart (50), framework (48), multi (46), control (46), challenges (42), development (41), applications (40), through (39), design (39), classification (38), techniques (38), research (37), evaluation (35), efficient (34), mobile (34), algorithm (34), power (34), computing (33), systematic (33), iot (32), adaptive (31), hybrid (31), enhanced (31), different (30), human (30), towards (29), properties (29), survey (29), cloud (28), flow (28), prediction (28), water (28), recognition (26)

## 30 random classified examples

1. **computer science** (score=3.0, matches=complex | venue:comput intellig | venue:comput) — Efficient Breast Cancer Diagnosis from Complex Mammographic Images Using Deep Convolutional Neural Network
2. **medicine** (score=1.0, matches=carcinoma) — Proton re-irradiation in the adjuvant setting for head and neck squamous cell carcinoma with high risk features
3. **signal processing** (score=6.0, matches=channel estim | channel code) — The effect of channel estimation, interleaving and channel coding on RAKE receivers for mobile DS-CDMA systems
4. **cybersecurity** (score=1.0, matches=secur) — STRIKE: Secure Transmission via Reconstruction-Integrated Key-based Encoding
5. **medicine** (score=1.0, matches=hospit) — IMPACT OF GENDER ON IN HOSPITAL OUTCOMES OF WATCHMAN DEVICE: INSIGHT FROM NATIONAL INPATIENT SAMPLE DATA
6. **deep learning** (score=3.0, matches=deep learn) — ResSqueezeXNet: A lightweight deep learning framework for real-time agricultural logistics optimization in IoT environments
7. **medicine** (score=6.0, matches=patient | diseas | surgeri | hospit | coronari) — In-Hospital Outcomes of Percutaneous Coronary Intervention versus Coronary Artery Bypass Surgery in Patients with STEMI Due to Unprotected L
8. **medicine** (score=2.0, matches=mortal | liver) — S2775 Unraveling the Trends and Disparities in Mortality of Liver Cirrhosis and Sepsis Across the United States: A 21-Year Retrospective Ana
9. **agriculture** (score=1.0, matches=soil) — Impacts of Water Logging on Soil Microbial Intentions and Mung Bean (Vigna radiata L.) Physiology
10. **machine learning** (score=3.0, matches=featur select) — Optimal feature selection from fNIRS signals using genetic algorithms for BCI
11. **data science** (score=5.0, matches=perform metric | predict | workload) — Self-Prediction of Performance Metrics for Dbms Workload
12. **robotics** (score=2.0, matches=venue:robot | venue:autom) — Efficient Edge Server Computing on a Scaled IoT Based Sensory Network
13. **robotics** (score=4.0, matches=venue:robot autom | venue:robot | venue:mechatron | venue:autom) — Determination of temporal window size for classifying the mean value of fNIRS signals from motor imagery
14. **biology** (score=2.0, matches=genet | mutat) — Genetic studies of mutations induced by 3000 gamma rays in drosophila simulans
15. **medicine** (score=1.0, matches=patient) — Hepatitis E virus is the major cause of hepatic decompensation in patients with NAFLD in Bangladesh
16. **deep learning** (score=3.0, matches=deep learn) — Z. Jan Deep learning methods and applications
17. **signal processing** (score=3.0, matches=adapt filter) — An adaptive filtering PN code acquisition scheme with improved acquisition based capacity in DS/CDMA
18. **signal processing** (score=4.0, matches=interfer cancel | detector) — The effect of users' grouping on the linear group-wise successive interference cancellation detectors
19. **internet of things** (score=7.0, matches=wireless sensor | sensor network | blockchain) — Blockchain‐Enhanced Secure Data‐Driven QoS Framework for Wireless Sensor Networks
20. **agriculture** (score=3.0, matches=crop | wheat | soil) — Evaluation of toxic potential of metals in wheat crop grown in wastewater-contaminated soil in Punjab, Pakistan
21. **medicine** (score=4.0, matches=patient | diseas | therapi | diabet) — Dose Requirement and Cost Involvement of Erythropoietin Therapy in Diabetic Chronic Kidney Disease Patients: A Report from Erythropoietin Tr
22. **biology** (score=1.0, matches=protein) — Development of protein enriched shrimp crackers from shrimp shell wastes
23. **chemistry** (score=1.0, matches=oxid) — Potentiometric detection of serotonin, melatonin, and their precursors/metabolites with monolayer-modified indium tin oxide electrode and th
24. **machine learning** (score=3.0, matches=ensembl learn) — An ensemble learning method for emotion charting using multimodal physiological signals
25. **wireless communications** (score=3.0, matches=cognit radio) — Multimedia over cognitive radio networks: algorithms, protocols, and experiments
26. **biology** (score=1.0, matches=pathogen) — Pathogenic rickettsiae encode a secreted lipase that facilitates intracytosolic colonization in host cells
27. **chemistry** (score=2.0, matches=synthesi | nanocomposit) — Synthesis of chitin–bentonite clay based polyurethane bio-nanocomposites
28. **chemistry** (score=1.0, matches=nanoparticl) — Effect of hard magnetic ferrite (Ba0.5Sr0.5Fe12O19) nanoparticles on the mechanical properties of the (Bi, Pb)-2223 phase
29. **computer networks** (score=1.0, matches=network) — Mitigating content poisoning attacks in named data networking: a survey of recent solutions, limitations, challenges and future research dir
30. **biology** (score=1.0, matches=genet) — Genetic variability of Xanthomonas citri pv. citri in South Punjab, Pakistan

See also `output/spot_check.csv` (100 random classified rows, fixed seed, empty CORRECT column).
