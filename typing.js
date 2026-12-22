// The example line at the top: types a sentence once, with the corrections
// landing behind the cursor. Without scripts, or with reduced motion, the
// finished sentence simply stands there.
const words = [
  ["can"], ["you"], ["send"], ["me"], ["teh", "the"], ["adress", "address"], ["of"], ["the"],
  ["restuarant,", "restaurant,"], ["i'll"], ["book"], ["it"], ["tonigth", "tonight"],
];
const behind = 2;   // words typed before a correction lands
const line = document.querySelector(".live");
const again = document.querySelector(".again");
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

function correct(span, fixed) {
  const mark = document.createElement("mark");
  mark.textContent = fixed.replace(/,$/, "");
  span.replaceChildren(mark, fixed.endsWith(",") ? "," : "");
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
  for (let i = words.length - behind; i < words.length; i++) {
    if (words[i][1]) { await pause(500); correct(spans[i], words[i][1]); }
  }
  line.classList.remove("typing");
  again.hidden = false;
}

if (line && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  again.addEventListener("click", play);
  play();
}
