// =========================================
//  ALEXA AI PAGE — JAVASCRIPT
// =========================================

document.addEventListener('DOMContentLoaded', () => {
  createStarfield();
  createParticles();
  initScrollProgress();
  initScrollSpy();
  initScrollReveal();
  drawWaveCanvas();
  startASRAnimation();
  startNLGAnimation();
  animateTimelineSteps();
});

// ─── STARFIELD ───────────────────────────
function createStarfield() {
  const sf = document.getElementById('starfield');
  if (!sf) return;
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('div');
    const size = Math.random() * 2.5 + 0.5;
    s.className = 'star';
    s.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:${size}px;height:${size}px;
      animation-duration:${Math.random()*4+2}s;
      animation-delay:${Math.random()*5}s;
    `;
    sf.appendChild(s);
  }
}

// ─── PARTICLES ───────────────────────────
function createParticles() {
  const c = document.getElementById('particles');
  if (!c) return;
  const colors = ['#00adef','#ff9900','#a855f7','#10b981','#ec4899','#06b6d4'];
  for (let i = 0; i < (window.innerWidth < 600 ? 10 : 20); i++) {
    const p = document.createElement('div');
    const sz = Math.random() * 3 + 1;
    const col = colors[Math.floor(Math.random() * colors.length)];
    p.className = 'particle';
    p.style.cssText = `
      left:${Math.random()*100}%;
      width:${sz}px;height:${sz}px;
      background:${col};box-shadow:0 0 ${sz*2}px ${col};
      animation-duration:${Math.random()*18+12}s;
      animation-delay:${Math.random()*15}s;
    `;
    c.appendChild(p);
  }
}

// ─── READ PROGRESS BAR ───────────────────
function initScrollProgress() {
  const bar = document.getElementById('readProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / total * 100) + '%';
  }, { passive: true });
}

// ─── SCROLL SPY ──────────────────────────
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const dots     = document.querySelectorAll('.sn-dot');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.getAttribute('id');
        dots.forEach(d => d.classList.toggle('active', d.getAttribute('href') === `#${id}`));
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => obs.observe(s));
}

// ─── SCROLL REVEAL ───────────────────────
function initScrollReveal() {
  const elements = document.querySelectorAll(
    '.sum-ai-card,.mla-card,.ch-card,.sf-step,.lt-item,.qr-step,.ie-item,.nv-card'
  );
  elements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  elements.forEach(el => obs.observe(el));
}

