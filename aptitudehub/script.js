/* ==========================================================
   AptitudeHub — data + app logic
   - Topic-wise practice with an Easy/Medium/Hard difficulty filter
   - Company-based curated practice sets (randomized each attempt)
   - Mock Test: fully randomized OR scoped to a single chosen topic
========================================================== */

const TOPICS = [
  {
    id: "quant",
    name: "Quantitative Aptitude",
    icon: "📊",
    desc: "Numbers, arithmetic and applied maths — grouped by the exact skill each subtopic tests.",
    subtopics: [
      {
        id: "percentages", name: "Percentages",
        questions: [
          { text: "If 40% of a number is 240, what is the number?", options: ["480", "600", "560", "520"], correct: 1, difficulty: "easy", explanation: "40% of x = 240 → x = 240 / 0.4 = 600." },
          { text: "A price is increased by 20% and then decreased by 20%. Net change in price is:", options: ["No change", "4% decrease", "4% increase", "2% decrease"], correct: 1, difficulty: "medium", explanation: "Net change = -(20²)/100 = -4%, i.e. a 4% decrease." },
          { text: "In an exam, 65% of 400 students passed. How many failed?", options: ["140", "130", "150", "160"], correct: 0, difficulty: "easy", explanation: "35% of 400 failed = 0.35 × 400 = 140." },
          { text: "What percentage of 250 is 90?", options: ["32%", "36%", "40%", "38%"], correct: 1, difficulty: "easy", explanation: "(90/250) × 100 = 36%." },
          { text: "A number is decreased by 25% and then increased by 25%. The net result is a:", options: ["6.25% decrease", "No change", "6.25% increase", "12.5% decrease"], correct: 0, difficulty: "hard", explanation: "Net change = -(25²)/100 = -6.25%." }
        ]
      },
      {
        id: "profit-loss", name: "Profit & Loss",
        questions: [
          { text: "A shopkeeper buys an item for ₹800 and sells it for ₹960. What is the profit percentage?", options: ["15%", "18%", "20%", "22%"], correct: 2, difficulty: "easy", explanation: "Profit = 160, %profit = (160/800)×100 = 20%." },
          { text: "An article marked at ₹1200 is sold at a discount of 15%. What is the selling price?", options: ["₹1020", "₹1050", "₹1080", "₹1000"], correct: 0, difficulty: "easy", explanation: "SP = 1200 - 15% of 1200 = 1200 - 180 = 1020." },
          { text: "By selling an item for ₹450, a shopkeeper incurs a loss of 10%. What was the cost price?", options: ["₹480", "₹495", "₹500", "₹510"], correct: 2, difficulty: "medium", explanation: "SP = 0.9 × CP → CP = 450/0.9 = 500." },
          { text: "If cost price is ₹640 and profit is 25%, find the selling price.", options: ["₹760", "₹780", "₹800", "₹820"], correct: 2, difficulty: "easy", explanation: "SP = CP × 1.25 = 640 × 1.25 = 800." },
          { text: "A trader marks goods 40% above cost price and gives a 10% discount. His profit % is:", options: ["24%", "26%", "28%", "30%"], correct: 1, difficulty: "hard", explanation: "SP = 1.4 × 0.9 × CP = 1.26 CP → 26% profit." }
        ]
      },
      {
        id: "time-work", name: "Time & Work",
        questions: [
          { text: "A can do a job in 10 days and B can do it in 15 days. Working together, how many days will they take?", options: ["5", "6", "7", "8"], correct: 1, difficulty: "medium", explanation: "Combined rate = 1/10+1/15 = 1/6 → 6 days." },
          { text: "If 6 workers can finish a wall in 12 days, how many days will 8 workers take?", options: ["8", "9", "10", "11"], correct: 1, difficulty: "medium", explanation: "Work = 6×12=72 worker-days; 72/8 = 9 days." },
          { text: "A alone can do a piece of work in 20 days. He works for 5 days and leaves. What fraction of work remains?", options: ["1/4", "3/4", "1/5", "4/5"], correct: 1, difficulty: "easy", explanation: "In 5 days he does 5/20 = 1/4; remaining = 3/4." },
          { text: "A and B together can finish a task in 8 days. A alone can finish it in 20 days. In how many days can B alone finish it?", options: ["12.5", "13.3", "14.2", "11.4"], correct: 1, difficulty: "hard", explanation: "1/B = 1/8 - 1/20 = 3/40 → B = 13.3 days." }
        ]
      },
      {
        id: "time-speed-distance", name: "Time, Speed & Distance",
        questions: [
          { text: "A car covers 180 km in 3 hours. What is its speed?", options: ["50 km/h", "55 km/h", "60 km/h", "65 km/h"], correct: 2, difficulty: "easy", explanation: "Speed = distance/time = 180/3 = 60 km/h." },
          { text: "A train 200 m long crosses a pole in 10 seconds. Find its speed in km/h.", options: ["60", "68", "72", "75"], correct: 2, difficulty: "medium", explanation: "Speed = 200/10 = 20 m/s = 20×18/5 = 72 km/h." },
          { text: "Two trains start toward each other from stations 300 km apart at 60 km/h and 90 km/h. When do they meet?", options: ["1.5 hrs", "2 hrs", "2.5 hrs", "3 hrs"], correct: 1, difficulty: "hard", explanation: "Relative speed = 150 km/h; time = 300/150 = 2 hrs." },
          { text: "If a man walks at 5 km/h instead of 4 km/h, he covers 6 km more in the same time. Distance actually travelled is:", options: ["18 km", "20 km", "24 km", "30 km"], correct: 2, difficulty: "hard", explanation: "Let time = t. 5t - 4t = 6 → t=6; distance = 4×6 = 24 km." }
        ]
      }
    ]
  },
  {
    id: "logical",
    name: "Logical Reasoning",
    icon: "🧩",
    desc: "Patterns, sequences and deduction — practice untimed or bring it into the mock test.",
    subtopics: [
      {
        id: "series", name: "Number & Letter Series",
        questions: [
          { text: "Find the next term: 3, 7, 15, 31, ?", options: ["47", "63", "59", "55"], correct: 1, difficulty: "medium", explanation: "Each term = previous×2 + 1: 31×2+1 = 63." },
          { text: "Find the missing letter: B, D, G, K, ?", options: ["N", "O", "P", "M"], correct: 2, difficulty: "hard", explanation: "Gaps increase by 1 (2,3,4,5): K + 5 = P." },
          { text: "Find the next number: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "46"], correct: 1, difficulty: "medium", explanation: "Differences are 4,6,8,10,12 → 30+12 = 42." },
          { text: "Find the odd one out: 4, 9, 16, 25, 30", options: ["9", "16", "25", "30"], correct: 3, difficulty: "easy", explanation: "4,9,16,25 are perfect squares; 30 is not." }
        ]
      },
      {
        id: "blood-relations", name: "Blood Relations",
        questions: [
          { text: "Pointing to a photo, Ravi said, 'She is the daughter of my grandfather's only son.' How is she related to Ravi?", options: ["Sister", "Cousin", "Mother", "Aunt"], correct: 0, difficulty: "medium", explanation: "Grandfather's only son is Ravi's father, so his daughter is Ravi's sister." },
          { text: "A is B's brother. C is B's mother. D is C's father. How is A related to D?", options: ["Grandson", "Son", "Nephew", "Brother"], correct: 0, difficulty: "medium", explanation: "D is C's father, C is A's mother, so D is A's grandfather → A is D's grandson." },
          { text: "If P is the son of Q, and Q is the sister of R, how is P related to R?", options: ["Nephew", "Son", "Brother", "Cousin"], correct: 0, difficulty: "easy", explanation: "Q is R's sister, P is Q's son, so P is R's nephew." }
        ]
      }
    ]
  },
  {
    id: "verbal",
    name: "Verbal Ability",
    icon: "📝",
    desc: "Grammar, vocabulary and reading comprehension for placement and competitive exams.",
    subtopics: [
      {
        id: "synonyms-antonyms", name: "Synonyms & Antonyms",
        questions: [
          { text: "Choose the synonym of 'Meticulous':", options: ["Careless", "Precise", "Hasty", "Vague"], correct: 1, difficulty: "easy", explanation: "Meticulous means showing great attention to detail — closest to 'precise'." },
          { text: "Choose the antonym of 'Benevolent':", options: ["Kind", "Generous", "Malicious", "Gentle"], correct: 2, difficulty: "easy", explanation: "Benevolent means kind/generous; its opposite is malicious." },
          { text: "Choose the synonym of 'Ephemeral':", options: ["Permanent", "Transient", "Eternal", "Solid"], correct: 1, difficulty: "medium", explanation: "Ephemeral means lasting a very short time, i.e. transient." },
          { text: "Choose the antonym of 'Verbose':", options: ["Wordy", "Concise", "Lengthy", "Talkative"], correct: 1, difficulty: "medium", explanation: "Verbose means using more words than needed; opposite is concise." }
        ]
      },
      {
        id: "sentence-correction", name: "Sentence Correction",
        questions: [
          { text: "Choose the grammatically correct sentence:", options: ["Neither of the boys have finished.", "Neither of the boys has finished.", "Neither of the boy has finished.", "Neither of the boys finish."], correct: 1, difficulty: "medium", explanation: "'Neither' takes a singular verb — 'has finished' is correct." },
          { text: "Identify the correct sentence:", options: ["She don't like coffee.", "She doesn't likes coffee.", "She doesn't like coffee.", "She not like coffee."], correct: 2, difficulty: "easy", explanation: "Third person singular negative needs 'doesn't + base verb': 'doesn't like'." },
          { text: "Choose the correctly punctuated sentence:", options: ["Its a great day, isn't it?", "It's a great day, isn't it?", "Its a great day, isnt it?", "It's a great day isnt it?"], correct: 1, difficulty: "easy", explanation: "'It's' (it is) with correctly punctuated 'isn't' is right." }
        ]
      }
    ]
  },
  {
    id: "data-interp",
    name: "Data Interpretation",
    icon: "📈",
    desc: "Reading tables, charts and graphs quickly and accurately under time pressure.",
    subtopics: [
      {
        id: "tables-charts", name: "Tables & Bar Charts",
        questions: [
          { text: "A bar chart shows sales of 120, 150, 90 and 140 units over four months. What is the average monthly sale?", options: ["115", "120", "125", "130"], correct: 2, difficulty: "medium", explanation: "Average = (120+150+90+140)/4 = 500/4 = 125." },
          { text: "In a pie chart, a category takes up 90° of the 360° circle. What percentage does it represent?", options: ["20%", "25%", "30%", "15%"], correct: 1, difficulty: "easy", explanation: "90/360 × 100 = 25%." },
          { text: "A table shows profits of ₹20k, ₹35k and ₹45k across three quarters. What is the total profit?", options: ["₹90k", "₹95k", "₹100k", "₹105k"], correct: 2, difficulty: "easy", explanation: "20+35+45 = 100 (in thousands)." }
        ]
      }
    ]
  }
];

/* ---------------- Companies (placement-drive curated sets) ---------------- */
const COMPANIES = [
  { id: "tcs", name: "TCS NQT", color: "#4C6FFF", topics: ["quant", "logical", "verbal"], count: 8,
    desc: "Mirrors the NQT foundation section: percentages and time-work heavy, with a light reasoning and verbal mix." },
  { id: "infosys", name: "Infosys", color: "#0B5FFF", topics: ["quant", "logical"], count: 8,
    desc: "Quant and logical reasoning dominate — series, blood relations and profit-loss come up often." },
  { id: "wipro", name: "Wipro", color: "#8A2BE2", topics: ["quant", "verbal", "data-interp"], count: 8,
    desc: "A balanced mix of quantitative aptitude, verbal ability and data interpretation questions." },
  { id: "accenture", name: "Accenture", color: "#7F1AE0", topics: ["quant", "logical", "data-interp"], count: 8,
    desc: "Leans on data interpretation and logical reasoning alongside core quantitative aptitude." },
  { id: "capgemini", name: "Capgemini", color: "#0090FF", topics: ["quant", "verbal"], count: 6,
    desc: "Quantitative aptitude paired with sentence correction and vocabulary-based verbal questions." },
  { id: "cognizant", name: "Cognizant", color: "#1F8A5F", topics: ["logical", "verbal", "data-interp"], count: 6,
    desc: "Reasoning-first paper with verbal ability and data interpretation rounding out the set." }
];
function getCompany(id){ return COMPANIES.find(c => c.id === id); }
function initials(name){ return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(); }

/* ---------------- Derived indices ---------------- */
function getTopic(id){ return TOPICS.find(t => t.id === id); }
function getSubtopic(topicId, subId){ return getTopic(topicId)?.subtopics.find(s => s.id === subId); }

function allQuestionsFlat(){
  const out = [];
  TOPICS.forEach(t => t.subtopics.forEach(s => s.questions.forEach(q => {
    out.push({ ...q, topicId: t.id, subId: s.id, topicName: t.name, subtopicName: s.name });
  })));
  return out;
}

/* ---------------- View routing ---------------- */
const views = document.querySelectorAll(".view");
function showView(id){
  views.forEach(v => v.classList.remove("show"));
  document.getElementById("view-" + id).classList.add("show");
  document.querySelectorAll(".nav-link").forEach(n => n.classList.remove("active"));
  const navMatch = document.querySelector(`.nav-link[data-nav="${id}"]`);
  if (navMatch) navMatch.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}
document.addEventListener("click", e => {
  const el = e.target.closest("[data-nav]");
  if (!el) return;
  e.preventDefault();
  const target = el.dataset.nav;
  if (target === "mock-intro") showView("mock-intro");
  else showView(target);
});

/* ---------------- Home: topic grid + stats ---------------- */
function topicCardHTML(t){
  return `<div class="card card-clickable topic-card" data-open-topic="${t.id}">
    <div class="icon">${t.icon}</div>
    <h3>${t.name}</h3>
    <p>${t.subtopics.length} subtopics</p>
  </div>`;
}
function renderHome(){
  document.getElementById("home-topic-grid").innerHTML = TOPICS.map(topicCardHTML).join("");
  const totalQ = allQuestionsFlat().length;
  const totalSub = TOPICS.reduce((a, t) => a + t.subtopics.length, 0);
  document.getElementById("stat-questions").textContent = totalQ;
  document.getElementById("stat-topics").textContent = TOPICS.length;
  document.getElementById("stat-subtopics").textContent = totalSub;
}
function renderTopicsGrid(){
  document.getElementById("topics-grid").innerHTML = TOPICS.map(topicCardHTML).join("");
}
document.addEventListener("click", e => {
  const el = e.target.closest("[data-open-topic]");
  if (!el) return;
  openTopicDetail(el.dataset.openTopic);
});

/* ---------------- Companies grid ---------------- */
function companyCardHTML(c){
  const topicNames = c.topics.map(id => getTopic(id).name.split(" ")[0]).join(" · ");
  return `<div class="card card-clickable company-card" data-open-company="${c.id}">
    <div class="company-badge" style="background:${c.color};">${initials(c.name)}</div>
    <h3>${c.name}</h3>
    <p>${c.count} questions · ${topicNames}</p>
  </div>`;
}
function renderCompanyGrids(){
  document.getElementById("home-company-grid").innerHTML = COMPANIES.slice(0, 4).map(companyCardHTML).join("");
  document.getElementById("companies-grid").innerHTML = COMPANIES.map(companyCardHTML).join("");
}
document.addEventListener("click", e => {
  const el = e.target.closest("[data-open-company]");
  if (!el) return;
  openCompanyDetail(el.dataset.openCompany);
});

function openCompanyDetail(companyId){
  const c = getCompany(companyId);
  if (!c) return;
  document.getElementById("company-detail-badge").textContent = initials(c.name);
  document.getElementById("company-detail-badge").style.background = c.color;
  document.getElementById("company-detail-name").textContent = c.name + " — practice set";
  document.getElementById("company-detail-desc").textContent = c.desc;
  document.getElementById("company-detail-tags").innerHTML = c.topics.map(id =>
    `<span class="company-tag">${getTopic(id).name}</span>`).join("");
  document.getElementById("company-detail-count").textContent = `${c.count} randomized questions · reshuffled every attempt`;
  document.getElementById("company-detail-start").onclick = () => startCompanyPractice(c);
  showView("company-detail");
}

function startCompanyPractice(company){
  const pool = shuffle(allQuestionsFlat().filter(q => company.topics.includes(q.topicId)));
  const selected = pool.slice(0, Math.min(company.count, pool.length));
  startPracticeSet({
    topicLabel: `${company.name} practice set`,
    subLabel: `${selected.length} questions · randomized`,
    questions: selected,
    onRetry: () => startCompanyPractice(company)
  });
}

/* ---------------- Topic detail: subtopics + difficulty filter ---------------- */
let currentTopicDetailId = null;
let currentDifficultyFilter = "all";

function openTopicDetail(topicId){
  const t = getTopic(topicId);
  if (!t) return;
  currentTopicDetailId = topicId;
  currentDifficultyFilter = "all";
  document.querySelectorAll("#difficulty-filter-row .pill").forEach(p =>
    p.classList.toggle("selected", p.dataset.diff === "all"));
  document.getElementById("topic-detail-title").textContent = t.name;
  document.getElementById("topic-detail-desc").textContent = t.desc;
  document.getElementById("topic-detail-name").textContent = t.name;
  renderSubtopicGrid();
  showView("topic-detail");
}

function renderSubtopicGrid(){
  const t = getTopic(currentTopicDetailId);
  const filter = currentDifficultyFilter;
  document.getElementById("subtopic-grid").innerHTML = t.subtopics.map(s => {
    const filtered = filter === "all" ? s.questions : s.questions.filter(q => q.difficulty === filter);
    const diffs = [...new Set(s.questions.map(q => q.difficulty))];
    const disabled = filtered.length === 0;
    return `<div class="card ${disabled ? "" : "card-clickable"} subtopic-card" ${disabled ? "" : `data-open-sub="${t.id}::${s.id}"`} style="${disabled ? "opacity:0.45;" : ""}">
      <span class="q-diff ${diffs[0]}">${diffs.join(" / ").toUpperCase()}</span>
      <h3 style="margin-top:12px;">${s.name}</h3>
      <p class="section-sub" style="margin:0;">${filtered.length} ${filter === "all" ? "" : filter + " "}question${filtered.length === 1 ? "" : "s"} on ${s.name.toLowerCase()}</p>
      <div class="meta"><span class="pill">${disabled ? "No questions at this level" : "Start practice →"}</span></div>
    </div>`;
  }).join("");
}

document.getElementById("difficulty-filter-row").addEventListener("click", e => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  currentDifficultyFilter = btn.dataset.diff;
  document.querySelectorAll("#difficulty-filter-row .pill").forEach(p => p.classList.remove("selected"));
  btn.classList.add("selected");
  renderSubtopicGrid();
});

