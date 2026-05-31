const FILES = [
  { file: "JVM.md", label: "JVM" },
  { file: "NAME.md", label: "Name / Binding / Scope" },
  { file: "Sequence.md", label: "Sequence / Expression" },
  { file: "TYPE.md", label: "Type / Data" },
];

const state = {
  allQuestions: [],
  visibleQuestions: [],
  testQuestions: [],
  mode: "study",
  index: 0,
  selected: null,
  checked: false,
  answers: loadJson("ontap.answers", {}),
  marked: loadJson("ontap.marked", {}),
};

const els = {
  questionCount: document.querySelector("#questionCount"),
  topicSelect: document.querySelector("#topicSelect"),
  searchInput: document.querySelector("#searchInput"),
  studyModeBtn: document.querySelector("#studyModeBtn"),
  testModeBtn: document.querySelector("#testModeBtn"),
  testPanel: document.querySelector("#testPanel"),
  testSizeInput: document.querySelector("#testSizeInput"),
  startTestBtn: document.querySelector("#startTestBtn"),
  correctStat: document.querySelector("#correctStat"),
  wrongStat: document.querySelector("#wrongStat"),
  markedStat: document.querySelector("#markedStat"),
  prevBtn: document.querySelector("#prevBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  positionLabel: document.querySelector("#positionLabel"),
  sourceLabel: document.querySelector("#sourceLabel"),
  progressBar: document.querySelector("#progressBar"),
  emptyState: document.querySelector("#emptyState"),
  questionCard: document.querySelector("#questionCard"),
  questionBadge: document.querySelector("#questionBadge"),
  markBtn: document.querySelector("#markBtn"),
  sharedContextBox: document.querySelector("#sharedContextBox"),
  sharedContextRange: document.querySelector("#sharedContextRange"),
  sharedContextText: document.querySelector("#sharedContextText"),
  questionText: document.querySelector("#questionText"),
  optionsList: document.querySelector("#optionsList"),
  checkBtn: document.querySelector("#checkBtn"),
  showAnswerBtn: document.querySelector("#showAnswerBtn"),
  shuffleBtn: document.querySelector("#shuffleBtn"),
  feedbackBox: document.querySelector("#feedbackBox"),
  resultCard: document.querySelector("#resultCard"),
  resultSummary: document.querySelector("#resultSummary"),
  resultBreakdown: document.querySelector("#resultBreakdown"),
  reviewWrongBtn: document.querySelector("#reviewWrongBtn"),
  resetTestBtn: document.querySelector("#resetTestBtn"),
};

init();

async function init() {
  bindEvents();
  renderTopicOptions();

  try {
    const loaded = await Promise.all(
      FILES.map(async (entry) => {
        const response = await fetch(entry.file);
        if (!response.ok) throw new Error(`Không đọc được ${entry.file}`);
        const text = await response.text();
        return parseQuestions(entry, text);
      })
    );
    state.allQuestions = loaded.flat();
    applyFilters();
  } catch (error) {
    els.questionCount.textContent = "Không tải được Markdown";
    els.emptyState.hidden = false;
    els.emptyState.querySelector("p").textContent =
      "Hãy mở web bằng local server, không mở trực tiếp file index.html.";
    console.error(error);
  }
}

function bindEvents() {
  els.topicSelect.addEventListener("change", () => {
    state.index = 0;
    applyFilters();
  });
  els.searchInput.addEventListener("input", debounce(() => {
    state.index = 0;
    applyFilters();
  }, 160));
  els.studyModeBtn.addEventListener("click", () => setMode("study"));
  els.testModeBtn.addEventListener("click", () => setMode("test"));
  els.startTestBtn.addEventListener("click", startTest);
  els.prevBtn.addEventListener("click", () => move(-1));
  els.nextBtn.addEventListener("click", () => move(1));
  els.checkBtn.addEventListener("click", checkAnswer);
  els.showAnswerBtn.addEventListener("click", () => revealAnswer(false));
  els.shuffleBtn.addEventListener("click", shuffleCurrentList);
  els.markBtn.addEventListener("click", toggleMark);
  els.reviewWrongBtn.addEventListener("click", reviewWrongAnswers);
  els.resetTestBtn.addEventListener("click", startTest);
}

function renderTopicOptions() {
  els.topicSelect.innerHTML = [
    `<option value="all">Tất cả bộ câu hỏi</option>`,
    ...FILES.map((entry) => `<option value="${entry.file}">${entry.label}</option>`),
    `<option value="marked">Câu đã đánh dấu</option>`,
  ].join("");
}

function parseQuestions(source, rawText) {
  const text = rawText.replace(/\r\n/g, "\n");
  const headingPattern = /^##\s+(?:[^\d\n]+)?(\d+)(?:\.\s*)?([^\n]*)$/gim;
  const headings = [...text.matchAll(headingPattern)];
  const sharedContexts = findSharedContexts(text);
  const questions = [];

  headings.forEach((match, index) => {
    const start = match.index + match[0].length;
    const end = headings[index + 1]?.index ?? text.length;
    const number = match[1];
    const titleTail = match[2].trim();
    const section = text.slice(start, end).trim();
    const answerMatch = section.match(/\*\*\u0110\u00e1p \u00e1n[^:]*:\s*([A-Da-d])/i);

    if (!answerMatch) return;

    const answer = answerMatch[1].toUpperCase();
    const beforeAnswer = section.slice(0, answerMatch.index).trim();
    const afterAnswer = section.slice(answerMatch.index + answerMatch[0].length).trim();
    const parsed = splitQuestionAndOptions(beforeAnswer);

    if (parsed.options.length < 2) return;

    const id = `${source.file}:${number}:${questions.length}`;
    const questionNumber = Number(number);
    const contextCandidates = sharedContexts
      .filter((context) =>
        questionNumber >= context.start &&
        questionNumber <= context.end &&
        (context.index <= match.index || (questionNumber === context.start && context.index >= match.index && context.index < end))
      );
    const sharedContext = contextCandidates[contextCandidates.length - 1];
    questions.push({
      id,
      source: source.file,
      sourceLabel: source.label,
      number,
      titleTail,
      question: parsed.question,
      options: parsed.options,
      answer,
      sharedContext,
      explanation: cleanExplanation(afterAnswer),
      searchable: `${source.label} ${source.file} ${number} ${titleTail} ${section} ${sharedContext?.text ?? ""}`.toLowerCase(),
    });
  });

  return questions;
}

function findSharedContexts(text) {
  const markerPattern = /(?:Đề bài chung|Dữ liệu dùng chung)[^\n]*(?:Câu|câu)\s+(\d+)\s*[–-]\s*(\d+)/giu;
  const contexts = [];
  const seen = new Set();
  let match;

  while ((match = markerPattern.exec(text)) !== null) {
    const start = Number(match[1]);
    const end = Number(match[2]);
    const key = `${start}-${end}-${match.index}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const lineStart = text.lastIndexOf("\n", match.index) + 1;
    const nextQuestion = text.slice(match.index).search(/\n##\s+(?:[^\d\n]+)?\d+/);
    const sectionEnd = nextQuestion >= 0 ? match.index + nextQuestion : text.length;
    const candidate = text.slice(lineStart, sectionEnd).trim();
    const optionStart = findFirstOptionLine(candidate);
    const answerStart = candidate.search(/\n\*\*\u0110\u00e1p \u00e1n[^:]*:/i);
    const cutPoints = [optionStart, answerStart].filter((point) => point > 0);
    const contextEnd = cutPoints.length ? Math.min(...cutPoints) : candidate.length;
    const contextText = candidate.slice(0, contextEnd).trim();

    if (contextText) {
      contexts.push({
        start,
        end,
        label: `Câu ${start}-${end}`,
        index: match.index,
        text: contextText,
      });
    }
  }

  return contexts;
}

function findFirstOptionLine(text) {
  const match = text.match(/\n[A-Da-d][\.)]\s+/);
  return match ? match.index : -1;
}

function splitQuestionAndOptions(text) {
  const lines = text.split("\n");
  const questionLines = [];
  const options = [];
  let current = null;
  let inCode = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) inCode = !inCode;
    const optionMatch = !inCode ? line.match(/^([A-Da-d])[\.\)](?:\s+(.*)|\s*)$/) : null;

    if (optionMatch) {
      if (current) options.push(current);
      current = {
        key: optionMatch[1].toUpperCase(),
        text: (optionMatch[2] ?? "").trim(),
      };
      continue;
    }

    if (current) {
      current.text += `\n${line}`;
    } else {
      questionLines.push(line);
    }
  }

  if (current) options.push(current);

  return {
    question: questionLines.join("\n").trim(),
    options: options.map((option) => ({
      key: option.key,
      text: option.text.replace(/\s+$/g, ""),
    })),
  };
}

function cleanExplanation(text) {
  const sharedMarker = text.search(/(?:###\s*)?(?:Đề bài chung|Dữ liệu dùng chung)[^\n]*(?:Câu|câu)\s+\d+\s*[–-]\s*\d+/iu);
  if (sharedMarker >= 0) text = text.slice(0, sharedMarker).trim();
  const lines = text.split("\n");
  if (/^\s*[—-]/.test(lines[0] ?? "")) lines.shift();
  return lines.join("\n")
    .replace(/^\*\*\s*/, "")
    .replace(/^###\s*Giải thích\s*/i, "")
    .replace(/^\*\*Giải thích:\*\*\s*/i, "")
    .trim();
}

function applyFilters() {
  const topic = els.topicSelect.value;
  const keyword = els.searchInput.value.trim().toLowerCase();
  let questions = state.mode === "test" && state.testQuestions.length
    ? state.testQuestions
    : state.allQuestions;

  if (topic === "marked") {
    questions = questions.filter((question) => state.marked[question.id]);
  } else if (topic !== "all") {
    questions = questions.filter((question) => question.source === topic);
  }

  if (keyword) {
    questions = questions.filter((question) => question.searchable.includes(keyword));
  }

  state.visibleQuestions = questions;
  state.index = clamp(state.index, 0, Math.max(questions.length - 1, 0));
  resetQuestionState();
  updateStats();
  render();
}

function setMode(mode) {
  state.mode = mode;
  state.index = 0;
  state.testQuestions = [];
  els.studyModeBtn.classList.toggle("active", mode === "study");
  els.testModeBtn.classList.toggle("active", mode === "test");
  els.testPanel.hidden = mode !== "test";
  els.resultCard.hidden = true;
  els.shuffleBtn.hidden = mode === "test";
  applyFilters();
}

function startTest() {
  const pool = filteredPoolWithoutSearch();
  const requested = Number.parseInt(els.testSizeInput.value, 10) || 20;
  const size = clamp(requested, 1, Math.min(pool.length, 100));
  state.mode = "test";
  state.testQuestions = shuffle([...pool]).slice(0, size);
  state.index = 0;
  els.studyModeBtn.classList.remove("active");
  els.testModeBtn.classList.add("active");
  els.testPanel.hidden = false;
  els.resultCard.hidden = true;
  applyFilters();
}

function filteredPoolWithoutSearch() {
  const topic = els.topicSelect.value;
  if (topic === "marked") return state.allQuestions.filter((question) => state.marked[question.id]);
  if (topic !== "all") return state.allQuestions.filter((question) => question.source === topic);
  return state.allQuestions;
}

function render() {
  const total = state.visibleQuestions.length;
  els.questionCount.textContent = `${state.allQuestions.length} câu hỏi trong 4 file`;
  els.emptyState.hidden = total !== 0;
  els.questionCard.hidden = total === 0 || !els.resultCard.hidden;

  if (!total) {
    updateProgress();
    return;
  }

  const question = currentQuestion();
  const saved = state.answers[question.id];
  state.selected = saved?.selected ?? state.selected;
  state.checked = Boolean(saved?.checked);

  els.questionBadge.textContent = `${question.sourceLabel} - Câu ${question.number}${question.titleTail ? ` ${question.titleTail}` : ""}`;
  els.sourceLabel.textContent = question.source;
  renderSharedContext(question);
  els.questionText.innerHTML = markdownToHtml(question.question);
  els.markBtn.classList.toggle("marked", Boolean(state.marked[question.id]));
  els.markBtn.textContent = state.marked[question.id] ? "Bỏ đánh dấu" : "Đánh dấu";

  els.optionsList.innerHTML = question.options.map((option) => {
    const selected = state.selected === option.key;
    const correctness = state.checked
      ? option.key === question.answer
        ? " correct"
        : selected
          ? " wrong"
          : ""
      : "";
    return `
      <button class="option${selected ? " selected" : ""}${correctness}" type="button" data-key="${option.key}">
        <span class="option-key">${option.key}</span>
        <span class="markdown">${markdownToHtml(option.text)}</span>
      </button>
    `;
  }).join("");

  els.optionsList.querySelectorAll(".option").forEach((button) => {
    button.addEventListener("click", () => selectOption(button.dataset.key));
  });

  if (state.checked) {
    revealAnswer(state.answers[question.id]?.isCorrect ?? false);
  } else {
    els.feedbackBox.hidden = true;
  }

  updateProgress();
}

function renderSharedContext(question) {
  if (!question.sharedContext) {
    els.sharedContextBox.hidden = true;
    els.sharedContextText.innerHTML = "";
    return;
  }

  els.sharedContextBox.hidden = false;
  els.sharedContextBox.open = true;
  els.sharedContextRange.textContent = question.sharedContext.label;
  els.sharedContextText.innerHTML = markdownToHtml(question.sharedContext.text);
}

function selectOption(key) {
  state.selected = key;
  state.checked = false;
  const question = currentQuestion();
  state.answers[question.id] = {
    selected: key,
    checked: false,
    isCorrect: false,
  };
  saveJson("ontap.answers", state.answers);
  render();
}

function checkAnswer() {
  const question = currentQuestion();
  if (!question || !state.selected) return;
  const isCorrect = state.selected === question.answer;
  state.checked = true;
  state.answers[question.id] = {
    selected: state.selected,
    checked: true,
    isCorrect,
  };
  saveJson("ontap.answers", state.answers);
  updateStats();
  revealAnswer(isCorrect);
  renderOptionsOnly();

  if (state.mode === "test" && allTestQuestionsChecked()) {
    showResult();
  }
}

function revealAnswer(isCorrect) {
  const question = currentQuestion();
  if (!question) return;
  els.feedbackBox.hidden = false;
  els.feedbackBox.className = `feedback ${isCorrect ? "ok" : "bad"}`;
  els.feedbackBox.innerHTML = `
    <strong>${isCorrect ? "Đúng" : `Đáp án đúng: ${question.answer}`}</strong>
    ${question.explanation ? `<div class="markdown">${markdownToHtml(question.explanation)}</div>` : ""}
  `;
}

function renderOptionsOnly() {
  const question = currentQuestion();
  els.optionsList.querySelectorAll(".option").forEach((button) => {
    const key = button.dataset.key;
    button.classList.toggle("selected", key === state.selected);
    button.classList.toggle("correct", key === question.answer);
    button.classList.toggle("wrong", key === state.selected && key !== question.answer);
  });
}

function move(direction) {
  if (!state.visibleQuestions.length) return;
  state.index = clamp(state.index + direction, 0, state.visibleQuestions.length - 1);
  resetQuestionState();
  render();
}

function shuffleCurrentList() {
  state.visibleQuestions = shuffle([...state.visibleQuestions]);
  state.index = 0;
  resetQuestionState();
  render();
}

function toggleMark() {
  const question = currentQuestion();
  if (!question) return;
  if (state.marked[question.id]) {
    delete state.marked[question.id];
  } else {
    state.marked[question.id] = true;
  }
  saveJson("ontap.marked", state.marked);
  updateStats();
  if (els.topicSelect.value === "marked") applyFilters();
  else render();
}

function showResult() {
  const checked = state.testQuestions.map((question) => ({
    question,
    answer: state.answers[question.id],
  }));
  const correct = checked.filter((item) => item.answer?.isCorrect).length;
  const total = checked.length;
  els.questionCard.hidden = true;
  els.resultCard.hidden = false;
  els.resultSummary.textContent = `Bạn đúng ${correct}/${total} câu (${Math.round((correct / total) * 100)}%).`;
  els.resultBreakdown.innerHTML = checked.map((item) => `
    <div class="result-row">
      <span>${item.question.sourceLabel} - Câu ${item.question.number}</span>
      <strong>${item.answer?.isCorrect ? "Đúng" : `Sai, đáp án ${item.question.answer}`}</strong>
    </div>
  `).join("");
}

function reviewWrongAnswers() {
  state.visibleQuestions = state.testQuestions.filter((question) => !state.answers[question.id]?.isCorrect);
  state.index = 0;
  els.resultCard.hidden = true;
  resetQuestionState();
  render();
}

function allTestQuestionsChecked() {
  return state.testQuestions.length > 0 &&
    state.testQuestions.every((question) => state.answers[question.id]?.checked);
}

function currentQuestion() {
  return state.visibleQuestions[state.index];
}

function resetQuestionState() {
  state.selected = null;
  state.checked = false;
}

function updateProgress() {
  const total = state.visibleQuestions.length;
  const current = total ? state.index + 1 : 0;
  els.positionLabel.textContent = `${current} / ${total}`;
  els.progressBar.style.width = total ? `${(current / total) * 100}%` : "0%";
  els.prevBtn.disabled = current <= 1;
  els.nextBtn.disabled = current >= total;
}

function updateStats() {
  const answers = Object.values(state.answers);
  els.correctStat.textContent = answers.filter((item) => item.checked && item.isCorrect).length;
  els.wrongStat.textContent = answers.filter((item) => item.checked && !item.isCorrect).length;
  els.markedStat.textContent = Object.keys(state.marked).length;
}

function markdownToHtml(markdown) {
  if (!markdown) return "";
  const codeBlocks = [];
  let safe = escapeHtml(markdown).replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/gi, (_, lang, code) => {
    const token = `@@CODE${codeBlocks.length}@@`;
    codeBlocks.push(`<pre><code data-lang="${lang}">${code}</code></pre>`);
    return token;
  });

  safe = safe
    .replace(/^###\s+(.+)$/gm, "<h3>$1</h3>")
    .replace(/^##\s+(.+)$/gm, "<h2>$1</h2>")
    .replace(/^>\s?(.+)$/gm, "<blockquote>$1</blockquote>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

  safe = safe
    .split(/\n{2,}/)
    .map((block) => {
      if (/^<h[23]|^<pre|^<blockquote|^@@CODE\d+@@$/.test(block.trim())) return block;
      return `<p>${block.replace(/\n/g, "<br>")}</p>`;
    })
    .join("");

  codeBlocks.forEach((block, index) => {
    safe = safe.replace(`@@CODE${index}@@`, block);
  });

  return safe;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [items[index], items[other]] = [items[other], items[index]];
  }
  return items;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function debounce(fn, delay) {
  let timer = 0;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
