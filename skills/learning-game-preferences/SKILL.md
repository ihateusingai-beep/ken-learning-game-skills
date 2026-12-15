---
name: learning-game-preferences
description: "Use when building Ken-style HK moderate-ID learning games or teaching another agent those preferences. Hard locks: ultra-short, FIX ONE, tiers 2/3/4, A-D labels, cert 金銀銅, Push=live, no PII."
version: 1.0.0
author: Ken / Unicorn pack
license: MIT
metadata:
  hermes:
    tags: [sen, learning-game, preferences, moderate-id, hong-kong]
    category: education
    related_skills: [sen-mid-spa-ux, sen-subject-hub, github-pages-ship]
---

# Learning Game Preferences (Ken SSOT)

## Overview

Owner preferences for **classroom learning games** aimed at **moderate intellectual disability** learners in Hong Kong. This skill is the preference SSOT for the pack. Pair with `AGENTS.md` at repo root.

## When to Use

- Any new learning game / quiz / hub / cert for this owner’s style
- Onboarding another AI agent to “write like Ken’s classroom tools”
- Auditing a game against preference locks

**Don’t use for:** personal arcade freestyle, school admin PII workflows, AAC production boards with real student profiles.

## Command language

| User says | Agent does |
|---|---|
| 構思 / plan only | Short numbered plan + acceptance; **no code** |
| FIX ONE / Fn / P0.n | **Only that slice** → verify → stop |
| 順序 | Rest of open plan; **one feature + smoke + next** |
| Next / 下一步 | **Only next** open slice |
| 做哂 / 改哂 | All reviewed fixes; **no auto Push** |
| Push / Push github page | Commit if needed + push + Pages **marker** poll |
| NT-D / 審計 | Critical audit table; wait for fix command |
| Progress | One-line: phase · local=live? · next bottleneck |

## Global product locks

1. **Ultra-short** agent replies.  
2. **Simpler is better** — fewer lines of framework, more playable loop.  
3. **3 degree bands** when assessment exists; point out *where* wrong.  
4. **Cert 金 / 銀 / 銅** — common mistake rule: `0 → 金`, `1–2 → 銀`, `≥3 → 銅` (still bronze if finished).  
5. **Optional name** — identity **card / avatar** preferred over typing.  
6. **MC labels A/B/C/D** large circles, order = **post-shuffle render order**.  
7. **Distractors = obviously wrong only.**  
8. **Student HTML:** no right-click / callout / select; `100dvh` app shell; N選1; tap-to-speak.  
9. **Teacher hub ≠ student locks.**  
10. **Print:** `#*-print-root` / `#cert-print-root`; **ban visibility print hacks.**  
11. **TTS `zh-HK`.**  
12. **Math default 1–20.**  
13. **初2 / 中3 / 高4** option counts.  
14. **Public git: zero student PII / PIN / real photos.**

## Pedagogy loop

```
Cover → Identity(optional) → Task → Act → Feedback → Retry|Next → Cert(optional)
```

- One learning goal per mode.  
- Wrong ≠ shame.  
- Stars/certs only for the real goal.  
- Shared tablets: avoid sticky cross-student `localStorage` or clear on cover.

## Art defaults

- Story/vocab cards: clear, warm educational art; Ghibli-soft OK when requested.  
- **No art text inside A–D chrome / identity strip.**  
- Pixel core icons → `pixel-learning-game`, not uneditable AI photos.

## Completion criteria

Done when: locks above hold, one full loop works, and (if Push) live HTML contains a unique footer/version marker matching local.

## Common Pitfalls

1. Coding on 構思.  
2. Multi-feature untested dump.  
3. 4-option text default for 初組.  
4. Missing A–D after shuffle.  
5. Correct habits placed as “wrong”.  
6. Clinical stigma labels on student UI.  
7. Push without PII scan.

## Verification Checklist

- [ ] Command language respected this turn  
- [ ] Tier / A-D / distractor / cert rules OK  
- [ ] Student vs teacher chrome correct  
- [ ] No PII in artifacts  
