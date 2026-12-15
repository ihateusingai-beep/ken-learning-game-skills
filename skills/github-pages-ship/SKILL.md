---
name: github-pages-ship
description: "Use when shipping a static learning game to GitHub Pages: nested git init, .nojekyll, base href trap, marker poll, no PII."
version: 1.0.0
author: Ken / Unicorn pack
license: MIT
metadata:
  hermes:
    tags: [github-pages, deploy, static, learning-game]
    category: devops
    related_skills: [learning-game-preferences]
---

# GitHub Pages Ship

## Overview

Fast path from playable static game → **public Pages**. Owner command **Push** means do this end-to-end.

## When to Use

- User says Push / live / GitHub page  
- First publish of a single-file or small static SPA  

## Sequence

1. Work **inside project folder**. If under a parent monorepo, `git init -b main` **nested** here.  
2. Ship set:
   - Root `index.html` (classroom entry must be `/`)
   - `.nojekyll`
   - short `README.md`
   - local `assets/` if referenced relatively  
3. **PII scan** before add: no student names/photos, PIN, private docs.  
4. Commit.  
5. `gh repo create <kebab> --public --source=. --remote=origin --push`  
6. Enable Pages on `main` `/`.  
7. Set homepage URL.  
8. **Poll until marker** in live HTML matches (title/version/footer string). HTTP 200 alone ≠ done.

## Base href trap (fatal on project Pages)

```html
<!-- BAD on https://user.github.io/repo/ -->
<base href="/">
<!-- GOOD -->
<base href="./">
```

Otherwise CSS/JS 404 → white page.

## Multi-file SPA extras

Poll also: `src/main.mjs`, CSS, `game-data/*`.  
Cache bust: bump `?v=` on entry script **and** bare sibling imports if modules cache stale.

## Prototype trap

If source lives in `prototype/index.html`, **copy to root** before every Push.

## Ultra-short report

`Repo: … | Live: … | marker OK`

## Common Pitfalls

1. Committing from parent monorepo.  
2. `<base href="/">`.  
3. Missing `.nojekyll`.  
4. HTML 200 but asset 404.  
5. Pushing PII.  
6. Claiming done without marker grep.

## Verification Checklist

- [ ] PII scan clean  
- [ ] Live root returns new marker  
- [ ] CSS/JS or key assets 200  
- [ ] Report has Repo + Live  
