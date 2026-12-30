| Level | Intent |
| --- | --- |
| MILD | Make them name a decision they got wrong and show you the bill. The admission is not the interesting part — the cost and the scar are. |

### Question (Ask Both in the Room)

> "Has there ever been a moment here — technically or process-wise — where you realized you made the wrong call and had to steer the opposite way?"

### Unstacking the Trenchcoats (Follow-Ups)

Don't drop all three parts at once — let them answer the pivot first, _then_ peel the next two layers so they can't pick the easiest one and ignore the rest:

1. **The Cost:** _"How costly did that actually end up being?"_ (Listen for concrete time/pager/migration pain vs. vague hand-waving.)
2. **The Scar:** _"What did you take from that that you've carried implicitly into how you build today?"_ (Listen for changed defaults, not post-mortem slogans.)

### Room Dynamics to Watch

- **Who answers first** (and whether the other person nods, adds real detail, or looks surprised).
- **Manager vs. IC gap:** If one describes a clean pivot and the other hints they're still paying interest on it, that's your real answer.
- **No scars = red flag:** Either too new to have real production pain, or too defensive to admit a bad bet.

### Reading the Answer

**Green flags**
- Names the decision without hedging, and without blaming someone who's already left.
- Gives a **concrete cost** — a sprint of cleanup, a quarter of friction, something still sitting in the codebase.
- Names a **changed default**, not a slogan (_"we don't ship migrations on Fridays any more"_).
- Both people in the room tell the same story, even if the details differ.

**Yellow flags**
- "It was a good learning experience" — adjectives instead of a scale.
- "We evolved with the business" — sanitized into no mistake at all.
- The manager has a clean narrative and the IC goes quiet.

**Red flags**
- **No scars at all** — either too new to have real production pain, or too defensive to admit a bad bet.
- The IC's version contradicts the manager's in a way nobody acknowledges.
- Cost is described only in adjectives, twice, after being asked for a scale.

### Ramps

- **If they dodge the cost with a vague summary ("it was a good learning experience"):**
  > "In rough terms, are we talking a sprint of cleanup, a quarter of friction, or are parts of that still sitting in the codebase today?"
  _(Gives them a concrete scale so they can't hide behind adjectives.)_

- **If they sanitize it into "we evolved with the business" (no mistake admitted):**
  > "Totally fair — though if you had a redo button for the exact same requirements back then, what's the one thing you'd kill on day one?"
  _(Removes the shame of admitting failure and forces a pragmatic opinion.)_

- **If only the manager answers with the clean narrative:**
  > "Curious from the technical side — when that pivot actually happened, what did the migration or day-to-day cleanup look like on the ground?"
  _(Politely hands the mic to the IC without looking like you're trying to catch the manager lying.)_

