| Level | Intent |
| --- | --- |
| SPICY | Senior altitude — read it as "what to notice," not "what to ask." Not just bus factor: whether the org has a risk register, continuity ownership, and whether "best engineer" means a heroic single point of failure the next senior hire is expected to absorb. |

### The Question

> "If your best engineer got hit by a bus tomorrow — and I'm not saying you should push them — what's the first thing that would actually break?"

### The Follow-Up

> "Who owns the fix, and what would actually break first?"

### Reading the Answer

**Green flags**
- _"Sarah's the only one who understands billing. We've talked about it. It's a problem."_ — honest systemic risk. **Green only if there's a named owner, a mitigation and a timeline.** "Known and discussed" isn't enough on its own.

**Yellow flags**
- _"Probably the deploy pipeline. But we'd figure it out."_ — "We'd figure it out" usually means there is no continuity plan, and the next senior hire becomes the plan. Yellow in a small org; red if it's a critical system with no owner.
- The risk is known but nobody owns it.

**Red flags**
- _"Nothing. We're well-documented."_ — every system has a bus factor. Either no risk register, no trust, or no system-level visibility. You'll find out in month two.
- Can't name the best engineer without naming a single point of failure as the answer.
