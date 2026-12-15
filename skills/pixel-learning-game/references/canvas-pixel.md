# Canvas / DOM pixel tips

## CSS upscale

```css
.px, canvas.game {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
```

Keep source sprites small (8–32px). Scale with CSS or `drawImage` with `imageSmoothingEnabled = false`.

## Canvas

```js
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
ctx.drawImage(img, x, y, w, h);
```

## Tile maps

- Integer tile size (16 common)
- Camera scroll in whole pixels when possible
- Hotspot “!” near interactables for low-literacy players

## DOM vs Canvas

| DOM | Canvas |
|-----|--------|
| Quizzes, cards, big buttons | Map walk, bullets, particles |
| Easier a11y / TTS hooks | Need your own hit-test |

Many learning games mix: **Canvas map + DOM HUD/modals**.
