// Starter pack for pixel-learning-game
// Build: node $HOME/.hermes/skills/creative/pxl-pixel-art/bin/pxl.js build art.px.js --out ./out
use("sweetie16")
pal({ k: 0, p: 1, r: 2, o: 3, y: 4, G: 5, g: 6, t: 7, n: 8, b: 9, B: 10, c: 11, w: 12, l: 13, s: 14, d: 15 })
ramps("ktgG", "kproy", "knbBc", "kdslw")

// Silhouette first: left half + mx + outline
sprite("slime", { mx: true, outline: "k" }, `
  ....ggg
  ..ggGGg
  .ggGwGg
  .gggggg
  gggkwgg
  gggkkgg
  tgggggg
  .tttttt`)

sprite("slime_red", { base: "slime", swap: { g: "r", G: "o", t: "p" } })
sprite("slime_blue", { base: "slime", swap: { g: "b", G: "B", t: "n" } })

sprite("heart", { mx: "c", outline: "k" }, `
  .rr.
  rwrr
  rrrr
  rrrr
  .rrr
  ..rr
  ...r`)

sprite("coin", { w: 10, h: 10 },
  circ(4, 4, 4, "o"), circ(4, 4, 3, "y"), vline(4, 2, 5, "o"), px(3, 2, "w"))

sprite("star", { w: 11, h: 11, outline: "k" },
  poly([5, 0, 6, 4, 10, 4, 7, 6, 8, 10, 5, 8, 2, 10, 3, 6, 0, 4, 4, 4], "y"),
  px(5, 4, "w"))

sheet("learn", ["slime*", "heart", "coin", "star"], { cols: 4, pad: 1 })
