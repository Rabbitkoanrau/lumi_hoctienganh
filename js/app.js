// LUMI ENGLISH — Shared App Utilities

// -------- Confetti System --------
function createConfetti() {
  const canvas = document.createElement('canvas');
  canvas.id = 'confetti-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const colors = ['#7c5cfc', '#f472b6', '#fb923c', '#34d399', '#fbbf24', '#60a5fa'];
  
  for (let i = 0; i < 150; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 15,
      vy: Math.random() * -18 - 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      gravity: 0.3,
      opacity: 1
    });
  }
  
  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    
    particles.forEach(p => {
      if (p.opacity <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotSpeed;
      p.opacity -= 0.008;
      p.vx *= 0.99;
      
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    
    frame++;
    if (alive && frame < 180) {
      requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  }
  animate();
}

// -------- Sound Effects (Web Audio API) --------
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playCorrectSound() {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523, ctx.currentTime);
    osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
    osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.4);
  } catch (e) {}
}

function playIncorrectSound() {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(330, ctx.currentTime);
    osc.frequency.setValueAtTime(277, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  } catch (e) {}
}

// -------- Character Reactions --------
const CHARACTER_EMOJI = '🦊';

const PRAISE_MESSAGES = [
  { en: "Amazing! 🎉", vn: "Tuyệt vời! 🎉" },
  { en: "You're a star! ⭐", vn: "Bạn là ngôi sao! ⭐" },
  { en: "Perfect! Keep going! 🚀", vn: "Hoàn hảo! Tiếp tục nào! 🚀" },
  { en: "Wow, so smart! 🧠", vn: "Wow, giỏi quá! 🧠" },
  { en: "Nailed it! 💪", vn: "Chính xác! 💪" },
  { en: "You're on fire! 🔥", vn: "Bạn đang rất giỏi! 🔥" },
  { en: "I knew you could do it! 😊", vn: "Tôi biết bạn làm được! 😊" }
];

const ENCOURAGE_MESSAGES = [
  { en: "Almost! Try again 💪", vn: "Gần đúng rồi! Thử lại 💪" },
  { en: "Don't worry, you got this! 😊", vn: "Đừng lo, bạn làm được! 😊" },
  { en: "Mistakes help you learn! 🌱", vn: "Sai lầm giúp bạn học! 🌱" },
  { en: "So close! One more try! 💫", vn: "Gần lắm rồi! Thử lần nữa! 💫" },
  { en: "You're still doing great! 🌟", vn: "Bạn vẫn rất giỏi! 🌟" }
];

const RANDOM_PROMPTS = [
  "Hey, still with me? 😊",
  "Just one more, you got this! 💪",
  "You're doing better than you think! 🌟",
  "I believe in you! 🚀",
  "Keep going, almost there! ✨"
];

function getRandomPraise() {
  return PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
}

function getRandomEncouragement() {
  return ENCOURAGE_MESSAGES[Math.floor(Math.random() * ENCOURAGE_MESSAGES.length)];
}

function getRandomPrompt() {
  return RANDOM_PROMPTS[Math.floor(Math.random() * RANDOM_PROMPTS.length)];
}

// -------- Typewriter Effect --------
function typeWriter(element, text, speed = 30) {
  return new Promise(resolve => {
    element.textContent = '';
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    element.appendChild(cursor);
    
    function type() {
      if (i < text.length) {
        element.textContent = text.substring(0, i + 1);
        element.appendChild(cursor);
        i++;
        setTimeout(type, speed);
      } else {
        setTimeout(() => { cursor.remove(); resolve(); }, 300);
      }
    }
    type();
  });
}

// -------- XP Popup --------
function showXPPopup(amount) {
  const popup = document.createElement('div');
  popup.className = 'xp-popup';
  popup.textContent = `+${amount} XP`;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 1500);
}

// -------- Navigation --------
function renderNav(activePage) {
  const pages = [
    { id: 'home', icon: '🏠', label: 'Home', href: 'index.html' },
    { id: 'learn', icon: '📚', label: 'Learn', href: 'learn.html' },
    { id: 'chat', icon: '💬', label: 'Chat', href: 'chat.html' },
    { id: 'progress', icon: '📊', label: 'Progress', href: 'progress.html' }
  ];
  
  const nav = document.createElement('nav');
  nav.className = 'nav-bar';
  nav.innerHTML = `<div class="container">${pages.map(p => `
    <a href="${p.href}" class="nav-item ${p.id === activePage ? 'active' : ''}">
      <span class="nav-icon">${p.icon}</span>
      <span class="nav-label">${p.label}</span>
    </a>`).join('')}</div>`;
  document.body.appendChild(nav);
}

function renderHeader() {
  const state = loadGameState();
  const header = document.createElement('header');
  header.className = 'top-header';
  header.innerHTML = `
    <div class="container">
      <a href="index.html" class="logo"><span class="logo-icon">🦊</span> Lumi</a>
      <div class="header-stats">
        <div class="header-stat streak"><span class="stat-icon streak-flame">🔥</span> ${state.streak}</div>
        <div class="header-stat xp"><span class="stat-icon">⭐</span> ${state.xp}</div>
      </div>
    </div>`;
  document.body.prepend(header);
}

// -------- Random Interaction Prompt --------
function maybeShowPrompt() {
  if (Math.random() > 0.3) return;
  setTimeout(() => {
    const existing = document.querySelector('.interaction-prompt');
    if (existing) existing.remove();
    
    const prompt = document.createElement('div');
    prompt.className = 'interaction-prompt';
    prompt.innerHTML = `
      <div class="prompt-bubble">${getRandomPrompt()}</div>
      <div class="prompt-avatar">${CHARACTER_EMOJI}</div>`;
    document.body.appendChild(prompt);
    
    setTimeout(() => {
      prompt.style.transition = 'opacity 0.5s';
      prompt.style.opacity = '0';
      setTimeout(() => prompt.remove(), 500);
    }, 4000);
  }, Math.random() * 15000 + 10000);
}

// -------- Init --------
function initPage(pageName) {
  // Add bg orbs
  const orbs = document.createElement('div');
  orbs.className = 'bg-orbs';
  document.body.prepend(orbs);
  
  // Render nav & header (skip on quickstart)
  if (pageName !== 'quickstart' && pageName !== 'home') {
    renderHeader();
    renderNav(pageName);
  } else if (pageName === 'home') {
    renderNav(pageName);
  }
  
  // Update streak on any page load
  updateStreak();
  
  // Random prompts
  if (pageName === 'learn' || pageName === 'chat') {
    maybeShowPrompt();
  }
}
