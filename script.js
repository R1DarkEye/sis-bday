/* =============================================
   🎂 MEENU'S BIRTHDAY — INTERACTIVE MAGIC
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initFloatingElements();
  initConfetti();
  initCardInteraction();
  initFireworks();
  initFunButtons();
});

/* =============================================
   🫧 FLOATING HEARTS & STARS
   ============================================= */
function initFloatingElements() {
  const container = document.getElementById('floating-elements');
  const items = ['💖', '🌟', '✨', '💜', '🎀', '💫', '🩷', '⭐', '🦋', '🌸'];

  function createFloater() {
    const el = document.createElement('span');
    el.classList.add('floating-item');
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.fontSize = (Math.random() * 1.2 + 0.8) + 'rem';
    el.style.animationDuration = (Math.random() * 8 + 8) + 's';
    el.style.animationDelay = (Math.random() * 2) + 's';
    container.appendChild(el);

    // Remove after animation completes
    setTimeout(() => el.remove(), 18000);
  }

  // Create initial batch
  for (let i = 0; i < 15; i++) {
    setTimeout(createFloater, i * 300);
  }

  // Keep spawning
  setInterval(createFloater, 1200);
}

/* =============================================
   🎊 CONFETTI SYSTEM
   ============================================= */
function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = [
    '#ff6b9d', '#ffd32a', '#a855f7', '#f472b6',
    '#c084fc', '#e84393', '#ff9ff3', '#feca57',
    '#ff6348', '#7c5cfc'
  ];

  class Confetti {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * -canvas.height;
      this.w = Math.random() * 10 + 5;
      this.h = Math.random() * 6 + 3;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.speed = Math.random() * 2 + 1;
      this.angle = Math.random() * Math.PI * 2;
      this.spin = (Math.random() - 0.5) * 0.1;
      this.drift = (Math.random() - 0.5) * 1;
      this.opacity = Math.random() * 0.6 + 0.4;
      this.life = 1;
    }

    update() {
      this.y += this.speed;
      this.x += this.drift + Math.sin(this.angle) * 0.5;
      this.angle += this.spin;
      // Fade out after passing screen
      if (this.y > canvas.height + 20) {
        this.life = 0;
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
      ctx.restore();
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Remove dead particles
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    if (particles.length > 0) {
      requestAnimationFrame(animate);
    } else {
      running = false;
    }
  }

  // Start confetti burst — globally accessible
  window.startConfetti = function (count = 80) {
    for (let i = 0; i < count; i++) {
      particles.push(new Confetti());
    }
    if (!running) {
      running = true;
      animate();
    }
  };
}

/* =============================================
   🎴 CARD INTERACTION
   ============================================= */
function initCardInteraction() {
  const openBtn = document.getElementById('open-btn');
  const introScreen = document.getElementById('intro-screen');
  const cardSection = document.getElementById('card-section');
  const card = document.getElementById('birthday-card');
  const extras = document.getElementById('extras');

  // After entrance animation ends, remove it so flip transform works
  card.addEventListener('animationend', () => {
    card.classList.add('entrance-done');
  });

  // Open button → transition to card
  openBtn.addEventListener('click', () => {
    introScreen.classList.add('fade-out');

    setTimeout(() => {
      introScreen.style.display = 'none';
      cardSection.classList.remove('hidden');
      // Burst confetti on reveal
      window.startConfetti(100);
    }, 800);
  });

  // Card flip on click
  let isFlipped = false;
  card.addEventListener('click', () => {
    isFlipped = !isFlipped;
    card.classList.toggle('flipped', isFlipped);

    if (isFlipped) {
      // Show extras after flip animation finishes
      setTimeout(() => {
        extras.classList.remove('hidden');
        extras.classList.add('visible');
      }, 700);
      // Extra confetti burst
      window.startConfetti(60);
    } else {
      // Hide extras when flipping back to front
      extras.classList.remove('visible');
      extras.classList.add('hidden');
    }
  });
}

