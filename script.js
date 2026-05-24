// =========================================
//  AI EDUCATION WEBSITE — JAVASCRIPT
// =========================================

const TOTAL_SLIDES = 20;
let currentSlide = 1;
let isAnimating = false;

// ─── INIT ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildDots();
  createParticles();
  updateNav();
  preloadFonts();
});

// ─── SLIDE NAVIGATION ────────────────────
function changeSlide(direction) {
  const next = currentSlide + direction;
  if (next < 1 || next > TOTAL_SLIDES || isAnimating) return;
  navigateTo(next, direction);
}

function goToSlide(n) {
  if (n === currentSlide || isAnimating) return;
  navigateTo(n, n > currentSlide ? 1 : -1);
}

function navigateTo(next, direction) {
  isAnimating = true;

  const current = document.getElementById(`slide-${currentSlide}`);
  const target  = document.getElementById(`slide-${next}`);

  // Exit current
  current.classList.remove('active');
  if (direction > 0) {
    current.classList.add('exit-left');
    target.style.transform = 'translateX(60px)';
  } else {
    current.style.transform = 'translateX(-60px)';
    target.style.transform = 'translateX(-60px)';
    current.classList.add('exit-right-hidden');
    target.style.transform = 'translateX(-60px)';
  }

  // Small delay for smooth transition
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      target.style.transform = '';
      target.classList.add('active');
      currentSlide = next;
      updateNav();

      setTimeout(() => {
        current.classList.remove('exit-left', 'exit-right-hidden');
        current.style.transform = '';
        isAnimating = false;
      }, 520);
    });
  });
}

// ─── UPDATE NAV & DOTS ───────────────────
function updateNav() {
  document.getElementById('slideCounter').textContent = `${currentSlide} / ${TOTAL_SLIDES}`;
  document.getElementById('prevBtn').disabled = currentSlide === 1;
  document.getElementById('nextBtn').disabled = currentSlide === TOTAL_SLIDES;

  const pct = ((currentSlide - 1) / (TOTAL_SLIDES - 1)) * 100;
  document.getElementById('progressFill').style.width = pct + '%';

  // Update dots
  const dots = document.querySelectorAll('.dot');
  dots.forEach((d, i) => {
    d.classList.toggle('active', i + 1 === currentSlide);
  });

  // Update page title
  const titles = [
    'Introduction to AI', 'What is AI?', 'AI in Daily Life', 'History of AI',
    'Branches of AI', 'Machine Learning', 'Types of ML', 'NLP',
    'NLP in Action', 'Computer Vision', 'Self-Driving Cars', 'Robotics',
    'Amazing Robots', 'Deep Learning', 'Neural Networks', 'Expert Systems',
    'Fuzzy Logic', 'Reinforcement Learning', 'AI Ethics', 'Summary & Quiz'
  ];
  document.title = `${titles[currentSlide - 1]} | AI for Students`;
}

// ─── BUILD DOTS ─────────────────────────
function buildDots() {
  const nav = document.getElementById('dotNav');
  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 1 ? ' active' : '');
    dot.title = `Slide ${i}`;
    dot.onclick = () => goToSlide(i);
    nav.appendChild(dot);
  }
}

// ─── KEYBOARD NAVIGATION ─────────────────
document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
    case ' ':
    case 'PageDown':
      e.preventDefault();
      changeSlide(1);
      break;
    case 'ArrowLeft':
    case 'ArrowUp':
    case 'PageUp':
      e.preventDefault();
      changeSlide(-1);
      break;
    case 'Home':
      e.preventDefault();
      goToSlide(1);
      break;
    case 'End':
      e.preventDefault();
      goToSlide(TOTAL_SLIDES);
      break;
  }
});

// ─── TOUCH / SWIPE ───────────────────────
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    changeSlide(dx < 0 ? 1 : -1);
  }
}, { passive: true });

// ─── QUIZ LOGIC ──────────────────────────
const quizAnswers = { q1: 'b' };

