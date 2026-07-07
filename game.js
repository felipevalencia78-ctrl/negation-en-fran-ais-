"use strict";

const phrases = [
  {
    id: 1,
    tense: "Présent",
    affirmative: "Je parle espagnol.",
    negative: "Je ne parle pas espagnol.",
  },
  {
    id: 2,
    tense: "Présent",
    affirmative: "Tu aimes le chocolat.",
    negative: "Tu n'aimes pas le chocolat.",
  },
  {
    id: 3,
    tense: "Présent",
    affirmative: "Il regarde la télévision.",
    negative: "Il ne regarde pas la télévision.",
  },
  {
    id: 4,
    tense: "Présent",
    affirmative: "Elle écoute la musique.",
    negative: "Elle n'écoute pas la musique.",
  },
  {
    id: 5,
    tense: "Présent",
    affirmative: "Nous habitons à Paris.",
    negative: "Nous n'habitons pas à Paris.",
  },
  {
    id: 6,
    tense: "Présent",
    affirmative: "Vous travaillez le lundi.",
    negative: "Vous ne travaillez pas le lundi.",
  },
  {
    id: 7,
    tense: "Présent",
    affirmative: "Ils jouent au football.",
    negative: "Ils ne jouent pas au football.",
  },
  {
    id: 8,
    tense: "Présent",
    affirmative: "Elles étudient le français.",
    negative: "Elles n'étudient pas le français.",
  },
  {
    id: 9,
    tense: "Présent",
    affirmative: "Je prends le bus.",
    negative: "Je ne prends pas le bus.",
  },
  {
    id: 10,
    tense: "Présent",
    affirmative: "Tu finis tes devoirs.",
    negative: "Tu ne finis pas tes devoirs.",
  },
  {
    id: 11,
    tense: "Passé composé",
    affirmative: "J'ai visité le musée.",
    negative: "Je n'ai pas visité le musée.",
  },
  {
    id: 12,
    tense: "Passé composé",
    affirmative: "Tu as fini le travail.",
    negative: "Tu n'as pas fini le travail.",
  },
  {
    id: 13,
    tense: "Passé composé",
    affirmative: "Il a acheté le billet.",
    negative: "Il n'a pas acheté le billet.",
  },
  {
    id: 14,
    tense: "Passé composé",
    affirmative: "Elle a appelé sa mère.",
    negative: "Elle n'a pas appelé sa mère.",
  },
  {
    id: 15,
    tense: "Passé composé",
    affirmative: "Nous avons pris le train.",
    negative: "Nous n'avons pas pris le train.",
  },
  {
    id: 16,
    tense: "Passé composé",
    affirmative: "Vous avez vu la tour Eiffel.",
    negative: "Vous n'avez pas vu la tour Eiffel.",
  },
  {
    id: 17,
    tense: "Passé composé",
    affirmative: "Ils ont joué au tennis.",
    negative: "Ils n'ont pas joué au tennis.",
  },
  {
    id: 18,
    tense: "Passé composé",
    affirmative: "Elles ont étudié la leçon.",
    negative: "Elles n'ont pas étudié la leçon.",
  },
  {
    id: 19,
    tense: "Passé composé",
    affirmative: "J'ai écrit la lettre.",
    negative: "Je n'ai pas écrit la lettre.",
  },
  {
    id: 20,
    tense: "Passé composé",
    affirmative: "Tu as choisi le dessert.",
    negative: "Tu n'as pas choisi le dessert.",
  },
];

const colors = [
  "#087f8c",
  "#df5b45",
  "#f2be22",
  "#6554c0",
  "#2e8f5b",
  "#d97d0d",
  "#2d6cdf",
  "#c03b76",
];