/* =============================================
   🎉 INTERACTIVE FUN BUTTONS
   ============================================= */
function initFunButtons() {

  // ─── 🎉 PARTY MODE ───
  const partyBtn = document.getElementById('party-btn');
  const discoOverlay = document.getElementById('disco-overlay');
  let partyOn = false;

  partyBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Don't flip the card
    partyOn = !partyOn;
    const text = partyBtn.querySelector('.fact-text');

    if (partyOn) {
      partyBtn.classList.add('party-active');
      discoOverlay.classList.add('active');
      text.textContent = 'Party Mode: ON 🔥';
      window.startConfetti(40);
    } else {
      partyBtn.classList.remove('party-active');
      discoOverlay.classList.remove('active');
      text.textContent = 'Party Mode: OFF';
    }
  });

  // ─── 🎂 CELEBRATE BUTTON ───
  const cakeBtn = document.getElementById('cake-btn');
  const cakeMessages = [
    '🎂 Make a Wish! ✨',
    '🕯️ Blow the Candles!',
    '🍰 Cake Time! 🎊',
    '🧁 Sweet! 🍭',
    '🎂 You\'re a Star! ⭐',
  ];
  let cakeIndex = 0;

  cakeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const text = cakeBtn.querySelector('.fact-text');

    // Cycle through fun messages
    text.textContent = cakeMessages[cakeIndex];
    cakeIndex = (cakeIndex + 1) % cakeMessages.length;

    // Wiggle animation
    cakeBtn.classList.remove('cake-active');
    // Force reflow to restart animation
    void cakeBtn.offsetWidth;
    cakeBtn.classList.add('cake-active');

    // Spray mini confetti
    window.startConfetti(25);

    // Spawn some cake/party emojis from the button
    const rect = cakeBtn.getBoundingClientRect();
    const emojis = ['🎂', '🍰', '🧁', '🕯️', '🎊', '🎉', '✨'];
    for (let i = 0; i < 8; i++) {
      spawnFlyingEmoji(
        rect.left + rect.width / 2,
        rect.top,
        emojis[Math.floor(Math.random() * emojis.length)]
      );
    }
  });

  // ─── 💝 SEND LOVE BUTTON ───
  const loveBtn = document.getElementById('love-btn');
  const hearts = ['❤️', '💖', '💕', '💗', '💝', '💜', '🩷', '🧡', '💛', '🤍'];

  loveBtn.addEventListener('click', (e) => {
    e.stopPropagation();

    const rect = loveBtn.getBoundingClientRect();
    // Burst of hearts from the button
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const heart = document.createElement('span');
        heart.classList.add('heart-burst');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

        // Random direction
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 200 + 100;
        const hx = Math.cos(angle) * distance;
        const hy = Math.sin(angle) * distance - 80; // bias upward
        const hr = (Math.random() - 0.5) * 720;

        heart.style.left = (rect.left + rect.width / 2) + 'px';
        heart.style.top = (rect.top + rect.height / 2) + 'px';
        heart.style.setProperty('--hx', hx + 'px');
        heart.style.setProperty('--hy', hy + 'px');
        heart.style.setProperty('--hr', hr + 'deg');
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1600);
      }, i * 50);
    }

    // Update text with a love message
    const loveMessages = ['Sent! 💌', 'Love x100 💖', 'Hugs! 🤗', '💕 Infinite!', '❤️ Always!'];
    const text = loveBtn.querySelector('.fact-text');
    text.textContent = loveMessages[Math.floor(Math.random() * loveMessages.length)];

    // Reset text after a moment
    setTimeout(() => {
      text.textContent = 'Send Love 💕';
    }, 2000);
  });
}

