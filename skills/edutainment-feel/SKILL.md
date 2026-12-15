---
name: edutainment-feel
description: "Use when adding juice/SFX/shake/confetti to learning games without breaking SEN pedagogy, A-D clarity, or print roots."
version: 1.0.0
author: Ken / Unicorn pack
license: MIT
metadata:
  hermes:
    tags: [game-feel, sfx, confetti, sen-safe]
    category: creative
    related_skills: [learning-game-preferences, sen-mid-spa-ux]
---

# Edutainment Feel (SEN-safe)

## Overview

Amplify **correct/wrong clarity** and fun. Never change pedagogy, hide answers, or break accessibility.

## When to Use

- Owner asks 更好玩 / 手感 / SFX / confetti  
- Polish after loop works  

**Don’t use for:** redesigning question types, seizure-risk strobe, juice on print roots.

## Allowed

| Effect | Bound |
|---|---|
| Soft screen shake | ≤4–8px, short |
| Hit-stop | ~40–80ms on correct |
| Confetti | outside answer letter badges |
| WebAudio beeps | correct arpeggio / wrong low tone |
| Scale pop on cards | brief |

## Forbidden

- New learning rules smuggled in as VFX  
- Covering A/B/C/D  
- Blocking 再答 / 下一題  
- Flashing seizure patterns  
- Animating `#cert-print-root` / print layer  
- Shame particles on wrong  

## Minimal SFX

```js
function beep(kind) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.connect(g); g.connect(ctx.destination);
  if (kind === 'ok') {
    [523, 659, 784].forEach((f, i) => {
      o.frequency.setValueAtTime(f, ctx.currentTime + i * 0.08);
    });
  } else {
    o.frequency.setValueAtTime(180, ctx.currentTime);
  }
  g.gain.setValueAtTime(0.2, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
  o.start(); o.stop(ctx.currentTime + 0.4);
}
```

Respect `prefers-reduced-motion: reduce` — disable shake/confetti.

## Completion criteria

Feel ships only after core loop smoke passes; motion has reduced-motion fallback.

## Common Pitfalls

1. Juice before playable loop.  
2. Confetti drawn under opaque full-screen blocker forever.  
3. AudioContext without user gesture resume.

## Verification Checklist

- [ ] A–D still readable mid-animation  
- [ ] Reduced motion OK  
- [ ] Print root untouched  
