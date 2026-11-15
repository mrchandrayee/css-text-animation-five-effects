# CSS Text Animation — Five Effects

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-text-animation-five-effects/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable project recreated from the supplied 21.83-second screen recording.

## Five animations shown
1. **Gradient Flow** — animated multi-colour gradient text.
2. **Rotate In** — text fades in while rotating from -20 degrees and scaling from .7 to 1.
3. **Blur Reveal** — text moves from 12px blur and 8px letter spacing to clear text and 1px spacing.
4. **Neon Flicker** — green neon text flickers with changing opacity and text-shadow.
5. **3D Flip** — text rotates on X and Y axes in a 3D transform.

## Source code transcribed from visible editor panels

### 1. Gradient Moving Text
```html
<div class="gradient-move">Gradient Flow</div>
```
```css
.gradient-move {
  background: linear-gradient(90deg, #38bdf8, #a78bfa, #f472b6, #facc15, #38bdf8);
  background-size: 300% auto;
  color: transparent;
  -webkit-background-clip: text;
  background-clip: text;
  animation: gradientMove 4s linear infinite;
}
@keyframes gradientMove {
  0% { background-position: 0% center; }
  100% { background-position: 300% center; }
}
```

### 2. Rotate In Text
```html
<div class="rotate-in">Rotate In</div>
```
```css
.rotate-in {
  animation: rotateIn 2s ease-in-out infinite alternate;
}
@keyframes rotateIn {
  0% { opacity: 0; transform: rotate(-20deg) scale(.7); }
  100% { opacity: 1; transform: rotate(0deg) scale(1); }
}
```

### 3. Blur Reveal
```html
<div class="blur-reveal">Blur Reveal</div>
```
```css
.blur-reveal {
  animation: blurReveal 2.2s ease-in-out infinite alternate;
}
@keyframes blurReveal {
  0% {
    opacity: 0;
    filter: blur(12px);
    letter-spacing: 8px;
  }
  100% {
    opacity: 1;
    filter: blur(0);
    letter-spacing: 1px;
  }
}
```

### 4. Flicker Neon Text
```html
<div class="flicker">Neon Flicker</div>
```
```css
.flicker {
  color: #4ade80;
  text-shadow: 0 0 6px #4ade80, 0 0 18px #4ade80, 0 0 30px #4ade80;
  animation: flicker 1.8s infinite;
}
@keyframes flicker {
  0%, 18%, 22%, 25%, 53%, 57%, 100% {
    opacity: 1;
    text-shadow: 0 0 6px #4ade80, 0 0 18px #4ade80, 0 0 30px #4ade80;
  }
  20%, 24%, 55% {
    opacity: .35;
    text-shadow: none;
  }
}
```

### 5. 3D Flip Text
```html
<div class="flip3d">3D Flip</div>
```
```css
.flip3d {
  display: inline-block;
  animation: flip3d 2.5s infinite ease-in-out;
  transform-style: preserve-3d;
}
@keyframes flip3d {
  0% { transform: rotateX(0deg) rotateY(0deg); }
  50% { transform: rotateX(180deg) rotateY(0deg); }
  100% { transform: rotateX(360deg) rotateY(360deg); }
}
```

## Run
Extract the ZIP and open `index.html` in Chrome, Edge, Firefox or Safari. No npm install or build process is needed.

## Files
- `index.html` — five live animation previews and CSS source panels
- `style.css` — extracted animation declarations, keyframes and page styling
- `script.js` — replay button
- `README.md` — source transcription and run instructions

## Source fidelity
The five effect names, HTML class names, gradient colors, animation durations, timing functions, keyframe values and neon flicker values were readable and have been transcribed. Supporting page layout and preview styles were recreated to make a complete standalone project. The source is a runnable recreation rather than a byte-for-byte recovery of an original repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
