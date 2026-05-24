// =========================================
//  TEACHABLE MACHINE PAGE — JS
// =========================================

// ─── PARTICLES ───────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initScrollSpy();
  animateDcBars();
});

function createParticles() {
  const c = document.getElementById('particles');
  if (!c) return;
  const colors = ['#4285f4','#ea4335','#fbbc04','#34a853','#a855f7','#06b6d4'];
  const n = window.innerWidth < 600 ? 12 : 25;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const col  = colors[Math.floor(Math.random() * colors.length)];
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px;height:${size}px;
      background:${col};
      box-shadow:0 0 ${size*2}px ${col};
      animation-duration:${Math.random()*20+15}s;
      animation-delay:${Math.random()*20}s;
    `;
    c.appendChild(p);
  }
}

// ─── SCROLL SPY (side dots) ──────────────
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const dots = document.querySelectorAll('.sd');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        dots.forEach(d => {
          d.classList.toggle('active', d.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
}

// ─── HOW-TO TABS ─────────────────────────
function showStep(n) {
  const panels = document.querySelectorAll('.ht-panel');
  const tabs   = document.querySelectorAll('.ht-tab');
  panels.forEach((p, i) => p.classList.toggle('active', i + 1 === n));
  tabs.forEach((t, i)   => t.classList.toggle('active', i + 1 === n));

  // Special animations per step
  if (n === 3) animateSampleCounters();
  if (n === 5) startPreviewFlicker();
}

// ─── ANIMATE DATA BARS (Step 2 pipeline) ─
function animateDcBars() {
  const fills = document.querySelectorAll('.dc-fill');
  fills.forEach(f => {
    const target = f.style.width;
    f.style.width = '0%';
    setTimeout(() => { f.style.width = target; }, 500);
  });
}

// ─── SIMULATE TRAINING (Step 3 in pipeline) ──
let trainRunning = false;
function simulateTrain() {
  if (trainRunning) return;
  trainRunning = true;
  const fill = document.getElementById('tpFill');
  const val  = document.getElementById('tpVal');
  let pct = 0;
  const iv = setInterval(() => {
    pct = Math.min(100, pct + Math.random() * 3);
    if (fill) fill.style.width = pct + '%';
    if (val)  val.textContent   = Math.round(pct) + '%';
    if (pct >= 100) {
      clearInterval(iv);
      trainRunning = false;
      if (val) val.textContent = '✅ Done!';
      val.style.color = '#4ade80';
    }
  }, 60);
}

// ─── SIMULATE RECORDING (Step 3 tab) ─────
let sampRunning = false;
function simulateSamples() {
  if (sampRunning) return;
  sampRunning = true;
  let c1 = 0, c2 = 0;
  const f1 = document.getElementById('scFill1');
  const f2 = document.getElementById('scFill2');
  const n1 = document.getElementById('scNum1');
  const n2 = document.getElementById('scNum2');

  const iv = setInterval(() => {
    c1 = Math.min(100, c1 + 2);
    c2 = Math.min(100, c2 + 1.8);
    if (f1) f1.style.width = c1 + '%';
    if (f2) f2.style.width = c2 + '%';
    if (n1) n1.textContent = Math.round(c1);
    if (n2) n2.textContent = Math.round(c2);
    if (c1 >= 100 && c2 >= 100) {
      clearInterval(iv);
      sampRunning = false;
    }
  }, 50);
}

// ─── SIMULATE TRAIN BUTTON (Step 4 tab) ──
let ep = 0;
function simulateTrainBtn() {
  const panel = document.getElementById('trainingPanel');
  const fill  = document.getElementById('epochFill');
  const stats = document.getElementById('epochStats');
  const done  = document.getElementById('trainingDone');
  if (!panel) return;

  panel.style.display = 'block';
  if (done) done.style.display = 'none';
  ep = 0;

  const iv = setInterval(() => {
    ep++;
    const pct = (ep / 50) * 100;
    const acc = Math.round(50 + (ep / 50) * 47.4);
    const loss = (0.98 - (ep / 50) * 0.95).toFixed(4);
    if (fill)  fill.style.width = pct + '%';
    if (stats) stats.textContent = `Epoch ${ep}/50 · Loss: ${loss} · Accuracy: ${acc}%`;

    // Pulse output nodes
    const o1 = document.getElementById('nnOut1');
    const o2 = document.getElementById('nnOut2');
    if (o1 && o2 && ep % 5 === 0) {
      o1.style.transform = 'scale(1.3)';
      o2.style.transform = 'scale(1.3)';
      setTimeout(() => {
        o1.style.transform = 'scale(1)';
        o2.style.transform = 'scale(1)';
      }, 200);
    }

    if (ep >= 50) {
      clearInterval(iv);
      if (done) done.style.display = 'block';
    }
  }, 120);
}

// ─── GESTURE SWITCHER (Step 5 tab) ───────
function switchGesture(dir) {
  const gest = document.getElementById('pdGesture');
  const f1   = document.getElementById('pdFill1');
  const f2   = document.getElementById('pdFill2');
  const p1   = document.getElementById('pdPct1');
  const p2   = document.getElementById('pdPct2');
  const btns = document.querySelectorAll('.gs-btn');

  btns.forEach((b, i) => b.classList.toggle('active', (i === 0 && dir === 'up') || (i === 1 && dir === 'down')));

  if (dir === 'up') {
    if (gest) gest.textContent = '👍';
    animateBars(f1, f2, p1, p2, 94, 6);
  } else {
    if (gest) gest.textContent = '👎';
    animateBars(f1, f2, p1, p2, 7, 93);
  }
}

function animateBars(f1, f2, p1, p2, v1, v2) {
  let cur1 = parseFloat(f1 ? f1.style.width : '0') || 0;
  let cur2 = parseFloat(f2 ? f2.style.width : '0') || 0;
  const iv = setInterval(() => {
    cur1 += (v1 - cur1) * 0.15;
    cur2 += (v2 - cur2) * 0.15;
    if (f1) f1.style.width = cur1 + '%';
    if (f2) f2.style.width = cur2 + '%';
    if (p1) p1.textContent = Math.round(cur1) + '%';
    if (p2) p2.textContent = Math.round(cur2) + '%';
    if (Math.abs(cur1 - v1) < 0.5) {
      clearInterval(iv);
      if (f1) f1.style.width = v1 + '%';
      if (f2) f2.style.width = v2 + '%';
      if (p1) p1.textContent = v1 + '%';
      if (p2) p2.textContent = v2 + '%';
    }
  }, 30);
}

// ─── PREVIEW FLICKER WHEN STEP 5 LOADS ───
function startPreviewFlicker() {
  const gest = document.getElementById('pdGesture');
  const f1   = document.getElementById('pdFill1');
  const f2   = document.getElementById('pdFill2');
  const p1   = document.getElementById('pdPct1');
  const p2   = document.getElementById('pdPct2');
  if (!gest) return;

  let v1 = 94, v2 = 6;
  animateBars(f1, f2, p1, p2, v1, v2);
}

// ─── NODE PULSE STAGGER ──────────────────
document.querySelectorAll('.h-n').forEach((n, i) => {
  n.style.animationDelay = `${i * 0.18}s`;
});

document.querySelectorAll('.nnl-node.hid').forEach((n, i) => {
  n.style.animationDelay = `${i * 0.12}s`;
});

// ─── SCROLL REVEAL ANIMATIONS ────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.pipe-step,.model-card,.proj-card,.fact-card,.vocab-card,.compare-table,.tl-layer').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObs.observe(el);
});
