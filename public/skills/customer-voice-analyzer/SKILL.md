---
name: customer-voice-analyzer
description: |
  Use when analyzing Amazon customer feedback to decide product improvements, prioritize defects and feature requests, and create evidence-backed marketing hooks. Works with mixed-quality data where rating may be missing and sentiment must be inferred from semantic content.
workflow: |
  Complete this in six steps:
    1. Decision Framing (business question, scope, hypotheses, success metrics)
    2. Signal-Aware Sampling (balanced collection by variant, recency, sentiment; rating optional)
    3. 6-D Semantic Coding (review-level and issue-level extraction; one review can emit multiple issues)
    4. Reliability Check (codebook consistency and conflict resolution)
    5. Impact-Weighted Prioritization (frequency x severity x business impact; transparent counting logic)
    6. Action Output + Validation Loop (roadmap, copy angles, KPI tracking)
enabled: true
---

# Customer Voice Analyzer

Turn raw reviews for $ARGUMENTS into decision-ready product and growth actions.

This skill answers two questions with evidence:
1. What should we fix or build next?
2. What should we say in listing copy and ads?

---

## Core Workflow

### Step 1: Decision Framing (Mandatory)

Define the decision before collecting data. If this is skipped, findings become generic and hard to act on.

**Define these inputs first:**
1. Decision type: defect reduction, feature roadmap, conversion uplift, or repositioning
2. Scope: target market, product category, parent ASIN + child ASINs
3. Time window: default last 12 months; highlight last 90-day shifts
4. Success KPI: return rate, negative sentiment share (or 1-2 star share if available), conversion rate, CTR, or CVR
5. Initial hypotheses: 3-5 assumptions to test (for example: "leakage drives returns")

---

### Step 2: Signal-Aware Sampling (Rating Optional)

Collect a balanced sample across variants, time, and semantic sentiment polarity.

**Sampling protocol:**
1. Select 1 parent ASIN and top 3-5 child variants by review count or sales proxy
2. Target 120-240 reviews total (minimum 100)
3. Use semantic sentiment quotas first:

| Semantic Polarity | Target Share |
|---|---|
| Negative | 35-45% |
| Neutral or Mixed | 25-35% |
| Positive | 20-30% |

4. Keep at least 20% of sample from recent reviews (last 90 days)
5. Record for each review: `review_id`, `asin`, `variant`, `date`, `verified`, `title`, `text`, `rating(optional)`, `sentiment_label`

**Rating handling:**
- If rating exists, keep it as auxiliary diagnostic only
- Do not use rating as the primary sentiment source
- Specifically surface contradictions, such as high-star reviews containing clear negative issues

**If a stratum is underfilled:** continue with available data and explicitly mark sample gaps in output.

---

### Step 3: 6-D Semantic Coding

Tag each review into one or more dimensions using a shared codebook.
Use two analysis units in parallel: `review` and `issue mention`.

| Dimension | Purpose | Example |
|---|---|---|
| User Persona | Who is buying and in what buyer context | "Beginner users", "Parents buying for kids" |
| Usage Scenario | Where and how product is used | "Daily commute", "Travel", "Gym" |
| Positive Highlights (Pros) | What users consistently value | "Quiet operation", "Compact size" |
| Negative Pain Points (Cons) | Product failures and quality complaints | "Leaks after 2 weeks", "Battery dies quickly" |
| Unmet Expectations | Requested improvements and missing features | "Needs larger capacity", "Needs timer" |
| Buying Motives | Triggers for add-to-cart decision | "Gift under $30", "Switching from competitor" |

**Coding rules:**
1. One review can map to multiple dimensions
2. Use concise, normalized finding labels (for example use "Leakage", not many synonyms)
3. One review can emit multiple issue mentions in the same dimension if semantically distinct
4. Keep one representative quote for each finding
5. Track severity only for `Cons` and `Unmet Expectations` on a 1-5 scale
6. Determine sentiment by semantic meaning, not by rating alone
7. Apply business-rule normalization (synonym merge + domain rule merge) before counting

**Per tagged finding, store:**
`dimension`, `finding_label`, `quote`, `severity(1-5 if needed)`, `sentiment_label`, `confidence(high/medium/low)`, `review_id`

**Counting logic (must be explicit in output):**
- `Review Coverage Count`: number of unique reviews containing the finding
- `Mention Count`: total number of valid issue mentions after semantic splitting and rule-based merging
- `Review Coverage Rate`: Review Coverage Count / Total Reviews
- `Mention Density`: Mention Count / Total Reviews

This dual counting model explains why results can differ from single-label tools that assign only one main tag per review.

---

### Step 4: Reliability Check (Quality Gate)

Do not rank findings before quality checks.

**Process:**
1. Build a mini codebook with include/exclude examples for top findings
2. Double-code 15-20% of reviews
3. Measure agreement and apply the threshold table below
4. Resolve conflicts and update label dictionary once (then lock it)

| Agreement Score | Interpretation | Action |
|---|---|---|
| `>= 0.80` | Good | Continue |
| `0.67-0.79` | Acceptable | Refine ambiguous labels |
| `< 0.67` | Weak | Recode and tighten definitions |

