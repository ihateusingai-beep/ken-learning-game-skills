---
name: sen-mid-spa-ux
description: "Use when building moderate-ID student SPA/HTML UX: 100dvh shell, big targets, identity cards, A-D MC, distractor policy, cert print root, student vs teacher chrome."
version: 1.0.0
author: Ken / Unicorn pack
license: MIT
metadata:
  hermes:
    tags: [sen, ux, spa, moderate-id, touch, cert]
    category: education
    related_skills: [learning-game-preferences, sen-subject-hub]
---

# SEN Mid SPA UX

## Overview

Touch-first UX locks for **moderate-ID** student web games (iPad / smart board / Chromebook).

## When to Use

- New student-facing learning HTML/SPA  
- Auditing hit targets, scroll, print, identity  

**Don’t use for:** teacher resource catalogs (keep select + context menu).

## Shell

```css
html, body {
  height: 100%;
  margin: 0;
  overflow: hidden; /* app shell — no page scroll */
}
#app {
  height: 100dvh;
  display: flex;
  flex-direction: column;
  touch-action: manipulation;
}
/* internal scroller only if a panel needs it */
.panel-scroll { overflow: auto; -webkit-overflow-scrolling: touch; }
```

Student guards:

```css
body.student-app {
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
```

```js
document.addEventListener('contextmenu', e => e.preventDefault());
```

## Hit targets

| Control | Min |
|---|---|
| Primary button | ≥70px height (board), ≥48px phone |
| Quiz option row | full width, ≥75–90px |
| A/B/C/D badge | large circle, high contrast |

## Identity

- Prefer **image identity card / nickname** grid.  
- Name field optional; default display name `同學`.  
- Never require real legal name for play.

## MC / 選圖

```html
<div class="quiz-opt-row">
  <div class="quiz-opt-label" aria-hidden="true">A</div>
  <button type="button" class="quiz-opt">…</button>
  <button type="button" class="quiz-tts" onclick="speak('…'); event.stopPropagation();">🔊</button>
</div>
```

- Labels **A/B/C/D** follow **array index after shuffle**.  
- TTS control is **sibling**, not nested inside answer button (avoids accidental answer).

## Distractors

Only **obviously wrong** classroom behaviors for value/IT safety items, e.g. mash randomly / watch video / slam device.  
**Forbidden:** marking another correct procedure as the “wrong” foil.

## Degrees

| Band | Options |
|---|---|
| 初 | 2 choose 1 |
| 中 | 3 choose 1 |
| 高 | 4 choose 1 (or 4 choose 2 advanced) |

## Feedback

- Correct: short praise + optional confetti/SFX (see `edutainment-feel`).  
- Wrong: mark wrong choice, **teach**, allow **再答**; don’t advance until policy says so.  
- Point to the mistake locus when multi-part.

## Certificate + print

```html
<div id="cert-print-root" hidden>…cert DOM…</div>
```

```css
@media print {
  body * { visibility: hidden; } /* ❌ banned pattern */
}
/* ✅ show only print root via dedicated print stylesheet:
   hide app chrome, display #cert-print-root as A4 landscape block */
@page { size: A4 landscape; margin: 12mm; }
```

Preferred approach: toggle a `printing` class on `body` that hides `#app` and shows `#cert-print-root` without the classic visibility-hack footguns on interactive controls. Keep print DOM **out of** animated game layer.

Badge tiers (default):

```js
function tier(mistakes) {
  if (mistakes <= 0) return 'gold';
  if (mistakes <= 2) return 'silver';
  return 'bronze';
}
```

## Images

Card/grid images: `object-fit: cover`; alt text short Chinese.

## Smart board class

- Copy uses **點 / Touch**, not 踩.  
- Prefer hub free-pick over forced multi-gate marathon.  
- Whole-class: take turns; single-point board assumption.

## Common Pitfalls

1. Applying student no-select to teacher hubs.  
2. Page scroll fighting fixed footers.  
3. TTS nested in answer button.  
4. Visibility print hacks breaking live UI.  
5. Tiny drag-only targets without tap alternative.

## Verification Checklist

- [ ] 100dvh shell; no accidental document scroll  
- [ ] Context menu blocked on student app only  
- [ ] A–D + stopPropagation on TTS  
- [ ] Print root isolated; A4 landscape  
- [ ] Degree option counts correct  
