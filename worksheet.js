// =========================================
//  WORKSHEET JAVASCRIPT
// =========================================

// ─── PARTICLES ───────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
});

function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#4f8ef7','#a855f7','#06b6d4','#ec4899','#10b981'];
  const count = window.innerWidth < 600 ? 10 : 20;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${color};
      box-shadow: 0 0 ${size*2}px ${color};
      animation-duration:${Math.random()*20+15}s;
      animation-delay:${Math.random()*15}s;
    `;
    container.appendChild(p);
  }
}

// ─── SCORE TRACKING ──────────────────────
const scores = { A: 0, B: 0, total: 0 };
const maxScores = { A: 20, B: 15 };

function updateSectionScore(section, correct) {
  if (correct) scores[section]++;
  const el = document.getElementById(`score${section}`);
  if (el) el.textContent = `${scores[section]}/${maxScores[section]}`;
}

// ─── MCQ HANDLER ─────────────────────────
function mcq(cardId, selected, correct) {
  const card = document.getElementById(cardId);
  if (!card || card.dataset.done) return;
  card.dataset.done = '1';

  const buttons = card.querySelectorAll('.opt-btn');
  const options = ['a','b','c','d'];
  const isCorrect = selected === correct;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (options[i] === correct) btn.classList.add('correct');
    else if (options[i] === selected && !isCorrect) btn.classList.add('wrong');
  });

  card.classList.add(isCorrect ? 'correct' : 'wrong');

  const ans = document.getElementById(`${cardId}-ans`);
  if (ans) ans.classList.add('visible');

  updateSectionScore('A', isCorrect);
}

// ─── TRUE / FALSE HANDLER ────────────────
function tfAnswer(cardId, selected, correct) {
  const card = document.getElementById(cardId);
  if (!card || card.dataset.done) return;
  card.dataset.done = '1';

  const isCorrect = selected === correct;
  const buttons = card.querySelectorAll('.tf-btn');

  buttons.forEach(btn => {
    btn.disabled = true;
    const val = btn.textContent.toLowerCase() === 'true' ? 'true' : 'false';
    if (val === correct) btn.classList.add('correct');
    else if (val === selected && !isCorrect) btn.classList.add('wrong');
  });

  card.classList.add(isCorrect ? 'correct' : 'wrong');

  const ans = document.getElementById(`${cardId}-ans`);
  if (ans) ans.classList.add('visible');

  updateSectionScore('B', isCorrect);
}

// ─── FILL IN THE BLANK ───────────────────
function revealBlank(el, answer) {
  el.textContent = answer;
  el.classList.add('revealed');
  el.onclick = null;
}

// ─── MATCH THE FOLLOWING ─────────────────
let matchSelectedA = null;
let matchSelectedB = null;

function matchSelect(col, id) {
  const item = document.querySelector(`.${col}[data-id="${id}"]`);
  if (!item || item.dataset.done) return;

  if (col === 'col-a') {
    if (matchSelectedA) matchSelectedA.classList.remove('selected');
    matchSelectedA = item;
    item.classList.add('selected');
  } else {
    if (matchSelectedB) matchSelectedB.classList.remove('selected');
    matchSelectedB = item;
    item.classList.add('selected');
  }

  // Try to match if both selected
  if (matchSelectedA && matchSelectedB) {
    const idA = matchSelectedA.dataset.id;
    const idB = matchSelectedB.dataset.id;

    if (idA === idB) {
      matchSelectedA.classList.remove('selected');
      matchSelectedB.classList.remove('selected');
      matchSelectedA.classList.add('matched-ok');
      matchSelectedB.classList.add('matched-ok');
      matchSelectedA.dataset.done = '1';
      matchSelectedB.dataset.done = '1';
    } else {
      // brief flash wrong then reset
      matchSelectedA.classList.add('matched-err');
      matchSelectedB.classList.add('matched-err');
      setTimeout(() => {
        matchSelectedA && matchSelectedA.classList.remove('matched-err','selected');
        matchSelectedB && matchSelectedB.classList.remove('matched-err','selected');
        matchSelectedA = null;
        matchSelectedB = null;
      }, 700);
      return;
    }
    matchSelectedA = null;
    matchSelectedB = null;
  }
}

function revealMatchKey() {
  const key = document.getElementById('matchKey');
  if (key) key.style.display = key.style.display === 'none' ? 'grid' : 'none';
}

// ─── SHORT ANSWER TOGGLE ─────────────────
function toggleSA(btn) {
  const ans = btn.nextElementSibling;
  if (!ans) return;
  ans.classList.toggle('visible');
  btn.textContent = ans.classList.contains('visible') ? 'Hide Answer' : 'Show Model Answer';
}

// ─── FLASHCARD FLIP ──────────────────────
function flipCard(card) {
  card.classList.toggle('flipped');
}

// ─── ANSWER KEY TOGGLE ───────────────────
function toggleKey() {
  const tbl = document.getElementById('keyTable');
  if (tbl) tbl.style.display = tbl.style.display === 'none' ? 'block' : 'none';
}

// ─── CHECK ALL ───────────────────────────
function checkAll() {
  // Reveal all answers
  document.querySelectorAll('.q-answer').forEach(a => a.classList.add('visible'));
  document.querySelectorAll('.tf-ans').forEach(a => a.classList.add('visible'));

  // Auto-answer any unanswered MCQs
  document.querySelectorAll('.question-card:not([data-done])').forEach(card => {
    const opts = card.querySelectorAll('.opt-btn');
    opts.forEach(btn => btn.disabled = true);
  });

  document.querySelectorAll('.tf-card:not([data-done])').forEach(card => {
    const btns = card.querySelectorAll('.tf-btn');
    btns.forEach(btn => btn.disabled = true);
  });

  showScoreBanner();
}

function showScoreBanner() {
  const totalAnswered = scores.A + scores.B;
  const totalMax = maxScores.A + maxScores.B;
  const pct = Math.round((totalAnswered / totalMax) * 100);

  let emoji = '😊';
  let msg = '';
  if (pct >= 90) { emoji = '🏆'; msg = 'Outstanding! Excellent work!'; }
  else if (pct >= 75) { emoji = '🌟'; msg = 'Great job! Well done!'; }
  else if (pct >= 50) { emoji = '👍'; msg = 'Good effort! Keep practising!'; }
  else { emoji = '📚'; msg = 'Keep studying! You\'ll do better next time!'; }

  document.getElementById('scoreEmoji').textContent = emoji;
  document.getElementById('scoreText').textContent =
    `Your Score: ${totalAnswered}/${totalMax} (${pct}%) — ${msg}`;

  const banner = document.getElementById('scoreBanner');
  banner.style.display = 'block';
  banner.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ─── RESET ALL ───────────────────────────
function resetAll() {
  // MCQ
  document.querySelectorAll('.question-card').forEach(card => {
    delete card.dataset.done;
    card.classList.remove('correct','wrong');
    card.querySelectorAll('.opt-btn').forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('correct','wrong');
    });
    const ans = card.querySelector('.q-answer');
    if (ans) ans.classList.remove('visible');
  });

  // TF
  document.querySelectorAll('.tf-card').forEach(card => {
    delete card.dataset.done;
    card.classList.remove('correct','wrong');
    card.querySelectorAll('.tf-btn').forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('correct','wrong');
    });
    const ans = card.querySelector('.tf-ans');
    if (ans) ans.classList.remove('visible');
  });

  // Reset scores
  scores.A = 0; scores.B = 0;
  document.getElementById('scoreA').textContent = '0/20';
  document.getElementById('scoreB').textContent = '0/15';

  // Blanks
  document.querySelectorAll('.blank').forEach(b => {
    b.textContent = '______________';
    b.classList.remove('revealed');
    b.onclick = function() { revealBlank(this, this.dataset.answer || ''); };
  });

  // Match
  matchSelectedA = null; matchSelectedB = null;
  document.querySelectorAll('.match-item').forEach(item => {
    delete item.dataset.done;
    item.classList.remove('matched-ok','matched-err','selected');
  });

  // SA
  document.querySelectorAll('.sa-model-ans').forEach(a => a.classList.remove('visible'));
  document.querySelectorAll('.sa-textarea').forEach(t => t.value = '');
  document.querySelectorAll('.show-ans-btn').forEach(b => b.textContent = 'Show Model Answer');

  // Flashcards
  document.querySelectorAll('.flash-card').forEach(c => c.classList.remove('flipped'));

  // Score banner
  document.getElementById('scoreBanner').style.display = 'none';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── STORE blank answers in dataset ──────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.blank').forEach(b => {
    const original = b.textContent;
    // Store correct answer from onclick attribute
    const onclickStr = b.getAttribute('onclick') || '';
    const match = onclickStr.match(/revealBlank\(this,'([^']+)'\)/);
    if (match) b.dataset.answer = match[1];
  });
});