document.addEventListener("click", e => {
  const el = e.target.closest("[data-open-sub]");
  if (!el) return;
  const [topicId, subId] = el.dataset.openSub.split("::");
  startPracticeSubtopic(topicId, subId, currentDifficultyFilter);
});

/* ---------------- Practice flow (untimed) — shared by subtopics, difficulty filters, and companies ---------------- */
let practiceState = null;

function startPracticeSubtopic(topicId, subId, difficulty){
  const topic = getTopic(topicId);
  const sub = getSubtopic(topicId, subId);
  if (!sub) return;
  const questions = (!difficulty || difficulty === "all")
    ? sub.questions
    : sub.questions.filter(q => q.difficulty === difficulty);
  const label = difficulty && difficulty !== "all" ? ` (${difficulty})` : "";
  startPracticeSet({
    topicLabel: topic.name,
    subLabel: sub.name + label,
    questions,
    onRetry: () => startPracticeSubtopic(topicId, subId, difficulty)
  });
}

function startPracticeSet({ topicLabel, subLabel, questions, onRetry }){
  practiceState = {
    topicLabel, subLabel,
    questions,
    index: 0,
    answers: [], // {selected, correct, skipped}
    onRetry
  };
  document.getElementById("practice-topic-label").textContent = topicLabel;
  document.getElementById("practice-subtopic-label").textContent = subLabel;
  renderPracticeQuestion();
  showView("practice");
}