---

### Step 5: Impact-Weighted Prioritization

Mention frequency alone is not enough. Rank by business impact.

**Compute for each finding:**
- Review Coverage Count
- Mention Count
- Review Coverage Rate = Review Coverage Count / Total Reviews
- Mention Density = Mention Count / Total Reviews
- Variant Coverage = number of variants where this appears
- Recency Share = mentions from last 90 days / total mentions
- Representative Quote

**Priority scoring:**

For `Cons` and `Unmet Expectations`:
`Problem Priority Score (PPS) = ReviewCoverageRate(0-100) x Severity(1-5) x BusinessImpact(1-5) / 100`

For `Pros` and `Buying Motives`:
`Growth Priority Score (GPS) = ReviewCoverageRate(0-100) x ConversionPotential(1-5) x Differentiation(1-5) / 100`

**Priority bands:**
- `>= 12`: Now
- `7-11.9`: Next
- `< 7`: Later

---

### Step 6: Action Output + Validation Loop

Turn findings into an execution plan with owners and measurable outcomes.

Required outputs:
1. Six dimension tables ranked by priority score with both review-level and mention-level counts
2. Product backlog grouped by `Now / Next / Later`
3. Copy hook backlog grounded in high-confidence Pros + Motives
4. Persona-Scenario matrix (primary and secondary use cases)
5. KPI validation plan with baseline, target, owner, and check date

---

## Output Format (Use This Structure)

### Research Setup

| Item | Value |
|---|---|
| Product / ASIN Scope | [Parent + child ASINs] |
| Reviews Analyzed | [N] |
| Time Window | [Date range] |
| Sample Notes | [Biases or underfilled strata] |
| Decision Goal | [Fix defects / improve conversion / etc.] |
| Counting Logic | [Review Coverage + Mention Count, not single-label counting] |
| Sentiment Basis | [Semantic content first, rating optional] |

### Dimension Tables (x6)

| Rank | Finding | Review Coverage Count | Mention Count | Review Coverage Rate | Mention Density | Variant Coverage | Recency Share | Priority Score | Key Quote |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | [Finding] | [N] | [N] | [X%] | [X.xx] | [N variants] | [X%] | [Score] | "[Quote]" |
| 2 | [Finding] | [N] | [N] | [X%] | [X.xx] | [N variants] | [X%] | [Score] | "[Quote]" |

---

### Decision Pack

```
TOP PRODUCT ACTIONS (Now / Next / Later)
1. [Issue or request] | PPS: [X] | Why now: [reason] | Owner: [team]
2. ...

TOP COPY TEST ANGLES
1. [Claim angle] | Evidence: [Pro/Motive + rate] | Risk: [low/med/high]
2. ...

PERSONA-SCENARIO MATRIX
- Primary: [Persona] in [Scenario] -> Wants [key value], blocked by [pain]
- Secondary: [Persona] in [Scenario] -> Wants [key value], blocked by [pain]
```

### Validation Plan (Mandatory)

| Action | Metric | Baseline | Target | Check Window | Owner |
|---|---|---:|---:|---|---|
| [Fix leakage] | Return rate | [x%] | [y%] | [4-8 weeks] | [Ops/QA] |
| [New copy angle] | CVR / CTR | [x] | [y] | [2-4 weeks] | [Growth] |

---

## Guardrails

1. Do not fabricate counts, rates, or quotes
2. Separate evidence from inference; label assumptions clearly
3. Flag low-signal findings (`< 5 mentions`) as tentative
4. Keep variant-specific issues separate before aggregating
5. If data quality is weak, output "Data Gaps + Next Collection Step" instead of forced conclusions
6. Never treat star rating as ground truth sentiment
7. Always disclose whether output is review-level counts, mention-level counts, or both

---

## Common Pitfalls

| Pitfall | Fix |
|---|---|
| Jumping into analysis without a decision goal | Define one decision question and KPI before sampling |
| Forcing rating-based stratification on mixed datasets | Use sentiment-first quotas; keep rating as optional diagnostic |
| Treating all mentions equally | Use PPS/GPS scoring, not raw mention rate alone |
| Hiding counting method differences | Always report Review Coverage Count and Mention Count together |
| Inconsistent labels across coders | Run codebook calibration and lock the dictionary |
| Delivering insights without owners | Assign owner, metric, and check window for each action |

---

## Quick Reference

**Dimensions (6):** Persona, Scenario, Pros, Cons, Unmet Expectations, Buying Motives

**Sample target:** 120-240 reviews, minimum 100, balanced by semantic sentiment + variant + recency; rating optional

**Scoring formulas:**
- `PPS = ReviewCoverageRate x Severity x BusinessImpact / 100`
- `GPS = ReviewCoverageRate x ConversionPotential x Differentiation / 100`

**Priority bands:** `Now >= 12`, `Next 7-11.9`, `Later < 7`

**Mandatory deliverables:** Research setup + 6 tables (dual-counting) + action pack + KPI validation plan
