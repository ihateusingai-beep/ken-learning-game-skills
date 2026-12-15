# Install — Ken Learning Game Skills

## A) Hermes Agent

```sh
PACK=~/works/ken-learning-game-skills   # or clone path
DEST=~/.hermes/skills/education
mkdir -p "$DEST"
for s in learning-game-preferences sen-mid-spa-ux sen-subject-hub pixel-learning-game edutainment-feel github-pages-ship; do
  rm -rf "$DEST/$s"
  cp -R "$PACK/skills/$s" "$DEST/$s"
done
```

New chat session (skill loader caches at start). Then:

```
skill_view(name='learning-game-preferences')
```

Or keep the clone path in context and tell the agent: **read AGENTS.md first**.

## B) Claude Code / Codex / Cursor / any agent

1. Clone this repo into the workspace **or** `@`-mention `AGENTS.md`.
2. Instruction to the agent:

> Read `AGENTS.md`, then the skill folders under `skills/` as needed. Follow hard locks. Ultra-short replies. 構思 = plan only.

3. Optional: copy `skills/*` into the tool’s skills directory if it supports SKILL.md packs.

## C) Git clone

```sh
git clone https://github.com/ihateusingai-beep/ken-learning-game-skills.git
cd ken-learning-game-skills
```

## Verify

- [ ] `AGENTS.md` present  
- [ ] Six skill folders each have `SKILL.md`  
- [ ] No files under `學生` / `profiles` / PIN docs (pack must stay clean)  