function renderPracticeQuestion(){
  const st = practiceState;
  const q = st.questions[st.index];
  document.getElementById("practice-progress").style.width = `${(st.index / st.questions.length) * 100}%`;
  document.getElementById("practice-q-count").textContent = `Question ${st.index + 1} of ${st.questions.length}`;
  const diffEl = document.getElementById("practice-q-diff");
  diffEl.textContent = q.difficulty.toUpperCase();
  diffEl.className = `q-diff ${q.difficulty}`;
  document.getElementById("practice-q-text").textContent = q.text;
  document.getElementById("practice-status").textContent = "Select an answer";
  const explEl = document.getElementById("practice-explanation");
  explEl.classList.remove("show");
  explEl.textContent = "";
  const nextBtn = document.getElementById("practice-next");
  nextBtn.disabled = true;
  nextBtn.textContent = st.index === st.questions.length - 1 ? "Finish" : "Next question";

  const optWrap = document.getElementById("practice-options");
  optWrap.innerHTML = q.options.map((opt, i) => `
    <button class="option" data-i="${i}">
      <span class="key">${String.fromCharCode(65 + i)}</span> ${opt}
    </button>`).join("");
}

document.getElementById("practice-options").addEventListener("click", e => {
  const btn = e.target.closest(".option");
  if (!btn || btn.classList.contains("locked")) return;
  const st = practiceState;
  const q = st.questions[st.index];
  const chosen = parseInt(btn.dataset.i, 10);
  const isCorrect = chosen === q.correct;
  document.querySelectorAll("#practice-options .option").forEach((o, i) => {
    o.classList.add("locked");
    if (i === q.correct) o.classList.add("correct");
    if (i === chosen && !isCorrect) o.classList.add("wrong");
  });
  const explEl = document.getElementById("practice-explanation");
  explEl.textContent = q.explanation;
  explEl.classList.add("show");
  document.getElementById("practice-status").textContent = isCorrect ? "Correct!" : "Not quite — see the explanation";
  document.getElementById("practice-next").disabled = false;
  st.answers[st.index] = { selected: chosen, correct: isCorrect, skipped: false };
});