// ─── WAVE CANVAS ─────────────────────────
function drawWaveCanvas() {
  const canvas = document.getElementById('waveCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.strokeStyle = '#ff9900';
    ctx.lineWidth = 2;
    for (let x = 0; x < canvas.width; x++) {
      const y = canvas.height / 2 +
        Math.sin((x + t) * 0.05) * 15 +
        Math.sin((x + t) * 0.12) * 8 +
        Math.sin((x + t * 1.3) * 0.03) * 10;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    t += 3;
    requestAnimationFrame(draw);
  }
  draw();
}

// ─── ASR WORD ANIMATION ──────────────────
function startASRAnimation() {
  const words = document.querySelectorAll('.to-word');
  let restarting = false;
  function animateWords() {
    if (restarting) return;
    words.forEach(w => {
      w.style.opacity = '0';
      w.style.transform = 'scale(0.8)';
    });
    words.forEach(w => {
      const delay = parseFloat(w.style.animationDelay || '0') * 1000;
      setTimeout(() => {
        w.style.opacity = '1';
        w.style.transform = 'scale(1)';
      }, delay * 2 + 1000);
    });
    setTimeout(() => { restarting = false; animateWords(); }, 5000);
    restarting = true;
  }
  setTimeout(animateWords, 1000);
}

// ─── NLG WORD ANIMATION ──────────────────
function startNLGAnimation() {
  const words = document.querySelectorAll('.nlg-word');
  function go() {
    words.forEach(w => {
      w.style.opacity = '0';
      w.style.transform = 'scale(0.8)';
    });
    words.forEach(w => {
      const delay = parseFloat(w.style.animationDelay || '0') * 1000;
      setTimeout(() => {
        w.style.opacity = '1';
        w.style.transform = 'scale(1)';
      }, delay * 2 + 500);
    });
    setTimeout(go, 7000);
  }
  setTimeout(go, 1500);
}

// ─── PIPELINE CARD DATA ──────────────────
const pipelineData = [
  {
    icon: '👂',
    title: 'Wake Word Detection',
    color: '#00adef',
    html: `<strong style="color:#00adef;font-size:1rem">👂 Wake Word Detection</strong><br><br>
    A lightweight neural network running on Alexa's chip listens 24/7 for "Alexa". It processes 40ms audio chunks and looks for a pattern match above 90% confidence before waking the full system.<br><br>
    <strong>AI Used:</strong> Small Convolutional Neural Network (on-device) · Less than 2MB model size!`
  },
  {
    icon: '🎙️',
    title: 'Automatic Speech Recognition',
    color: '#ff9900',
    html: `<strong style="color:#ff9900;font-size:1rem">🎙️ Automatic Speech Recognition (ASR)</strong><br><br>
    Audio waveforms are converted to spectrograms (visual sound maps), then a Recurrent Neural Network reads them like a sentence and converts them to text phoneme by phoneme.<br><br>
    <strong>AI Used:</strong> Deep Neural Network + Connectionist Temporal Classification (CTC) · Trained on millions of hours of speech`
  },
  {
    icon: '🧠',
    title: 'Natural Language Understanding',
    color: '#a855f7',
    html: `<strong style="color:#a855f7;font-size:1rem">🧠 Natural Language Understanding (NLU)</strong><br><br>
    The text is passed to a BERT-style transformer model that extracts the Intent (what the user wants) and Entities (key values like time, name, number) from the sentence.<br><br>
    <strong>AI Used:</strong> BERT Transformer Language Model · Fine-tuned on thousands of Alexa skill interactions`
  },
  {
    icon: '📚',
    title: 'Knowledge Retrieval',
    color: '#10b981',
    html: `<strong style="color:#10b981;font-size:1rem">📚 Knowledge Graph & Information Retrieval</strong><br><br>
    Alexa searches her massive knowledge graph — billions of facts from Wikipedia, Bing, and Amazon's own database — to find the right answer, comparing relevance scores.<br><br>
    <strong>AI Used:</strong> Graph Neural Networks · Dense Passage Retrieval (DPR) · Question Answering Transformers`
  },
  {
    icon: '✍️',
    title: 'Natural Language Generation',
    color: '#ec4899',
    html: `<strong style="color:#ec4899;font-size:1rem">✍️ Natural Language Generation (NLG)</strong><br><br>
    Raw data and facts are converted into a fluent, natural sentence that sounds conversational and appropriate. The model decides the best way to phrase the answer.<br><br>
    <strong>AI Used:</strong> GPT-style autoregressive language model · Template + Neural hybrid approach`
  },
  {
    icon: '🔊',
    title: 'Text-to-Speech',
    color: '#f97316',
    html: `<strong style="color:#f97316;font-size:1rem">🔊 Neural Text-to-Speech (TTS)</strong><br><br>
    The text reply is converted to Alexa's natural voice using Neural TTS. The model predicts prosody (pitch, timing, stress) and generates audio waveforms using a WaveNet-style vocoder.<br><br>
    <strong>AI Used:</strong> Tacotron 2 (spectrogram prediction) + WaveGlow/WaveNet (waveform synthesis)`
  }
];

function showAICard(idx) {
  const card = document.getElementById('pipeCard');
  const content = document.getElementById('pcContent');
  const data = pipelineData[idx];
  if (!card || !content || !data) return;

  content.innerHTML = data.html;
  card.style.borderColor = `${data.color}44`;
  card.style.background = `${data.color}08`;
  card.style.display = 'block';
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Highlight clicked step
  document.querySelectorAll('.pf-step').forEach((s, i) => {
    s.style.borderColor = i === idx ? data.color : '';
    s.style.background  = i === idx ? `${data.color}10` : '';
  });
}

// ─── WAKE WORD SIMULATION ────────────────
let wwRunning = false;
function simulateWakeWord() {
  if (wwRunning) return;
  wwRunning = true;

  const status   = document.getElementById('wwStatus');
  const transcript = document.getElementById('wwTranscript');
  const confFill = document.getElementById('confFill');
  const confVal  = document.getElementById('confVal');
  const bars     = document.querySelectorAll('.av-bar');
  const btn      = document.querySelector('.demo-btn');

  if (btn) btn.disabled = true;

  // Reset
  if (confFill) confFill.style.width = '0%';
  if (confVal)  confVal.textContent = '0%';
  if (transcript) transcript.textContent = '';
  if (status) { status.textContent = '🎤 Listening...'; status.style.color = '#ff9900'; }

  // Animate bars frantically
  const barIv = setInterval(() => {
    bars.forEach(b => b.style.height = (Math.random() * 80 + 10) + '%');
  }, 80);

  // Typing effect for transcript
  const phrase = '"Alexa, play music"';
  let charIdx = 0;
  const typeIv = setInterval(() => {
    if (charIdx < phrase.length) {
      if (transcript) transcript.textContent = phrase.slice(0, ++charIdx);
    } else {
      clearInterval(typeIv);
    }
  }, 80);

  // Confidence rising
  let conf = 0;
  const confIv = setInterval(() => {
    conf = Math.min(96, conf + Math.random() * 8 + 2);
    if (confFill) confFill.style.width = conf + '%';
    if (confVal)  confVal.textContent = Math.round(conf) + '%';
    if (conf >= 90) {
      clearInterval(confIv);
      clearInterval(barIv);
      if (status) {
        status.textContent = '✅ Wake word detected! Alexa activated!';
        status.style.color = '#00adef';
      }
      // Make ring on hero pulse faster
      const ring = document.getElementById('alexaRing');
      if (ring) {
        ring.style.animationDuration = '0.5s';
        setTimeout(() => { ring.style.animationDuration = '3s'; }, 2000);
      }
      bars.forEach(b => { b.style.height = '20%'; b.style.background = 'linear-gradient(180deg,#00adef,rgba(0,173,239,0.2))'; });
      setTimeout(() => {
        wwRunning = false;
        if (btn) btn.disabled = false;
        if (status) { status.textContent = '🔕 Waiting for wake word...'; status.style.color = ''; }
        if (confFill) confFill.style.width = '0%';
        if (confVal) confVal.textContent = '0%';
        if (transcript) transcript.textContent = '';
        bars.forEach(b => b.style.height = (Math.random() * 60 + 10) + '%');
      }, 3000);
    }
  }, 100);
}

// ─── INTENT HIGHLIGHT ────────────────────
function highlightIntent(el) {
  document.querySelectorAll('.ie-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
}

// ─── ANIMATE KNOWLEDGE GRAPH NODES ───────
(function() {
  const nodes = document.querySelectorAll('.graph-node');
  nodes.forEach((n, i) => { n.style.animationDelay = `${i * 0.4}s`; });
})();

// ─── ANIMATE REASONING STEPS ─────────────
function animateTimelineSteps() {
  const steps = document.querySelectorAll('.qr-step');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        steps.forEach((s, i) => {
          setTimeout(() => {
            s.style.opacity = '1';
            s.style.transform = 'translateX(0)';
          }, i * 200);
        });
      }
    });
  }, { threshold: 0.5 });
  steps.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateX(-15px)';
    s.style.transition = 'all 0.4s ease';
  });
  const container = document.querySelector('.qa-reasoning');
  if (container) obs.observe(container);
}

// ─── AUDIO VIZ LOOP (always on) ──────────
(function() {
  const bars = document.querySelectorAll('.av-bar');
  setInterval(() => {
    bars.forEach(b => {
      if (!wwRunning) {
        b.style.height = (Math.random() * 30 + 10) + '%';
      }
    });
  }, 200);
})();

// ─── HERO QUOTE TYPEWRITER ───────────────
(function() {
  const el = document.getElementById('heroQuote');
  if (!el) return;
  const quotes = [
    '"Alexa, what\'s the weather today?"',
    '"Alexa, play Bollywood songs!"',
    '"Alexa, set an alarm for 6 AM."',
    '"Alexa, who is Sachin Tendulkar?"',
    '"Alexa, turn off the bedroom light."',
    '"Alexa, how much is 256 × 14?"',
  ];
  let qi = 0, ci = 0, deleting = false;
  function type() {
    const current = quotes[qi];
    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) { deleting = false; qi = (qi + 1) % quotes.length; setTimeout(type, 400); return; }
    }
    setTimeout(type, deleting ? 35 : 55);
  }
  setTimeout(type, 800);
})();