const canvas = document.querySelector("#wheelCanvas");
const ctx = canvas.getContext("2d");
const spinButton = document.querySelector("#spinButton");
const checkButton = document.querySelector("#checkButton");
const removeButton = document.querySelector("#removeButton");
const resetButton = document.querySelector("#resetButton");
const answerModal = document.querySelector("#answerModal");
const studentAnswer = document.querySelector("#studentAnswer");
const selectedSentence = document.querySelector("#selectedSentence");
const modalSentence = document.querySelector("#modalSentence");
const modalTense = document.querySelector("#modalTense");
const tenseTag = document.querySelector("#tenseTag");
const roundStatus = document.querySelector("#roundStatus");
const remainingCount = document.querySelector("#remainingCount");
const feedback = document.querySelector("#feedback");
const modalFeedback = document.querySelector("#modalFeedback");

const state = {
  active: [...phrases],
  completed: [],
  selected: null,
  rotation: -Math.PI / 2,
  isSpinning: false,
  hasChecked: false,
  isModalOpen: false,
};

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’`´]/g, "'")
    .replace(/[.!?¿¡]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function splitSentence(sentence) {
  const words = sentence.replace(/\.$/, "").split(" ");
  if (words.length <= 3) return [sentence.replace(/\.$/, "")];
  const middle = Math.ceil(words.length / 2);
  return [words.slice(0, middle).join(" "), words.slice(middle).join(" ")];
}

function drawWheel() {
  const { width, height } = canvas;
  const center = width / 2;
  const radius = width * 0.46;
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(center, height / 2);

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, radius + 16, 0, Math.PI * 2);
  ctx.fill();

  if (state.active.length === 0) {
    ctx.fillStyle = "#1d2530";
    ctx.font = "800 34px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Bravo!", 0, -10);
    ctx.font = "700 18px Inter, Segoe UI, sans-serif";
    ctx.fillStyle = "#637084";
    ctx.fillText("Toutes les phrases sont terminées", 0, 32);
    ctx.restore();
    return;
  }

  const slice = (Math.PI * 2) / state.active.length;
  state.active.forEach((phrase, index) => {
    const start = state.rotation + index * slice;
    const end = start + slice;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    ctx.strokeStyle = "rgb(255 255 255 / 86%)";
    ctx.lineWidth = 3;
    ctx.stroke();

    const angle = start + slice / 2;
    ctx.save();
    ctx.rotate(angle);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.font = state.active.length > 14
      ? "800 12px Inter, Segoe UI, sans-serif"
      : "800 15px Inter, Segoe UI, sans-serif";

    const lines = splitSentence(phrase.affirmative);
    const lineHeight = state.active.length > 14 ? 14 : 17;
    const textX = radius * 0.62;
    const startY = -(lines.length - 1) * lineHeight * 0.5;
    lines.forEach((line, lineIndex) => {
      ctx.fillText(line, textX, startY + lineIndex * lineHeight, radius * 0.54);
    });
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#d7deea";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = "#1d2530";
  ctx.font = "900 28px Inter, Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(state.active.length, 0, 0);
  ctx.restore();
}

function setFeedback(html, kind = "") {
  modalFeedback.className = `feedback${kind ? ` ${kind}` : ""}`;
  modalFeedback.innerHTML = html;
}

function setSideFeedback(message) {
  feedback.textContent = message;
}

function openAnswerModal() {
  state.isModalOpen = true;
  answerModal.classList.remove("is-hidden");
  studentAnswer.disabled = false;
  studentAnswer.focus();
}

function closeAnswerModal() {
  state.isModalOpen = false;
  answerModal.classList.add("is-hidden");
}

function updateUi() {
  remainingCount.textContent = state.active.length;
  roundStatus.textContent = `${state.completed.length} / ${phrases.length} terminées`;

  if (state.selected) {
    selectedSentence.textContent = state.selected.affirmative;
    modalSentence.textContent = state.selected.affirmative;
    tenseTag.textContent = state.selected.tense;
    modalTense.textContent = state.selected.tense;
  } else if (state.active.length === 0) {
    selectedSentence.textContent = "Activité terminée.";
    modalSentence.textContent = "";
    tenseTag.textContent = "Terminé";
    modalTense.textContent = "Terminé";
  } else {
    selectedSentence.textContent = "Tourne la roue pour commencer.";
    modalSentence.textContent = "";
    tenseTag.textContent = "Présent + passé composé";
    modalTense.textContent = "Présent + passé composé";
  }

  spinButton.disabled = state.isSpinning || state.isModalOpen || state.active.length === 0;
  checkButton.disabled = state.isSpinning || !state.selected || state.active.length === 0;
  removeButton.disabled = state.isSpinning || !state.selected || !state.hasChecked;
  studentAnswer.disabled = state.isSpinning || !state.selected || state.active.length === 0;
}

function chooseSpinTarget() {
  const selectedIndex = Math.floor(Math.random() * state.active.length);
  const slice = (Math.PI * 2) / state.active.length;
  const pointerAngle = -Math.PI / 2;
  const desired = pointerAngle - (selectedIndex + 0.5) * slice;
  const extraTurns = (5 + Math.floor(Math.random() * 3)) * Math.PI * 2;
  let target = desired;

  while (target < state.rotation + extraTurns) {
    target += Math.PI * 2;
  }

  return { selectedIndex, target };
}

function spinWheel() {
  if (state.isSpinning || state.active.length === 0) return;

  const { selectedIndex, target } = chooseSpinTarget();
  const startRotation = state.rotation;
  const distance = target - startRotation;
  const duration = 3600;
  const startedAt = performance.now();

  state.isSpinning = true;
  state.selected = null;
  state.hasChecked = false;
  studentAnswer.value = "";
  closeAnswerModal();
  setSideFeedback("La roue tourne...");
  setFeedback("");
  updateUi();

  function animate(now) {
    const progress = Math.min(1, (now - startedAt) / duration);
    state.rotation = startRotation + distance * easeOutCubic(progress);
    drawWheel();

    if (progress < 1) {
      requestAnimationFrame(animate);
      return;
    }

    state.rotation %= Math.PI * 2;
    state.selected = state.active[selectedIndex];
    state.isSpinning = false;
    setSideFeedback("Transforme la phrase affirmative en phrase négative.");
    setFeedback("Écris ta réponse, puis vérifie-la.");
    updateUi();
    openAnswerModal();
  }

  requestAnimationFrame(animate);
}

function checkAnswer() {
  if (!state.selected) return;

  const expected = normalizeAnswer(state.selected.negative);
  const answer = normalizeAnswer(studentAnswer.value);
  state.hasChecked = true;

  if (!answer) {
    state.hasChecked = false;
    setFeedback("Écris une réponse avant de vérifier.", "is-close");
    updateUi();
    return;
  }

  if (answer === expected) {
    setFeedback(
      `<strong>Correct.</strong><br>Réponse attendue : ${state.selected.negative}`,
      "is-correct",
    );
  } else {
    setFeedback(
      `<strong>Observe la place de ne/n' et pas.</strong><br>Réponse attendue : ${state.selected.negative}`,
      "is-close",
    );
  }

  updateUi();
}