document.getElementById("practice-next").addEventListener("click", () => {
  const st = practiceState;
  if (st.index < st.questions.length - 1) {
    st.index++;
    renderPracticeQuestion();
  } else {
    document.getElementById("practice-progress").style.width = "100%";
    finishSession({
      kind: "PRACTICE RESULT",
      topicLabel: `${st.topicLabel} · ${st.subLabel}`,
      questions: st.questions,
      answers: st.answers,
      timeUsedLabel: "—",
      onRetry: st.onRetry
    });
  }
});

/* ---------------- Mock test (randomized across topics) ---------------- */
const MOCK_QUESTION_COUNT = 10;
const MOCK_TIME_SECONDS = 10 * 60;
let mockState = null;
let mockTimerHandle = null;

function shuffle(arr){
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function populateMockTopicSelect(){
  const sel = document.getElementById("mock-topic-select");
  TOPICS.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = t.name + " only (randomized)";
    sel.appendChild(opt);
  });
  updateMockInstructionCount();
}
function mockPoolForSelection(){
  const val = document.getElementById("mock-topic-select").value;
  const flat = allQuestionsFlat();
  return val === "all" ? flat : flat.filter(q => q.topicId === val);
}
function updateMockInstructionCount(){
  const pool = mockPoolForSelection();
  const n = Math.min(MOCK_QUESTION_COUNT, pool.length);
  document.getElementById("mock-instr-count").textContent = `${n} question${n === 1 ? "" : "s"}`;
}
document.getElementById("mock-topic-select").addEventListener("change", updateMockInstructionCount);

