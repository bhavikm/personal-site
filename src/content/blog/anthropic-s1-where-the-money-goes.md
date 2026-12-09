---
title: "Two key insights on the cost of frontier intelligence"
description: "Two takeaways from Anthropic's S-1 on model-building costs and gross margin."
pubDate: 2026-12-09
draft: false
---

Anthropic has gone public, but I keep coming back to two key insights from its S-1 that should completely change some commonly held misconceptions about the economics of frontier intelligence.

**First is that it took only ~US$16B in cumulative compute spend to train all models upto the current frontier!** That covers every training run, research experiment, evaluation and internal use of Claude since 2023. The S-1 doesn't break out training spend, but you can back into it. Anthropic reported US$19.2B of compute and infrastructure costs from 2023 through June 2026. Subtract cost of revenue from the S-1's functional-expense footnote, about US$5.9B, as a proxy for serving paying customers. Then subtract about US$1.2B for free-tier usage, which sits outside cost of revenue; that figure extends [Tom’s Hardware’s analysis](https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropics-ipo-filing-shows-most-of-its-compute-goes-to-r-and-d-not-serving-customers-company-details-massive-usd800-billion-in-tpu-and-gpu-contracts) of the S-1, which put customer-serving at about 27% of H1 2026 compute, back to earlier years.

Add R&D staff costs (S-1 R&D minus its compute, roughly US$3.5–4B and mostly stock compensation) and the all-in cost comes to about US$15–16B. That's a fraction of the compute commitments being discussed, for a model line-up earning at a roughly US$65B annualised rate by Q3. Maybe some of these calculations are quite rough, but the magnitude of this spend is an order of magnitude lower than what some people believe.

![Stacked bar for 2023 through June 2026. Of US$19.2 billion in reported compute and infrastructure costs, US$5.9 billion is the proxy for paid serving, US$1.2 billion is estimated for free-tier serving, and US$12.1 billion is the estimated remainder for model building, research, evaluations and internal use.](../../assets/blog/anthropic-s1/anthropic-model-building-compute.png)

**Second, the latest frontier suite of models is running at over 80% gross margins!** The S1 gives us an implied gross margin of about 40% in 2025 using the cost-of-revenue footnote. The same calculation comes out to about 85% for the first nine months of 2026. Inference is getting cheaper across the whole frontier, and these numbers back up the trend for real frontier models. Theres a number of reasons to believe that real inference cost compression hasn't even really started in earnest, so I expect this to drive down even further over time.

![Anthropic’s implied gross margin rose from −94.8% in 2024 to 39.5% in 2025 and 85.5% for January through September 2026. The calculation uses reported revenue and cost of revenue. R&D is accounted for separately.](../../assets/blog/anthropic-s1/anthropic-implied-gross-margin.png)

Both of these insights show is that it didn’t take a whole lot of capital (relatively speaking) to produce and serve frontier level intelligence that is super-human in a number of capabilities and there is significant room for inference costs falling as high margins are competed away. This doesn’t include other improvements to training and inference optimisation which I would expect are further accelerated by recursive self-improvement (RSI) effects. The future is abundant and cheap intelligence.

For some good write-ups on the S1, Jamin Ball breaks down other common misconceptions in the financials in his [Clouded Judgement’s breakdown](https://cloudedjudgement.substack.com/p/clouded-judgement-103026-dispelling), including why most of the US$81B first-half net loss came from non-cash revaluations. [Tomasz Tunguz’s S-1 analysis](https://tomtunguz.com/anthropics-s1-grew-eleven-fold/) walks through the key metrics, including how he derived gross margin from the filing.

For more posts, follow me on [Embedding AI on Substack](https://embeddingai.substack.com/) and [LinkedIn](https://www.linkedin.com/in/bhavik-maneck/).
