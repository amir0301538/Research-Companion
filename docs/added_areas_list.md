# Added Research Areas (pending team lead confirmation before DB insert)

| Proposed ID | Name              | Notes                                      | Publications classified (from prior run) |
|-------------|-------------------|--------------------------------------------|------------------------------------------|
| 5000001    | Medicine          | Strong keyword coverage                    | 663                                     |
| 5000002    | Agriculture       | Strong                                     | 278                                     |
| 5000003    | Biology           | Strong                                     | 126                                     |
| 5000004    | Chemistry         | Strong                                     | 159                                     |
| 5000005    | Materials Science | Low scholar count (1) but has publications | 12                                      |
| 5000006    | Power Systems     | Low scholar count (1) but has publications | 16                                      |

**Action:** 5 previously added areas with 0 publications should be removed and the classification re-run if needed. Confirm these 6 with team lead before inserting into `research_areas` table.

Non-computing papers are handled by the same bag-of-words matching. If no keyword match or bad title → Unclassified (no forced assignment).