let currentCandidate = null;

document.getElementById("mock-begin-btn").addEventListener("click", () => {
  const name = document.getElementById("cand-name").value.trim();
  const email = document.getElementById("cand-email").value.trim();
  const division = document.getElementById("cand-division").value.trim();
  const roll = document.getElementById("cand-roll").value.trim();
  const errEl = document.getElementById("cand-error");

  if (!name || !email || !division || !roll) {
    errEl.style.display = "block";
    return;
  }
  errEl.style.display = "none";

  if (!document.getElementById("mock-ack").checked) {
    document.getElementById("mock-ack").parentElement.style.color = "var(--danger)";
    return;
  }
  currentCandidate = { name, email, division, roll };
  startMockTest();
});
document.querySelectorAll('[data-action="start-mock"]').forEach(b => b.addEventListener("click", () => showView("mock-intro")));

function startMockTest(){
  const pool = shuffle(mockPoolForSelection());
  const selected = pool.slice(0, Math.min(MOCK_QUESTION_COUNT, pool.length));
  mockState = {
    questions: selected,
    index: 0,
    answers: new Array(selected.length).fill(null), // {selected, correct, skipped}
    secondsLeft: MOCK_TIME_SECONDS,
    startedAt: Date.now(),
    candidate: currentCandidate
  };
  document.getElementById("exam-total-count").textContent = selected.length;
  document.getElementById("exam-candidate-name").textContent =
    currentCandidate ? `${currentCandidate.name} · ${currentCandidate.roll}` : "MOCK TEST";
  renderExamNavGrid();
  renderExamQuestion();
  startMockTimer();
  showView("mock-exam");
}

