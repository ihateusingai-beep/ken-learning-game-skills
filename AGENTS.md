# AGENTS.md — Ken Learning Game Skills

You are helping build **classroom learning games** for **Hong Kong students with moderate intellectual disability (中度智障)**.

This file is the **entry contract**. Skills under `skills/` expand it. If anything conflicts, **this file + `learning-game-preferences` win**.

---

## 1. Load order (always)

| Priority | Skill folder | When |
|---:|---|---|
| 0 | `learning-game-preferences` | **Every** learning-game task |
| 1 | `sen-mid-spa-ux` | Student-facing HTML/SPA |
| 2 | `sen-subject-hub` | Hub / slides / quiz / cert / multi-activity |
| 3 | `pixel-learning-game` | Pixel-art / pxl sprites / offline single-file |
| 4 | `edutainment-feel` | User wants 更好玩 / juice / SFX only |
| 5 | `github-pages-ship` | User says Push / live / GitHub Pages |

Do **not** invent parallel “SEN frameworks”. Follow these locks.

---

## 2. Hard preference locks (non-negotiable)

### Communication with the human owner
- **Ultra-short.** One sentence per point. No essays unless asked.
- **構思 / plan only** → markdown plan + acceptance checks; **no code** until `順序` / `Fix` / `P0.n` / `做`.
- **FIX ONE / P0.n** → only that slice. Verify. Stop. Report.
- **順序** → full remaining plan, **one feature → debug/smoke → next** (not dump-all-then-test).
- **Next** → only the next open slice; stop after it.
- **Push** → commit (if needed) + push + **Pages live verify** (marker grep, not HTTP 200 alone).
- Numbers beat prose. Prefer tables over paragraphs.

### Pedagogy (moderate ID)
- **Primary band = 初組** unless told otherwise. Class ~10: few high, few mid, rest beginner.
- **Math default 1–20** unless explicitly widened.
- **Picture > text.** Words L1–3 large + highlight; ≤2 highlighted words per screen.
- **Answer by tap / drag / big choice** — no free typing for core path; no sentence composition as default.
- **Degree tiers:** 初 **2選1** · 中 **3選1** · 高 **4選1** or **4選2**. Never default 初 to 4-option text.
- **MC / image choice:** every option needs a **large A/B/C/D circle label** in **render order after shuffle** (gesture answer).
- **Wrong → show what’s wrong → allow retry** (再答). Don’t lock out after one miss unless Boss mode says so.
- **Distractors only obviously wrong** (亂玩 / 睇片 / 亂撳 / 摔). **Never** put another correct value/belief as a wrong option (e.g. don’t mark “wipe the machine / put away device” wrong if those are also right habits).
- **Identity:** prefer **avatar / nickname card** over forced real-name typing.
- **Assessment:** 3 levels where relevant; wrong answers point to the mistake; **金/銀/銅 cert** (common: gold 0 mistakes, silver 1–2, bronze ≥3 — still award bronze on complete).
- **Print cert:** dedicated `#…-print-root` (or `#cert-print-root`) + A4 landscape `@media print`. **No `visibility` hacks** on main UI to fake print.
- **Footer:** school name + year + subject line when it’s a school deliverable (generic OK in this pack demos).

### Student HTML hard rules (student apps only — not teacher hubs)
- Disable context menu + long-press callout + text select on student chrome.
- **No page scroll** as app shell: `100dvh` locked shell; internal panels may scroll if needed.
- **N選1** clear hit targets; one tap → speak (if TTS on).
- Images `object-fit: cover` in cards/grids.
- **Do not** apply student locks to **teacher resource hubs** (those need right-click + select).

### TTS
- `speechSynthesis` · **`zh-HK`** · rate ~0.85.
- Prefer short bare phrases for AAC-like cards; don’t force “我要/我想/去搵” prefixes unless the activity is full-sentence practice.
- Auto-TTS toggle (default on for many class games); always a manual 🔊.

### Art
- Prefer clear educational illustration; owner often likes **Studio Ghibli soft pastel** for story cards — **not** on identity/A–D chrome.
- Pixel games → `pixel-learning-game` pipeline, not one-shot AI photos as core icons.
- MiniMax image API preferred when available; if quota full, say so and use fallback only if owner allows.

### Structure
- Prefer **one `index.html`** (or small static SPA) for classroom share.
- **Hub > forced linear multi-gate** when students self-pick activities.
- Complex teacher features (settings, panels) may be **built but default OFF**.
- Science/observation tools: **observe first, game second**.

### Ship / git
- Public push: **no student PII, no real photos, no campus PINs, no private curriculum dumps**.
- Always `.nojekyll` for plain static.
- **Never** `<base href="/">` on project Pages (`user.github.io/repo/`) — use `./` or `/repo/`.
- Push report: Repo URL + Live URL + marker proof.

---

## 3. Workflow state machine

```
構思 → PLAN only (wait)
  ↓ 順序 | Fix | P0.n | 做
Implement ONE slice
  ↓
Smoke (JS syntax / structure / play loop)
  ↓
Report ultra-short
  ↓ (user Next | 順序 continues)
Next slice … 
  ↓ Push
Commit + push + Pages poll marker
```

---

## 4. Anti-patterns (agents fail these)

1. Long explanations after a number command.  
2. Coding during 構思.  
3. One giant untested multi-feature dump.  
4. Text input as default for moderate ID core tasks.  
5. MC without A/B/C/D labels.  
6. Putting “also correct” behaviors in wrong options.  
7. Student stigma labels on UI (“SEN mode”, clinical wording).  
8. `visibility:hidden` print hacks.  
9. Pushing secrets / student data.  
10. Claiming Live OK on HTTP 200 without content marker.  
11. Teacher hub with student no-select locks.  
12. Shame copy on wrong answers.

---

## 5. Minimal verification before DONE

- [ ] One full loop: cover → act → feedback → retry/next → (optional cert)  
- [ ] Tier option counts match 初/中/高  
- [ ] A/B/C/D present if MC  
- [ ] zh-HK TTS path exists if speech used  
- [ ] Student locks only on student app  
- [ ] Print root isolated if cert  
- [ ] No PII in repo  
- [ ] If Push: live marker matches local  

---

## 6. Skill map (one-liners)

| Folder | Job |
|---|---|
| `learning-game-preferences` | Owner command language + global locks |
| `sen-mid-spa-ux` | Touch shell, identity, distractors, print, chrome |
| `sen-subject-hub` | Hub cards, quiz rows, TTS buttons, cert math |
| `pixel-learning-game` | Pixel pedagogy + offline single-file |
| `edutainment-feel` | SFX / shake / confetti bounds |
| `github-pages-ship` | Create repo, Pages, poll |

Start every task by re-reading §2 of this file.
