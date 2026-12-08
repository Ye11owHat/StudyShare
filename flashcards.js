const cards = [
  {
    question: "³√(2x - 1) - ³√(x + 3) = 0",
    steps: ["Add ³√(x + 3) to both sides. The cube roots are equal.", "Set the radicands equal: 2x - 1 = x + 3.", "Solve: x = 4.", "Check: both radicands are 7, so the two cube roots cancel."],
    answer: "Answer: x = 4"
  },
  {
    question: "2√(5x + 4) = 12",
    steps: ["Divide both sides by 2: √(5x + 4) = 6.", "Square both sides: 5x + 4 = 36.", "Solve: 5x = 32, so x = 32/5.", "Check: 2√36 = 12."],
    answer: "Answer: x = 32/5"
  },
  {
    question: "3(x + 2)^(4/3) = 48",
    steps: ["Divide by 3: (x + 2)^(4/3) = 16.", "Let t = ³√(x + 2). Then t⁴ = 16, so t = 2 or t = -2.", "Since t³ = x + 2, the two cases give x + 2 = 8 or x + 2 = -8.", "Solve both: x = 6 or x = -10. Both check in the original equation."],
    answer: "Answer: x = 6 or x = -10"
  },
  {
    question: "√(x + 5) = x - 1",
    steps: ["The right side must be nonnegative, so x ≥ 1.", "Square both sides: x + 5 = (x - 1)².", "Rearrange: x² - 3x - 4 = 0 = (x - 4)(x + 1).", "The candidates are 4 and -1; only 4 satisfies x ≥ 1.", "Check: √9 = 4 - 1 = 3."],
    answer: "Answer: x = 4"
  },
  {
    question: "√(x + 9) - √(x + 1) = 2",
    steps: ["Isolate one radical: √(x + 9) = 2 + √(x + 1).", "Square: x + 9 = x + 5 + 4√(x + 1).", "Subtract x + 5: 4 = 4√(x + 1), so √(x + 1) = 1.", "Square again to get x + 1 = 1, so x = 0.", "Check: √9 - √1 = 3 - 1 = 2."],
    answer: "Answer: x = 0"
  },
  {
    question: "√(x + 5) = √(x - 4) + 1",
    steps: ["The domain requires x ≥ 4. Isolate the radicals: √(x + 5) - √(x - 4) = 1.", "Square: 2x + 1 - 2√((x + 5)(x - 4)) = 1.", "Simplify to x = √((x + 5)(x - 4)). Square again: x² = (x + 5)(x - 4).", "Expand and solve: x² = x² + x - 20, so x = 20.", "Check: √25 = √16 + 1, or 5 = 5."],
    answer: "Answer: x = 20"
  },
  {
    question: "(x + 1)^(2/3) = 9",
    steps: ["Let t = ³√(x + 1). Then t² = 9.", "So t = 3 or t = -3.", "Cube each case: x + 1 = 27 or x + 1 = -27.", "Solve: x = 26 or x = -28. Both give a cube root whose square is 9."],
    answer: "Answer: x = 26 or x = -28"
  },
  {
    question: "(x + 1)^(3/2) = 8",
    steps: ["The domain requires x + 1 ≥ 0. Let t = √(x + 1), so t ≥ 0.", "Then t³ = 8, giving t = 2.", "Square t = √(x + 1) = 2: x + 1 = 4, so x = 3.", "Check: 4^(3/2) = (√4)³ = 8."],
    answer: "Answer: x = 3"
  },
  {
    question: "(x + 4)^(3/2) - 5 = 22",
    steps: ["Add 5: (x + 4)^(3/2) = 27.", "Let t = √(x + 4), with t ≥ 0. Then t³ = 27, so t = 3.", "Square: x + 4 = 9, so x = 5.", "Check: 9^(3/2) - 5 = 27 - 5 = 22."],
    answer: "Answer: x = 5"
  },
  {
    question: "x^(4/5) = 2",
    steps: ["Let t = ⁵√x. Then t⁴ = 2.", "Thus t = ±⁴√2.", "Raise each value to the fifth power: x = (±⁴√2)⁵ = ±2^(5/4)."],
    answer: "Answer: x = ±2^(5/4)"
  },
  {
    question: "³√(3x - 2) = ³√(x + 6)",
    steps: ["Cube roots are one-to-one, so set the radicands equal: 3x - 2 = x + 6.", "Solve: 2x = 8, so x = 4.", "Check: both sides are ³√10."],
    answer: "Answer: x = 4"
  },
  {
    question: "√(2x + 3) = x",
    steps: ["The right side must be nonnegative, so x ≥ 0.", "Square both sides: 2x + 3 = x².", "Solve x² - 2x - 3 = 0: (x - 3)(x + 1) = 0.", "Candidates are 3 and -1; the domain leaves x = 3.", "Check: √9 = 3."],
    answer: "Answer: x = 3"
  },
  {
    question: "³√(4x + 1) = ³√(2x + 9)",
    steps: ["Cube roots are one-to-one, so set the radicands equal: 4x + 1 = 2x + 9.", "Solve: 2x = 8, so x = 4.", "Check: both sides are ³√17."],
    answer: "Answer: x = 4"
  },
  {
    question: "³√(5x - 2) - ³√(2x + 7) = 0",
    steps: ["Add ³√(2x + 7) to both sides. The cube roots are equal.", "Set the radicands equal: 5x - 2 = 2x + 7.", "Solve: 3x = 9, so x = 3.", "Check: both radicands are 13."],
    answer: "Answer: x = 3"
  },
  {
    question: "4(x - 1)^(2/3) = 36",
    steps: ["Divide by 4: (x - 1)^(2/3) = 9.", "Let t = ³√(x - 1). Then t² = 9, so t = 3 or t = -3.", "Cube both cases: x - 1 = 27 or x - 1 = -27.", "Solve: x = 28 or x = -26. Both check."],
    answer: "Answer: x = 28 or x = -26"
  },
  {
    question: "2(x + 3)^(4/3) = 162",
    steps: ["Divide by 2: (x + 3)^(4/3) = 81.", "Let t = ³√(x + 3). Then t⁴ = 81, so t = 3 or t = -3.", "Cube both cases: x + 3 = 27 or x + 3 = -27.", "Solve: x = 24 or x = -30. Both check."],
    answer: "Answer: x = 24 or x = -30"
  },
  {
    question: "(x - 5)^(2/3) = 16",
    steps: ["Let t = ³√(x - 5). Then t² = 16, so t = 4 or t = -4.", "Cube both cases: x - 5 = 64 or x - 5 = -64.", "Solve: x = 69 or x = -59. Both check."],
    answer: "Answer: x = 69 or x = -59"
  },
  {
    question: "(x + 2)^(3/2) = 64",
    steps: ["The domain requires x + 2 ≥ 0. Let t = √(x + 2), so t ≥ 0.", "Then t³ = 64, so t = 4.", "Square: x + 2 = 16, giving x = 14.", "Check: 16^(3/2) = 4³ = 64."],
    answer: "Answer: x = 14"
  },
  {
    question: "(2x + 1)^(3/2) = 27",
    steps: ["The domain requires 2x + 1 ≥ 0. Let t = √(2x + 1), so t ≥ 0.", "Then t³ = 27, so t = 3.", "Square: 2x + 1 = 9, giving x = 4.", "Check: 9^(3/2) = 27."],
    answer: "Answer: x = 4"
  },
  {
    question: "√(3x + 4) = x",
    steps: ["The right side must be nonnegative, so x ≥ 0.", "Square both sides: 3x + 4 = x².", "Solve x² - 3x - 4 = 0: (x - 4)(x + 1) = 0.", "Only x = 4 satisfies x ≥ 0.", "Check: √16 = 4."],
    answer: "Answer: x = 4"
  },
  {
    question: "√(x + 4) = x - 2",
    steps: ["The right side must be nonnegative, so x ≥ 2.", "Square both sides: x + 4 = (x - 2)².", "Rearrange: x² - 5x = 0, so x(x - 5) = 0.", "Only x = 5 satisfies x ≥ 2.", "Check: √9 = 5 - 2 = 3."],
    answer: "Answer: x = 5"
  },
  {
    question: "√(x + 16) - √(x + 7) = 1",
    steps: ["Isolate one radical: √(x + 16) = 1 + √(x + 7).", "Square: x + 16 = x + 8 + 2√(x + 7).", "Subtract x + 8: 8 = 2√(x + 7), so √(x + 7) = 4.", "Square: x + 7 = 16, giving x = 9.", "Check: √25 - √16 = 5 - 4 = 1."],
    answer: "Answer: x = 9"
  },
  {
    question: "√(x + 24) - √(x + 8) = 2",
    steps: ["Isolate one radical: √(x + 24) = 2 + √(x + 8).", "Square: x + 24 = x + 12 + 4√(x + 8).", "Subtract x + 12: 12 = 4√(x + 8), so √(x + 8) = 3.", "Square: x + 8 = 9, giving x = 1.", "Check: √25 - √9 = 5 - 3 = 2."],
    answer: "Answer: x = 1"
  },
  {
    question: "(x - 1)^(3/2) = 27",
    steps: ["The domain requires x - 1 ≥ 0. Let t = √(x - 1), so t ≥ 0.", "Then t³ = 27, so t = 3.", "Square: x - 1 = 9, giving x = 10.", "Check: 9^(3/2) = 27."],
    answer: "Answer: x = 10"
  },
  {
    question: "2(x + 1)^(3/2) = 54",
    steps: ["Divide by 2: (x + 1)^(3/2) = 27.", "Let t = √(x + 1), with t ≥ 0. Then t³ = 27, so t = 3.", "Square: x + 1 = 9, giving x = 8.", "Check: 9^(3/2) · 2 = 54."],
    answer: "Answer: x = 8"
  },
  {
    question: "5√(2x - 1) = 25",
    steps: ["Divide by 5: √(2x - 1) = 5.", "Square both sides: 2x - 1 = 25.", "Solve: 2x = 26, so x = 13.", "Check: 5√25 = 25."],
    answer: "Answer: x = 13"
  },
  {
    question: "√(4x + 1) = √(x + 10)",
    steps: ["Both sides are principal square roots, so square both sides: 4x + 1 = x + 10.", "Solve: 3x = 9, so x = 3.", "Check: both sides are √13."],
    answer: "Answer: x = 3"
  },
  {
    question: "³√(x - 4) + 2 = 5",
    steps: ["Subtract 2: ³√(x - 4) = 3.", "Cube both sides: x - 4 = 27.", "Solve: x = 31.", "Check: ³√27 + 2 = 5."],
    answer: "Answer: x = 31"
  },
  {
    question: "2·³√(x + 1) - 1 = 5",
    steps: ["Add 1 and divide by 2: ³√(x + 1) = 3.", "Cube both sides: x + 1 = 27.", "Solve: x = 26.", "Check: 2·³√27 - 1 = 5."],
    answer: "Answer: x = 26"
  },
  {
    question: "√(x + 3) = x - 3",
    steps: ["The right side must be nonnegative, so x ≥ 3.", "Square both sides: x + 3 = (x - 3)².", "Rearrange: x² - 7x + 6 = 0 = (x - 1)(x - 6).", "Only x = 6 satisfies x ≥ 3.", "Check: √9 = 6 - 3 = 3."],
    answer: "Answer: x = 6"
  }
];