function startMockTimer(){
  clearInterval(mockTimerHandle);
  updateTimerDisplay();
  mockTimerHandle = setInterval(() => {
    mockState.secondsLeft--;
    updateTimerDisplay();
    if (mockState.secondsLeft <= 0) {
      clearInterval(mockTimerHandle);
      submitMockTest();
    }
  }, 1000);
}
function updateTimerDisplay(){
  const s = mockState.secondsLeft;
  const m = Math.floor(s / 60), sec = s % 60;
  const el = document.getElementById("exam-timer");
  el.textContent = `${m}:${sec.toString().padStart(2, "0")}`;
  el.classList.toggle("low", s <= 120 && s > 30);
  el.classList.toggle("critical", s <= 30);
}

function renderExamNavGrid(){
  const grid = document.getElementById("exam-nav-grid");
  grid.innerHTML = mockState.questions.map((_, i) => {
    const a = mockState.answers[i];
    let cls = "exam-nav-dot";
    if (i === mockState.index) cls += " current";
    if (a && !a.skipped) cls += " answered";
    if (a && a.skipped) cls += " skipped";
    return `<div class="${cls}" data-go="${i}">${i + 1}</div>`;
  }).join("");
  document.getElementById("exam-answered-count").textContent =
    mockState.answers.filter(a => a && !a.skipped).length;
}
document.getElementById("exam-nav-grid").addEventListener("click", e => {
  const el = e.target.closest("[data-go]");
  if (!el) return;
  mockState.index = parseInt(el.dataset.go, 10);
  renderExamQuestion();
});

function renderExamQuestion(){
  const st = mockState;
  const q = st.questions[st.index];
  document.getElementById("exam-q-count").textContent = `Question ${st.index + 1} of ${st.questions.length}`;
  const diffEl = document.getElementById("exam-q-diff");
  diffEl.textContent = q.difficulty.toUpperCase();
  diffEl.className = `q-diff ${q.difficulty}`;
  document.getElementById("exam-q-text").textContent = q.text;

  const existing = st.answers[st.index];
  document.getElementById("exam-options").innerHTML = q.options.map((opt, i) => {
    const sel = existing && !existing.skipped && existing.selected === i ? "selected" : "";
    return `<button class="option ${sel}" data-i="${i}"><span class="key">${String.fromCharCode(65 + i)}</span> ${opt}</button>`;
  }).join("");

  document.getElementById("exam-prev").disabled = st.index === 0;
  document.getElementById("exam-next").textContent = st.index === st.questions.length - 1 ? "Finish →" : "Next →";
  renderExamNavGrid();
}

document.getElementById("exam-options").addEventListener("click", e => {
  const btn = e.target.closest(".option");
  if (!btn) return;
  const st = mockState;
  const q = st.questions[st.index];
  const chosen = parseInt(btn.dataset.i, 10);
  st.answers[st.index] = { selected: chosen, correct: chosen === q.correct, skipped: false };
  renderExamQuestion();
});
document.getElementById("exam-skip").addEventListener("click", () => {
  const st = mockState;
  if (!st.answers[st.index]) st.answers[st.index] = { selected: null, correct: false, skipped: true };
  goExamNext();
});
document.getElementById("exam-prev").addEventListener("click", () => {
  if (mockState.index > 0) { mockState.index--; renderExamQuestion(); }
});
document.getElementById("exam-next").addEventListener("click", goExamNext);
function goExamNext(){
  const st = mockState;
  if (st.index < st.questions.length - 1) { st.index++; renderExamQuestion(); }
  else submitMockTest();
}
document.getElementById("exam-submit").addEventListener("click", submitMockTest);

