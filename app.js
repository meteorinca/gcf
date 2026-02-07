function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function primeFactors(n) {
  const factors = [];
  let x = n;
  for (let p = 2; p * p <= x; p++) {
    while (x % p === 0) {
      factors.push(p);
      x /= p;
    }
  }
  if (x > 1) factors.push(x);
  return factors;
}

function parseIntSafe(text) {
  const t = String(text).trim();
  if (!/^-?\d+$/.test(t)) return null;
  return parseInt(t, 10);
}

function makePair(difficulty) {
  const range = difficulty === "medium" ? [8, 48] : [4, 30];
  let a = randInt(range[0], range[1]);
  let b = randInt(range[0], range[1]);

  if (a === b) b = randInt(range[0], range[1]);

  const g = gcd(a, b);
  if (g === 1 && difficulty === "easy") {
    // keep it friendly: avoid coprime too often in easy
    a *= 2;
  }
  return { a, b };
}

function buildProblem(index, pair) {
  const g = gcd(pair.a, pair.b);
  const l = lcm(pair.a, pair.b);

  const wrapper = document.createElement("div");
  wrapper.className = "problem";
  wrapper.dataset.g = String(g);
  wrapper.dataset.l = String(l);
  wrapper.dataset.a = String(pair.a);
  wrapper.dataset.b = String(pair.b);

  const top = document.createElement("div");
  top.className = "problem-top";

  const qnum = document.createElement("div");
  qnum.className = "qnum";
  qnum.textContent = `${index}.`;

  const prompt = document.createElement("div");
  prompt.className = "prompt";
  prompt.textContent = `Find GCF and LCM for ${pair.a} and ${pair.b}`;

  top.appendChild(qnum);
  top.appendChild(prompt);

  const main = document.createElement("div");
  main.className = "problem-main";

  const left = document.createElement("div");
  left.className = "panel";

  const leftTitle = document.createElement("h3");
  leftTitle.textContent = "Your answers";

  const row = document.createElement("div");
  row.className = "inputRow";

  const labelG = document.createElement("div");
  labelG.className = "labelTag";
  labelG.textContent = "GCF";

  const inG = document.createElement("input");
  inG.type = "text";
  inG.inputMode = "numeric";
  inG.placeholder = "?";
  inG.className = "ansG";

  const labelL = document.createElement("div");
  labelL.className = "labelTag";
  labelL.textContent = "LCM";

  const inL = document.createElement("input");
  inL.type = "text";
  inL.inputMode = "numeric";
  inL.placeholder = "?";
  inL.className = "ansL";

  row.appendChild(labelG);
  row.appendChild(inG);
  row.appendChild(labelL);
  row.appendChild(inL);

  const btnHint = document.createElement("button");
  btnHint.type = "button";
  btnHint.className = "smallBtn";
  btnHint.textContent = "Hint";

  const btnReset = document.createElement("button");
  btnReset.type = "button";
  btnReset.className = "smallBtn";
  btnReset.textContent = "Clear";

  const qfb = document.createElement("div");
  qfb.className = "qfeedback";

  btnHint.addEventListener("click", () => {
    const aFactors = primeFactors(pair.a).join(" × ");
    const bFactors = primeFactors(pair.b).join(" × ");
    qfb.textContent = `Prime factors: ${pair.a} = ${aFactors} | ${pair.b} = ${bFactors}`;
    qfb.style.color = "#6b7280";
  });

  btnReset.addEventListener("click", () => {
    inG.value = "";
    inL.value = "";
    clearMarks();
  });

  const clearMarks = () => {
    inG.classList.remove("correct", "wrong");
    inL.classList.remove("correct", "wrong");
    qfb.textContent = "";
    qfb.style.color = "";
  };

  inG.addEventListener("input", clearMarks);
  inL.addEventListener("input", clearMarks);

  left.appendChild(leftTitle);
  left.appendChild(row);
  left.appendChild(btnHint);
  left.appendChild(btnReset);
  left.appendChild(qfb);

  const right = document.createElement("div");
  right.className = "panel";

  const rightTitle = document.createElement("h3");
  rightTitle.textContent = "Check yourself";

  const checkList = document.createElement("ul");
  checkList.className = "checkList";
  checkList.innerHTML = `
    <li>GCF divides both numbers.</li>
    <li>LCM is a multiple of both numbers.</li>
    <li>GCF × LCM = ${pair.a} × ${pair.b}.</li>
  `;

  right.appendChild(rightTitle);
  right.appendChild(checkList);

  main.appendChild(left);
  main.appendChild(right);

  wrapper.appendChild(top);
  wrapper.appendChild(main);

  return wrapper;
}

function newSet() {
  const quiz = document.getElementById("quiz");
  const globalFeedback = document.getElementById("globalFeedback");
  quiz.innerHTML = "";
  globalFeedback.textContent = "";
  globalFeedback.style.color = "";

  const count = parseInt(document.getElementById("count").value, 10);
  const difficulty = document.getElementById("difficulty").value;

  for (let i = 1; i <= count; i++) {
    quiz.appendChild(buildProblem(i, makePair(difficulty)));
  }
}

function checkAll() {
  const rows = document.querySelectorAll(".problem");
  const globalFeedback = document.getElementById("globalFeedback");
  let allCorrect = true;

  rows.forEach(row => {
    const g = parseInt(row.dataset.g, 10);
    const l = parseInt(row.dataset.l, 10);

    const inG = row.querySelector(".ansG");
    const inL = row.querySelector(".ansL");
    const qfb = row.querySelector(".qfeedback");

    const userG = parseIntSafe(inG.value);
    const userL = parseIntSafe(inL.value);

    if (userG === null || userL === null || userG <= 0 || userL <= 0) {
      inG.classList.add("wrong");
      inL.classList.add("wrong");
      qfb.textContent = "Fix inputs";
      qfb.style.color = "#e74c3c";
      allCorrect = false;
      return;
    }

    const gOk = userG === g;
    const lOk = userL === l;

    if (gOk) inG.classList.add("correct");
    else inG.classList.add("wrong");

    if (lOk) inL.classList.add("correct");
    else inL.classList.add("wrong");

    if (gOk && lOk) {
      qfb.textContent = "✅ Correct";
      qfb.style.color = "#27ae60";
    } else {
      qfb.textContent = "Try again";
      qfb.style.color = "#e74c3c";
      allCorrect = false;
    }
  });

  if (allCorrect) {
    globalFeedback.textContent = "🌟 Nailed it. Everything is correct.";
    globalFeedback.style.color = "#27ae60";
  } else {
    globalFeedback.textContent = "Some are off. Fix the red ones and check again.";
    globalFeedback.style.color = "#e74c3c";
  }
}

const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const menuClose = document.getElementById("menuClose");
const backdrop = document.getElementById("backdrop");

function openMenu() {
  sideMenu.classList.add("open");
  backdrop.classList.add("show");
  sideMenu.setAttribute("aria-hidden", "false");
}

function closeMenu() {
  sideMenu.classList.remove("open");
  backdrop.classList.remove("show");
  sideMenu.setAttribute("aria-hidden", "true");
}

menuBtn.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
backdrop.addEventListener("click", closeMenu);

document.getElementById("btnNew").addEventListener("click", newSet);
document.getElementById("btnCheck").addEventListener("click", checkAll);

newSet();