function removeSelected() {
  if (!state.selected || !state.hasChecked) return;

  state.completed.push(state.selected);
  state.active = state.active.filter((phrase) => phrase.id !== state.selected.id);
  state.selected = null;
  state.hasChecked = false;
  studentAnswer.value = "";
  closeAnswerModal();

  if (state.active.length === 0) {
    setSideFeedback("Activité terminée. Recommence pour pratiquer encore.");
  } else {
    setSideFeedback("Phrase retirée de la roue. Tourne pour continuer.");
  }

  drawWheel();
  updateUi();
}

function resetGame() {
  state.active = [...phrases];
  state.completed = [];
  state.selected = null;
  state.rotation = -Math.PI / 2;
  state.isSpinning = false;
  state.hasChecked = false;
  state.isModalOpen = false;
  studentAnswer.value = "";
  closeAnswerModal();
  setFeedback("");
  setSideFeedback("Tourne la roue pour choisir une phrase affirmative.");
  drawWheel();
  updateUi();
}

spinButton.addEventListener("click", spinWheel);
canvas.addEventListener("click", spinWheel);
checkButton.addEventListener("click", checkAnswer);
removeButton.addEventListener("click", removeSelected);
resetButton.addEventListener("click", resetGame);
studentAnswer.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    checkAnswer();
  }
});

resetGame();