function submitMockTest(){
  clearInterval(mockTimerHandle);
  const st = mockState;
  st.answers = st.answers.map(a => a || { selected: null, correct: false, skipped: true });
  const elapsed = MOCK_TIME_SECONDS - st.secondsLeft;
  const mm = Math.floor(elapsed / 60), ss = elapsed % 60;
  const sel = document.getElementById("mock-topic-select");
  const scopeLabel = sel.value === "all" ? "Randomized across all topics" : `Randomized · ${getTopic(sel.value).name} only`;
  finishSession({
    kind: "MOCK TEST RESULT",
    topicLabel: scopeLabel,
    questions: st.questions,
    answers: st.answers,
    timeUsedLabel: `${mm}m ${ss}s`,
    candidate: st.candidate,
    onRetry: startMockTest
  });
}

/* ---------------- Results (shared by practice + mock) ---------------- */
let lastRetryFn = null;
let lastSessionData = null;

function topicWiseBreakdown(questions, answers){
  const byTopic = {};
  questions.forEach((q, i) => {
    const key = q.topicName || "General";
    if (!byTopic[key]) byTopic[key] = { correct: 0, wrong: 0, skipped: 0, total: 0 };
    const a = answers[i] || { skipped: true };
    byTopic[key].total++;
    if (a.skipped) byTopic[key].skipped++;
    else if (a.correct) byTopic[key].correct++;
    else byTopic[key].wrong++;
  });
  return byTopic;
}

function renderTopicBreakdown(questions, answers){
  const byTopic = topicWiseBreakdown(questions, answers);
  const rows = Object.entries(byTopic).map(([name, s]) => {
    const pc = (s.correct / s.total) * 100, pw = (s.wrong / s.total) * 100, ps = (s.skipped / s.total) * 100;
    return `<div class="breakdown-row">
      <div class="breakdown-row-top">
        <h3>${name}</h3>
        <span class="counts">${s.correct} correct · ${s.wrong} wrong · ${s.skipped} skipped &nbsp;/&nbsp; ${s.total}</span>
      </div>
      <div class="breakdown-bar">
        <div class="seg-correct" style="width:${pc}%"></div>
        <div class="seg-wrong" style="width:${pw}%"></div>
        <div class="seg-skipped" style="width:${ps}%"></div>
      </div>
    </div>`;
  }).join("");
  document.getElementById("result-topic-breakdown").innerHTML = rows;
  return byTopic;
}

function finishSession({ kind, topicLabel, questions, answers, timeUsedLabel, onRetry, candidate }){
  lastRetryFn = onRetry;
  const total = questions.length;
  const correct = answers.filter(a => a && a.correct).length;
  const wrong = answers.filter(a => a && !a.correct && !a.skipped).length;
  const skipped = answers.filter(a => !a || a.skipped).length;
  const pct = Math.round((correct / total) * 100);

  document.getElementById("result-kind").textContent = `${kind} · ${topicLabel}`;
  const candEl = document.getElementById("result-candidate");
  if (candidate) {
    candEl.textContent = `${candidate.name} · ${candidate.roll} · ${candidate.division} · ${candidate.email}`;
    candEl.style.display = "block";
  } else {
    candEl.style.display = "none";
  }
  document.getElementById("result-pct").textContent = `${pct}%`;
  document.getElementById("result-correct").textContent = correct;
  document.getElementById("result-wrong").textContent = wrong;
  document.getElementById("result-skipped").textContent = skipped;
  document.getElementById("result-time").textContent = timeUsedLabel;

  const byTopic = renderTopicBreakdown(questions, answers);
  lastSessionData = { kind, topicLabel, questions, answers, timeUsedLabel, total, correct, wrong, skipped, pct, byTopic, candidate };

  const isMockTest = kind === "MOCK TEST RESULT";
  const tpoCard = document.getElementById("tpo-report-card");
  tpoCard.style.display = isMockTest ? "block" : "none";

  const circumference = 2 * Math.PI * 95;
  const dial = document.getElementById("dial-fill");
  dial.style.strokeDasharray = `${circumference}`;
  dial.style.strokeDashoffset = `${circumference}`;
  requestAnimationFrame(() => {
    dial.style.strokeDashoffset = `${circumference * (1 - pct / 100)}`;
  });

  document.getElementById("result-review").innerHTML = questions.map((q, i) => {
    const a = answers[i] || { skipped: true };
    const status = a.skipped ? "skipped" : a.correct ? "correct" : "wrong";
    const label = a.skipped ? "SKIPPED" : a.correct ? "CORRECT" : "WRONG";
    const yourAnswer = a.skipped || a.selected == null ? "No answer given" : q.options[a.selected];
    return `<div class="review-item ${status}">
      <span class="rtag">${label}</span>
      <div class="rq">${i + 1}. ${q.text}</div>
      <div class="ra">Your answer: ${yourAnswer} &nbsp;·&nbsp; Correct answer: ${q.options[q.correct]}</div>
    </div>`;
  }).join("");

  showView("results");

  // Auto-send to TPO only applies to full mock tests — not subtopic or company practice.
  if (isMockTest) {
    setTimeout(sendReportToTPOAuto, 400);
  }
}
document.getElementById("result-retry").addEventListener("click", () => {
  if (lastRetryFn) lastRetryFn();
});

