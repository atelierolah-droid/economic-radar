# Stress V2 retrospective evaluation
Data: onrc_monthly_v90.json, 62 intervals ending 2026-11-04. Algorithm: legalStress in app.js, blob 335bd0436d1c59d5fba4a8431f1b3f234aeb24ae.
At each edition evaluate only the prefix ending at that edition. Future outcome: relative change in estimated trailing 90-day rate at first subsequent edition at least 90 days later. This is a descriptive internal evaluation, not independent validation.
| Series | Valid | First | Score >=60 | Zero | Declining but positive | Future pairs | High pairs | Mean future change high | Mean future change low |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|
| All insolvency |58|2015-01-31|11|6|23|55|11|-14.4008%|4.3514%|
| All bankruptcy |58|2015-01-31|8|5|26|55|8|-15.1438%|3.7734%|
| Developer insolvency |4|2026-07-08|0|0|3|1|0|NA|-40.8336%|
| Developer bankruptcy |4|2026-07-08|1|0|3|1|1|-36.6208%|NA|
Annual unweighted edition means, all firms (insolvency, bankruptcy):
2015 11.9537 7.8375
2016 6.4124 11.3886
2017 18.3352 15.7061
2018 33.5147 26.3416
2019 14.5631 8.5183
2020 13.7322 22.3859
2021 26.4358 26.1047
2022 24.1991 12.9064
2023 32.7795 18.8166
2024 37.5988 22.6385
2025 42.0245 42.0772
2026 63.5667 59.1136
Conclusion: descriptive accumulated stress, no demonstrated forward predictive skill. Irregular editions, overlapping evaluation windows, proportional allocation of observed transitions, changing firm population, historical coverage and reporting delays limit inference. No real-time vintage audit or external outcome validation performed. Developer sample inadequate. No production merge recommended before browser verification and clear descriptive labeling. Future work: separate leading indicator, external targets, fixed nonoverlapping horizons, baseline comparison and held-out evaluation.