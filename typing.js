// The example line at the top: types a sentence once, with the corrections
// landing behind the cursor. Without scripts, or with reduced motion, the
// finished sentence simply stands there.
// The corrections, and the word after which each one lands, are real output of the Mac app's
// corrector (level "Typos only", 22 December 2026).
const words = [
  ["let"], ["me"], ["know"], ["waht", "what"], ["you"], ["think,"], ["we"], ["can"],
  ["always"], ["chnage", "change"], ["it"], ["later"],
];
const behind = 1;   // words typed before a correction lands
const line = document.querySelector(".live");
const again = document.querySelector(".again");
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

function correct(span, fixed) {
  const mark = document.createElement("mark");
  mark.textContent = fixed;
  span.replaceChildren(mark);
}

async function play() {
  again.hidden = true;
  line.replaceChildren();
  line.classList.add("typing");
  await pause(700);
  const spans = [];
  for (const [i, [typed]] of words.entries()) {
    const span = document.createElement("span");
    line.append(i ? " " : "", span);
    spans.push(span);
    for (const letter of typed) {
      span.append(letter);
      await pause(55 + Math.random() * 50);
    }
    await pause(80);
    const due = i - behind;
    if (due >= 0 && words[due][1]) correct(spans[due], words[due][1]);
  }
  line.classList.remove("typing");
  again.hidden = false;
}

if (line && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  again.addEventListener("click", play);
  play();
}