function checkAnswer(questionId, selectedOption) {
  const correct = quizAnswers[questionId];
  const feedback = document.getElementById('quiz-feedback');
  const buttons = document.querySelectorAll(`#${questionId} .quiz-btn`);

  buttons.forEach((btn, i) => {
    const opt = String.fromCharCode(97 + i); // a, b, c...
    btn.classList.remove('correct', 'wrong');
    if (opt === correct) {
      btn.classList.add('correct');
    } else if (opt === selectedOption && selectedOption !== correct) {
      btn.classList.add('wrong');
    }
    btn.disabled = true;
  });

  if (selectedOption === correct) {
    feedback.textContent = '🎉 Correct! NLP (Natural Language Processing) helps computers understand human language!';
    feedback.style.color = '#10b981';
    launchConfetti();
  } else {
    feedback.textContent = '❌ Not quite! The correct answer is B) NLP — Natural Language Processing!';
    feedback.style.color = '#f97316';
  }
}

// ─── CONFETTI ANIMATION ──────────────────
function launchConfetti() {
  const colors = ['#4f8ef7', '#a855f7', '#06b6d4', '#10b981', '#f97316', '#ec4899'];
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.style.cssText = `
        position: fixed;
        top: -10px;
        left: ${Math.random() * 100}vw;
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        z-index: 9999;
        pointer-events: none;
        animation: confetti-fall ${Math.random() * 2 + 1.5}s linear forwards;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }, i * 30);
  }

  // Add confetti keyframes once
  if (!document.getElementById('confetti-style')) {
    const style = document.createElement('style');
    style.id = 'confetti-style';
    style.textContent = `
      @keyframes confetti-fall {
        0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(${Math.random() * 720}deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

// ─── PARTICLES ───────────────────────────
function createParticles() {
  const container = document.getElementById('particles');
  const colors = ['#4f8ef7', '#a855f7', '#06b6d4', '#ec4899', '#10b981'];
  const count = window.innerWidth < 600 ? 15 : 30;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 15;

    particle.className = 'particle';
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size * 2}px ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(particle);
  }
}

// ─── FONT PRELOAD ────────────────────────
function preloadFonts() {
  // Ensure fonts are loaded
  document.fonts.ready.then(() => {
    document.body.style.opacity = '1';
  });
}

// ─── IDLE ANIMATION: auto highlight branches on slide 5 ───
let branchInterval = null;

function setupBranchAnimation() {
  const pills = document.querySelectorAll('.branch-pill');
  let idx = 0;

  branchInterval = setInterval(() => {
    pills.forEach(p => p.style.background = '');
    if (pills[idx]) {
      pills[idx].style.background = 'linear-gradient(135deg, #4f8ef7, #a855f7)';
      pills[idx].style.borderColor = 'transparent';
      pills[idx].style.color = 'white';
    }
    idx = (idx + 1) % pills.length;
  }, 1200);
}

// Observer to run branch animation only on slide 5
const slideObserver = new MutationObserver(() => {
  const slide5 = document.getElementById('slide-5');
  if (slide5 && slide5.classList.contains('active')) {
    if (!branchInterval) setupBranchAnimation();
  } else {
    if (branchInterval) {
      clearInterval(branchInterval);
      branchInterval = null;
      // reset
      document.querySelectorAll('.branch-pill').forEach(p => {
        p.style.background = '';
        p.style.borderColor = '';
        p.style.color = '';
      });
    }
  }
});

slideObserver.observe(document.getElementById('slidesWrapper'), {
  subtree: true,
  attributeFilter: ['class']
});

// ─── SMOOTH SCROLL WITHIN SLIDE ──────────
document.getElementById('slidesWrapper').addEventListener('wheel', (e) => {
  const slide = document.getElementById(`slide-${currentSlide}`);
  const atTop    = slide.scrollTop === 0;
  const atBottom = slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 5;

  if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
    e.preventDefault();
    // Only navigate if scroll is large (deliberate)
    if (Math.abs(e.deltaY) > 50) {
      changeSlide(e.deltaY > 0 ? 1 : -1);
    }
  }
}, { passive: false });

// ─── NODE PULSE STAGGER ──────────────────
document.querySelectorAll('.h-node').forEach((node, i) => {
  node.style.animationDelay = `${i * 0.2}s`;
});