/* Helper: spawn a flying emoji from a point */
function spawnFlyingEmoji(x, y, emoji) {
  const el = document.createElement('span');
  el.classList.add('heart-burst');
  el.textContent = emoji;

  const angle = Math.random() * Math.PI * 2;
  const dist = Math.random() * 150 + 80;
  const hx = Math.cos(angle) * dist;
  const hy = Math.sin(angle) * dist - 60;
  const hr = (Math.random() - 0.5) * 540;

  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.style.setProperty('--hx', hx + 'px');
  el.style.setProperty('--hy', hy + 'px');
  el.style.setProperty('--hr', hr + 'deg');
  el.style.fontSize = (Math.random() * 1 + 1.2) + 'rem';

  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1600);
}

/* =============================================
   🎆 FIREWORKS SYSTEM
   ============================================= */
function initFireworks() {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  let fireworks = [];
  let sparks = [];
  let running = false;
  let animFrame;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const fwColors = [
    ['#ff6b9d', '#ff9ff3', '#ffd32a'],
    ['#a855f7', '#c084fc', '#e84393'],
    ['#feca57', '#ff6348', '#f472b6'],
    ['#7c5cfc', '#00d2d3', '#ffd32a'],
    ['#ff9ff3', '#feca57', '#ff6348'],
  ];

  class Firework {
    constructor(x, targetY) {
      this.x = x;
      this.y = canvas.height;
      this.targetY = targetY;
      this.speed = Math.random() * 4 + 6;
      this.colorSet = fwColors[Math.floor(Math.random() * fwColors.length)];
      this.alive = true;
      this.trail = [];
    }

    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 8) this.trail.shift();
      this.y -= this.speed;
      if (this.y <= this.targetY) {
        this.explode();
        this.alive = false;
      }
    }

    explode() {
      const sparkCount = Math.floor(Math.random() * 40 + 40);
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 / sparkCount) * i;
        const speed = Math.random() * 5 + 2;
        sparks.push(new Spark(
          this.x, this.y, angle, speed,
          this.colorSet[Math.floor(Math.random() * this.colorSet.length)]
        ));
      }
    }

    draw() {
      // Trail
      this.trail.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${i / this.trail.length * 0.5})`;
        ctx.fill();
      });
      // Head
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    }
  }

  class Spark {
    constructor(x, y, angle, speed, color) {
      this.x = x;
      this.y = y;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.color = color;
      this.life = 1;
      this.decay = Math.random() * 0.02 + 0.015;
      this.size = Math.random() * 3 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.06; // gravity
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.life -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(this.life, 0);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();
    }
  }

  function launchFirework() {
    const x = Math.random() * canvas.width * 0.6 + canvas.width * 0.2;
    const targetY = Math.random() * canvas.height * 0.3 + canvas.height * 0.1;
    fireworks.push(new Firework(x, targetY));
  }

  function animate() {
    ctx.fillStyle = 'rgba(10, 1, 24, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update & draw fireworks (iterate backwards for safe splice)
    for (let i = fireworks.length - 1; i >= 0; i--) {
      fireworks[i].update();
      fireworks[i].draw();
      if (!fireworks[i].alive) fireworks.splice(i, 1);
    }

    // Update & draw sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      sparks[i].update();
      sparks[i].draw();
      if (sparks[i].life <= 0) sparks.splice(i, 1);
    }

    if (fireworks.length > 0 || sparks.length > 0) {
      animFrame = requestAnimationFrame(animate);
    } else {
      running = false;
      // Clear trails
      setTimeout(() => ctx.clearRect(0, 0, canvas.width, canvas.height), 500);
    }
  }

  // Fireworks button handler
  const btn = document.getElementById('fireworks-btn');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();

    // Launch a volley of fireworks
    for (let i = 0; i < 8; i++) {
      setTimeout(launchFirework, i * 400);
    }
    // Another volley after a short pause
    setTimeout(() => {
      for (let i = 0; i < 6; i++) {
        setTimeout(launchFirework, i * 350);
      }
    }, 3500);

    if (!running) {
      running = true;
      animate();
    }

    // Bonus confetti during fireworks
    window.startConfetti(50);
  });
}