/* ---------------- Report: PDF download + email to TPO ---------------- */
function reportSummaryText(){
  const d = lastSessionData;
  if (!d) return "";
  const lines = [
    `AptitudeHub Report — ${d.kind}`,
    ...(d.candidate ? [
      `Candidate: ${d.candidate.name}`,
      `Roll No: ${d.candidate.roll}   Division: ${d.candidate.division}`,
      `Email: ${d.candidate.email}`
    ] : []),
    `Scope: ${d.topicLabel}`,
    `Score: ${d.pct}% (${d.correct} correct / ${d.wrong} wrong / ${d.skipped} skipped out of ${d.total})`,
    `Time used: ${d.timeUsedLabel}`,
    "",
    "Topic-wise breakdown:",
    ...Object.entries(d.byTopic).map(([name, s]) => `- ${name}: ${s.correct} correct, ${s.wrong} wrong, ${s.skipped} skipped (of ${s.total})`)
  ];
  return lines.join("\n");
}

document.getElementById("result-download-pdf").addEventListener("click", () => {
  const d = lastSessionData;
  if (!d || !window.jspdf) return;
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  let y = 20;
  doc.setFont("helvetica", "bold"); doc.setFontSize(16);
  doc.text("AptitudeHub — Result Report", 14, y); y += 8;
  doc.setFont("helvetica", "normal"); doc.setFontSize(10);
  doc.text(`${d.kind} · ${d.topicLabel}`, 14, y); y += 8;

  if (d.candidate) {
    doc.setFont("helvetica", "bold"); doc.text("Candidate details", 14, y); y += 6;
    doc.setFont("helvetica", "normal");
    doc.text(`Name: ${d.candidate.name}`, 14, y); y += 6;
    doc.text(`Roll No: ${d.candidate.roll}    Division: ${d.candidate.division}`, 14, y); y += 6;
    doc.text(`Email: ${d.candidate.email}`, 14, y); y += 10;
  }

  doc.setFontSize(12);
  doc.text(`Score: ${d.pct}%`, 14, y); y += 7;
  doc.text(`Correct: ${d.correct}   Wrong: ${d.wrong}   Skipped: ${d.skipped}   Total: ${d.total}`, 14, y); y += 7;
  doc.text(`Time used: ${d.timeUsedLabel}`, 14, y); y += 12;

  doc.setFont("helvetica", "bold"); doc.text("Topic-wise breakdown", 14, y); y += 7;
  doc.setFont("helvetica", "normal");
  Object.entries(d.byTopic).forEach(([name, s]) => {
    doc.text(`${name}: ${s.correct} correct, ${s.wrong} wrong, ${s.skipped} skipped (of ${s.total})`, 14, y);
    y += 6;
  });
  y += 6;

  doc.setFont("helvetica", "bold"); doc.text("Question-by-question review", 14, y); y += 7;
  doc.setFont("helvetica", "normal"); doc.setFontSize(10);
  d.questions.forEach((q, i) => {
    const a = d.answers[i] || { skipped: true };
    const status = a.skipped ? "SKIPPED" : a.correct ? "CORRECT" : "WRONG";
    const wrapped = doc.splitTextToSize(`${i + 1}. [${status}] ${q.text}`, 180);
    if (y + wrapped.length * 5 > 280) { doc.addPage(); y = 20; }
    doc.text(wrapped, 14, y);
    y += wrapped.length * 5 + 2;
  });

  doc.save(`aptitudehub-report-${Date.now()}.pdf`);
});

const TPO_EMAIL = "siddharth20online@gmail.com";
let tpoAutoSentForSession = null;

function sendReportToTPOAuto(){
  // Guard: only ever called for MOCK TEST RESULT sessions, and only once per result.
  if (!lastSessionData || lastSessionData.kind !== "MOCK TEST RESULT") return;
  if (tpoAutoSentForSession === lastSessionData) return; // avoid re-firing on re-renders
  tpoAutoSentForSession = lastSessionData;

  const candName = lastSessionData.candidate ? lastSessionData.candidate.name : "";
  const subject = encodeURIComponent(`AptitudeHub result${candName ? " — " + candName : ""} — ${lastSessionData.pct}% score`);
  const body = encodeURIComponent(reportSummaryText() + "\n\n(Attach the downloaded PDF report to this email before sending.)");
  window.location.href = `mailto:${TPO_EMAIL}?subject=${subject}&body=${body}`;
}

/* ---------------- Init ---------------- */
renderHome();
renderTopicsGrid();
renderCompanyGrids();
populateMockTopicSelect();
showView("home");
