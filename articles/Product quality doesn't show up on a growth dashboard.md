---
title: Product quality doesn't show up on a growth dashboard
date: 2026-12-06
slug: /product-quality-doesnt-show-up-on-a-growth-dashboard
---
I've built inside early-stage startups where nothing mattered except getting a demo live before the money ran out, and I've led platform work on bigger teams where every sprint was tied to a commercial metric. Some visible to engineering, others decided three layers out of sight.

In both environments, the business sets the target, not engineering. No real-world build happens in a vacuum after all. At a startup, spending three extra days smoothing out edge cases can mean missing the runway. At an enterprise scale, rough workflows rarely get roadmap space until customer friction starts showing up in churn. Exaggerated anecdotes but you get the point. 

<!-- truncate -->

Early on, when I owned the backend and platform build for an early product, I didn't fight that—I leaned into it. We needed a data ingestion pipeline live fast, so I intentionally cut corners on the data model, pulled everything in raw, and pushed duplicate cleanup down the road, knowing full well the cracks would eventually reach the user.

You don't get to vote on what the company grades itself on, even when you're leading the build. My job isn't to block the deadline or pretend the shortcuts aren't there. It's to lay out the trade-offs clearly, keep the mess contained, and leave a paper trail so when cracks reach the user, nobody guesses why.