let currentPosition = 0;
let visibleCards = cards.map((_, index) => index);

const questionElement = document.querySelector("#question");
const countElement = document.querySelector("#card-count");
const answerArea = document.querySelector("#answer-area");
const stepsElement = document.querySelector("#solution-steps");
const answerElement = document.querySelector("#answer-result");
const revealButton = document.querySelector("#reveal-button");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");

function renderCard() {
  const card = cards[visibleCards[currentPosition]];
  questionElement.textContent = card.question;
  countElement.textContent = `Equation ${currentPosition + 1} of ${visibleCards.length}`;
  answerArea.hidden = true;
  revealButton.textContent = "Show the steps";
  stepsElement.replaceChildren(...card.steps.map((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    return item;
  }));
  answerElement.textContent = card.answer;
  previousButton.disabled = currentPosition === 0;
  nextButton.innerHTML = currentPosition === visibleCards.length - 1
    ? 'Start over <span aria-hidden="true">↻</span>'
    : 'Next equation <span aria-hidden="true">→</span>';
  const progress = ((currentPosition + 1) / visibleCards.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuemax", String(visibleCards.length));
  progressTrack.setAttribute("aria-valuenow", String(currentPosition + 1));
}

revealButton.addEventListener("click", () => {
  answerArea.hidden = !answerArea.hidden;
  revealButton.textContent = answerArea.hidden ? "Show the steps" : "Hide the steps";
});

previousButton.addEventListener("click", () => {
  if (currentPosition > 0) {
    currentPosition -= 1;
    renderCard();
  }
});

nextButton.addEventListener("click", () => {
  currentPosition = currentPosition === visibleCards.length - 1 ? 0 : currentPosition + 1;
  renderCard();
});

document.querySelector("#shuffle-button").addEventListener("click", () => {
  for (let index = visibleCards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [visibleCards[index], visibleCards[swapIndex]] = [visibleCards[swapIndex], visibleCards[index]];
  }
  currentPosition = 0;
  renderCard();
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLButtonElement) return;
  if (event.key === "ArrowRight") nextButton.click();
  if (event.key === "ArrowLeft") previousButton.click();
  if (event.key === "Enter" && event.target === document.body) revealButton.click();
});

renderCard();
