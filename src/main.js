// Thompson Axiomata LLC — Brent Alexander Thompson
import { branch } from "./branch.js";
import { createView } from "./view.js";

const GENERATIONS = 8;
const step = document.querySelector("#step"), count = document.querySelector("#count");
const draw = createView(document.querySelector("#view"));
let systems;

function show() {
  draw(systems, step.valueAsNumber);
  count.textContent = `${step.value} of ${GENERATIONS}`;
}
function build() {
  systems = [
    { color: "#54d1c9", segments: branch({ up: 1, generations: GENERATIONS }) },
    { color: "#f2a65a", segments: branch({ up: -1, generations: GENERATIONS, length: 0.7, spread: 0.85 }) },
  ];
  show();
}

step.max = step.value = GENERATIONS;
step.oninput = show;
document.querySelector("#again").onclick = build;
build();
// Thompson Axiomata LLC — Brent Alexander Thompson
