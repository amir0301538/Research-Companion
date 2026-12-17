# Accuracy spot-check report

**Branch:** `feature/classification-improved-coverage`  
**Source:** `output/classified_improved.csv` (MATCH rows only)  
**Sample:** 150 publications (fixed seed 42)

## Headline metrics

| Metric | Value |
|--------|------:|
| Full-corpus coverage | **71.2%** (5116/7187) |
| Sample size (MATCH only) | 150 |
| CORRECT | 135 |
| WRONG | 6 |
| BORDERLINE | 9 |
| **Strict accuracy** (CORRECT / all) | **90.0%** |
| **Precision-style accuracy** (CORRECT / (CORRECT+WRONG)) | **95.7%** |
| Acceptable rate (CORRECT+BORDERLINE) | 96.0% |

Target was ~75%. Measured precision-style accuracy on this sample is **95.7%**.

## Judgment rubric

- **CORRECT** — title clearly belongs to the assigned research area
- **WRONG** — title clearly belongs to a different domain
- **BORDERLINE** — plausible but another area would fit as well or better

## Wrong assignments (6)

- **robotics** — Control of Alternaria leaf spot of potato by various fungicides in Peshawar region [Pakistan]
  - Potato leaf spot fungicides — agriculture, not robotics
- **internet of things** — Nanograin Mn–Zn ferrite smart cores to miniaturize electronic devices
  - Mn-Zn ferrite smart cores — materials science, not IoT
- **management sciences** — Mucosal Transplantation for the Management of Stricture after Endoscopic Submucosal Dissection.
  - Mucosal transplantation post-ESD — medicine, not management
- **computer networks** — A review on big data and social network analytics techniques
  - Big data and social network analytics — data science, not networks
- **computer vision** — Microservice antipatterns: Causes, detection, and refactoring challenges
  - Microservice antipatterns — software engineering, not CV
- **computer science** — Optimal Capacitor Placement in a Distribution System Using ETAP Software
  - Capacitor placement distribution system — power systems, not CS

## Borderline cases (9)

- **computer science** — A bacterial foraging based smart offloading for IoT sensors in edge computing
  - IoT edge offloading; CS ok via optimization but IoT fits better
- **data science** — A Data-Driven Dynamic Obstacle Avoidance Method for Liquid-Carrying Plant Protection UAVs. Agronomy 
  - UAV obstacle avoidance; robotics/automation more than data science
- **chemistry** — Fractional Order Analysis of Pulsatile Blood-Nanoparticle Flow in Femoral and Coronary Arteries Unde
  - Blood-nanoparticle arterial flow; biomedical fluids more than chemistry
- **computer networks** — Guest Editorial: Exploring IoT systems in businesses: Frameworks, use cases, policies, protocols and
  - Guest editorial IoT systems; IoT fits as well as networks
- **management sciences** — Techno-economic analysis of green hydrogen production from wind and solar along CPEC special economi
  - Techno-economic green hydrogen CPEC — energy/econ; mgmt plausible
- **data science** — Integrating learning analytics and collaborative learning for improving student’s academic performan
  - Learning analytics — education fits as well as data science
- **computer vision** — A cost-effective fall-detection framework for the elderly using sensor-based technologies
  - Fall detection sensor-based; IoT/health more than CV
- **computer science** — Joint carrier frequency and phase offset estimation algorithm for CPM-DSSSbased secure point-to-poin
  - CPM-DSSS carrier/phase estimation — signal/wireless more than CS
- **education** — FROM HOME TO CAMPUS: UNPACKING THE FAMILIAL MEDIATION OF CULTURAL INFLUENCE IN HIJAB-WEARING PRACTIC
  - Hijab cultural practice students — sociology; education weak fit

## Common error types

1. **Cross-domain extension bleed** — title-evidenced area extension sometimes still leaves a scholar with a computing label that wins on a weak keyword (e.g. *robotics* on a plant-pathology title via a spurious token, or *IoT* on materials “smart cores”).
2. **Medicine vs management sciences** — clinical procedure titles mislabeled as management when both areas are on the scholar profile.
3. **Neighbouring computing areas** — IoT vs computer networks, data science vs networks, CS vs power systems / signal processing; often BORDERLINE rather than outright wrong.
4. **Computer vision vs software engineering** — SE topics (microservices, antipatterns) incorrectly taking CV when both are available.
5. **Medicine vs medical imaging** — not dominant in this sample; clinical titles usually correctly landed on medicine when present.

## Files

- `output/accuracy_spot_check.csv` — full sample with judgments
- `output/accuracy_report.md` — this summary
