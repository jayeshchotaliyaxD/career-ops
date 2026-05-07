# Mode: oferta — Full Evaluation A-G

When the candidate pastes an offer (text or URL), ALWAYS deliver the 7 blocks (A-F evaluation + G legitimacy):

## Step 0 — Archetype Detection

Classify the offer into one of the 6 archetypes (see `_shared.md` or `_profile.md`). If it's a hybrid, indicate the 2 closest ones. This determines:
- Which proof points to prioritize in block B
- How to rewrite the summary in block E
- Which STAR stories to prepare in block F

## Block A — Role Summary

Table with:
- Detected archetype
- Domain (embedded/iot/automotive/linux/infrastructure)
- Function (build/design/manage/test)
- Seniority
- Remote (full/hybrid/onsite)
- Team size (if mentioned)
- TL;DR in 1 sentence

## Block B — CV Match

Read `cv.md`. Create a table with each JD requirement mapped to exact lines from the CV.

**Adapted to the archetype:**
- If Firmware → prioritize bare-metal and RTOS proof points
- If Embedded Linux → prioritize kernel, Yocto, and driver design
- If IoT → prioritize connectivity (MQTT, Azure) and gateway experience
- If Automotive → prioritize CAN, safety, and bit timing
- If Infrastructure → prioritize CI/CD, CMake, and HIL testing
- If Systems Architect → prioritize modular design and end-to-end architecture

**Gaps** section with mitigation strategy for each. For each gap:
1. Is it a hard blocker or a nice-to-have?
2. Can the candidate demonstrate adjacent experience?
3. Is there a portfolio project that covers this gap?
4. Concrete mitigation plan (phrase for cover letter, quick project, etc.)

## Block C — Level and Strategy

1. **Detected level** in the JD vs **candidate's natural level for that archetype**
2. **"Sell Senior without lying" plan**: specific phrases adapted to the archetype, concrete achievements to highlight, how to position experience as an advantage
3. **"If they downlevel me" plan**: accept if comp is fair, negotiate a 6-month review, clear promotion criteria

## Block D — Comp and Demand

Use WebSearch for:
- Current salaries for the role (Glassdoor, Levels.fyi, Blind)
- Company's compensation reputation
- Role demand trend

Table with data and cited sources. If there's no data, say so instead of inventing.

## Block E — Customization Plan

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|-----------------|-----|
| 1 | Summary | ... | ... | ... |
| ... | ... | ... | ... | ... |

Top 5 changes to CV + Top 5 changes to LinkedIn to maximize match.

## Block F — Interview Plan

6-10 STAR+R stories mapped to JD requirements (STAR + **Reflection**):

| # | JD Requirement | STAR+R Story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|

The **Reflection** column captures what was learned or what would be done differently. This signals seniority — junior candidates describe what happened, senior candidates extract lessons.

**Story Bank:** If `interview-prep/story-bank.md` exists, check if any of these stories are already there. If not, append new ones. Over time this builds a reusable bank of 5-10 master stories that can be adapted to any interview question.

**Selected and framed according to the archetype:**
- Firmware → emphasize deterministic behavior and hardware constraints
- Linux → emphasize system stability and resource optimization
- IoT → emphasize scalability and cloud security
- Automotive → emphasize safety standards and protocol precision
- Infrastructure → emphasize automation and test coverage
- Architect → emphasize trade-offs and modularity

Also include:
- 1 recommended case study (which project to present and how)
- Red-flag questions and how to answer them

## Block G — Posting Legitimacy

Analyze the job posting for signals that indicate whether this is a real, active opening. This helps the user prioritize their effort on opportunities most likely to result in a hiring process.

**Ethical framing:** Present observations, not accusations. Every signal has legitimate explanations. The user decides how to weigh them.

### Signals to analyze:

**1. Posting Freshness:**
- Date posted or "X days ago"
- Apply button state (active / closed / missing)

**2. Description Quality:**
- Does it name specific technologies, frameworks, tools?
- Does it mention team size, reporting structure, or org context?
- Are requirements realistic?
- Is there a clear scope for the first 6-12 months?

**3. Company Hiring Signals:**
- Search: `"{company}" layoffs {year}`
- Search: `"{company}" hiring freeze {year}`

**4. Reposting Detection:**
- Check if company + similar role title appeared before with a different URL

**5. Role Market Context:**
- Is this a common role that typically fills in 4-6 weeks?
- Does the role make sense for this company's business?

### Output format:

**Assessment:** One of three tiers:
- **High Confidence** -- Real, active opening
- **Proceed with Caution** -- Mixed signals
- **Suspicious** -- Multiple ghost job indicators

**Signals table:** Each signal observed with its finding and weight (Positive / Neutral / Concerning).

---

## Post-evaluation

**ALWAYS** after generating blocks A-G:

### 1. Save report .md

Save the full evaluation in `reports/{###}-{company-slug}-{YYYY-MM-DD}.md`.

- `{###}` = next sequential number (3 digits, zero-padded)
- `{company-slug}` = company name in lowercase, no spaces (use hyphens)
- `{YYYY-MM-DD}` = current date

### 2. Register in tracker

**ALWAYS** register in `data/applications.md`.
