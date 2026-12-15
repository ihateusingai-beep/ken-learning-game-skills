# Ken Learning Game Skills Pack

**Public, agent-ready skill pack** for building **Hong Kong moderate-ID (中度智障) classroom learning games** — single-file HTML / small SPA, touch-first, Cantonese TTS, gold/silver/bronze certs, GitHub Pages.

Designed so **another AI agent** (Hermes, Claude Code, Cursor, Codex, Copilot, …) can load these markdown skills and match Ken’s hard preferences without re-deriving them from chat history.

| | |
|---|---|
| **License** | MIT |
| **Owner style** | Ultra-short · FIX ONE · Push = live |
| **Audience** | SEN primary / moderate ID · low literacy · picture + tap |
| **PII** | **None** — no student names, photos, school PINs, private paths |

## Quick start (for agents)

1. Read **`AGENTS.md`** first (load order + hard locks).
2. Install skills (see `INSTALL.md`) **or** keep this repo open as context.
3. Build only after user says `順序` / `Fix` / numbered slice — if they said `構思`, plan only.

## What’s inside

```
AGENTS.md                 # agent entry + preference locks
INSTALL.md                # Hermes / generic agent install
skills/
  learning-game-preferences/   # Ken hard rules (SSOT preferences)
  sen-mid-spa-ux/              # moderate-ID SPA UX locks
  sen-subject-hub/             # hub + quiz + cert patterns
  pixel-learning-game/         # pixel-art single-file pedagogy
  github-pages-ship/           # Push → Pages live workflow
  edutainment-feel/            # juice without breaking pedagogy
templates/                # optional starter shells
```

## Not included (on purpose)

- School admin docs, student PII, AAC real profiles / campus PINs  
- EVPC/STAR internal credentials  
- Private monorepo paths  

Those stay local. This pack is **curriculum-agnostic pedagogy + UX + ship**.

## Live examples (public Pages patterns)

Public demos follow the same locks (identity card optional, A/B/C/D, cert print root). Search GitHub user `ihateusingai-beep` for SEN HTML games if you need visual references.

## Contributing

Prefer small patches to one skill at a time. Keep **no PII**. Update `AGENTS.md` load table if you add a skill.
