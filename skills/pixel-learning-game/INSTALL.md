# Install · pixel-learning-game

## Hermes

```sh
# from the shared pack root (after clone or unzip)
mkdir -p ~/.hermes/skills/creative
cp -R pixel-learning-game ~/.hermes/skills/creative/
cp -R pxl-pixel-art ~/.hermes/skills/creative/   # required pair
```

Start a **new** agent session, then:

```
skill_view name=pixel-learning-game
skill_view name=pxl-pixel-art
```

## Without Hermes

1. Read `SKILL.md`
2. Copy `templates/` into a new folder
3. Install Node ≥ 22.18
4. Use `pxl-pixel-art/bin/pxl.js` to build `art.px.js`

## Smoke test

```sh
PXL="$HOME/.hermes/skills/creative/pxl-pixel-art/bin/pxl.js"
cp -R "skills/pixel-learning-game/templates" /tmp/plg-demo
cd /tmp/plg-demo
node "$PXL" build art.px.js --out ./out
open index.html   # or xdg-open / start
```
