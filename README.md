<!-- Thompson Axiomata LLC — Brent Alexander Thompson -->
<p align="center"><img src=".github/brand-mark.svg" width="72" alt="Thompson Axiomata"></p>

# Branching 3D Starter

<p align="center"><b>by <a href="https://thompsonaxiomata.com/about?utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter">Brent Alexander Thompson</a> · <a href="https://thompsonaxiomata.com/?utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter">Thompson Axiomata LLC</a></b><br><a href="https://thompsonaxiomata.com/services/graph-visualization-consulting?utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter">Graph visualization</a> · <a href="https://learn.thompsonaxiomata.com/?utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter">Learn</a> · <a href="https://demo.thompsonaxiomata.com/?utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter">Demos</a> · <a href="https://thompsonaxiomata.com/contact?service=Knowledge+Graph+Consulting&utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter">Book a call</a></p>

**Generate a branching shape and step through its generations in Three.js.**

<p align="center"><img src="docs/demo-output.png" width="860" alt="A branching shape above and below a ground disc"></p>

Trees, roots, rivers and org charts all split again and again. This starter keeps the splitting apart from the drawing, so you can replace either one.

## Quickstart

Needs Node.js 22 or newer.

```bash
npm install
npm start
```

## How it works

- `src/branch.js` splits a line recursively and returns plain segments, each with its generation number.
- `src/view.js` draws the segments as instanced cylinders, one mesh per system.
- `src/main.js` connects the slider, which hides the later generations.

## Use it in your page

```js
import { branch } from "./src/branch.js";
import { createView } from "./src/view.js";

const draw = createView(document.querySelector("canvas"));
draw([{ color: "#54d1c9", segments: branch({ generations: 6, spread: 0.5 }) }], 6);
```

## Ideas to try

- Pass a seeded `random` to get the same shape every time.
- Replace `branch()` with segments from your own data.
- Map width or color to a value on each segment.

The shapes are random. They are not a model of plant growth.

## Work with Thompson Axiomata

This is a small teaching example. For a graph view built around your own data:

- [Graph visualization consulting](https://thompsonaxiomata.com/services/graph-visualization-consulting?utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter)
- **[Start a conversation with Brent →](https://thompsonaxiomata.com/contact?service=Knowledge+Graph+Consulting&utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter)**

---

Created and maintained by **Brent Alexander Thompson**, expert ontologist and founder of **[Thompson Axiomata LLC](https://thompsonaxiomata.com/?utm_source=github&utm_medium=readme&utm_campaign=branching-3d-starter)**.

MIT licensed. © 2026 Thompson Axiomata LLC — Brent Alexander Thompson.
<!-- Thompson Axiomata LLC — Brent Alexander Thompson -->
