---
name: sen-subject-hub
description: "Use when building SEN subject learning hubs: home identity, hub cards, slides, vocab, sentence, quiz with A-D+TTS, celebration, gold/silver/bronze cert, single index.html."
version: 1.0.0
author: Ken / Unicorn pack
license: MIT
metadata:
  hermes:
    tags: [sen, hub, quiz, cert, tts, single-file]
    category: education
    related_skills: [learning-game-preferences, sen-mid-spa-ux]
---

# SEN Subject Hub Template

## Overview

Reusable **hub navigation** pattern for subject learning games in **one `index.html`**.

## When to Use

- New subject pack (idiom, science parts, moral story, shopping phrases…)  
- Splitting linear levels into **independent hub activities**  

## IA

```
Home (identity optional)
  → Hub (free pick)
       → Slides / Story
       → Explain card
       → Word / picture learn
       → Sentence / drag (optional, higher band)
       → Quiz
       → Dashboard + Cert print
```

Every activity page: **返回中心**.

## State skeleton

```js
const state = {
  name: '',
  avatar: '🧒',
  score: 0,
  mistakes: 0,
  quizIndex: 0,
  quiz: [],
  quizAnswered: false,
  autoTTS: true,
  completed: { slides: false, explain: false, words: false, quiz: false },
};
```

Persist lightly; on shared devices clear or namespace keys per session.

## TTS (required pattern)

```js
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-HK';
  u.rate = 0.85;
  const voices = speechSynthesis.getVoices();
  const v = voices.find(x => /hk|yue|cantonese/i.test(x.lang + x.name));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
```

## Quiz answer flow

```js
function answerQuiz(idx) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;
  const q = state.quiz[state.quizIndex];
  if (idx === q.ans) {
    state.score++;
    playFeel('correct'); // optional
    speak('做得好');
    setTimeout(nextQuiz, 1200);
  } else {
    state.mistakes++;
    playFeel('wrong');
    speak('再試一次');
    // mark wrong UI, then:
    setTimeout(() => { state.quizAnswered = false; }, 800);
  }
}
```

Render options with **A/B/C/D** from shuffled list; store `ans` as index in **that** shuffled array.

## Hub card onclick

Always init on enter:

```html
onclick="go('words'); initWords();"
```

Missing `init*` → blank page (classic bug).

## Cert

- Button on dashboard: 打印證書  
- Fill `#cert-print-root` with name, date, tier, school line  
- `window.print()`  
- Tier from mistakes or percent — document which rule in README  

## Single-file structure hygiene

Exactly one of: `<style>`, `</style>`, `</head>`, `<body`, `</body>`, `</html>`.  
After every patch, count them. CSS must not leak into body text.

```bash
python3 - <<'PY'
from pathlib import Path
c = Path('index.html').read_text(encoding='utf-8')
for t in ['<style>','</style>','</head>','<body','</body>','</html>']:
    print(t, c.count(t))
PY
```

## Deploy shape

```
index.html
assets/          # optional images/logo
.nojekyll
README.md
```

See `github-pages-ship`.

## Common Pitfalls

1. Duplicate `</head><body>` after patches → page shows CSS source.  
2. Quiz TTS bubbles click to answer.  
3. `state.completed` read before init.  
4. Linear forced gates when hub free-pick was requested.  
5. Multiple competing CSS blocks.

## Verification Checklist

- [ ] Hub enters each activity with init  
- [ ] Quiz retry works; A–D labels OK  
- [ ] HTML structure counts = 1  
- [ ] Cert print root works  
- [ ] zh-HK speak path OK  
