# Pixel Match (template)

Starter **pixel learning game** from skill `pixel-learning-game`.

## Run

1. Install / copy **`pxl-pixel-art`** skill (see pack `INSTALL.md`).
2. Build sprites:

```sh
PXL="$HOME/.hermes/skills/creative/pxl-pixel-art/bin/pxl.js"
node "$PXL" build art.px.js --out ./out
```

3. Open `index.html` in a browser (same folder so `out/sprites/*.png` resolve).

Optional: embed base64 into `SPR` in `index.html` for a true single-file share.

## Edit

| Want | Edit |
|------|------|
| New look | `art.px.js` → rebuild |
| New questions | `BANK` array in `index.html` |
| Copy / language | visible strings in HTML |

## Rules of the template

- Big tap targets
- Wrong answer = short teach line (no shame)
- Stars = number of correct matches
- Offline-friendly
