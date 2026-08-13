// ========================================================
// ROMANTIC DATE INVITATION SCRIPT
// Gyoza Bar Curitiba Date Experience
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
  // State management
  let currentStep = 1;
  const totalSteps = 5;
  let selectedDish = "Guiozas & Lamen saborosos";
  let soundEnabled = true;
  let dodgeCount = 0;

  // Compliments list
  const compliments = [
    "Qualquer vestido que você colocar fica perfeito porque quem brilha é você.",
    "Seu sorriso com aquele vestido lindo vai iluminar o restaurante todo.",
    "Você é a noiva mais deslumbrante que já existiu neste universo.",
    "Mal posso esperar para te ver pronta e me apaixonar de novo.",
    "Hoje a noite é todinha para celebrar você e nosso amor.",
    "Você fica simplesmente irresistível de vestido! ❤️"
  ];
  let complimentIndex = 0;

  // DOM Elements
  const screens = [
    document.getElementById('screen1'),
    document.getElementById('screen2'),
    document.getElementById('screen3'),
    document.getElementById('screen4'),
    document.getElementById('screen5')
  ];
  const stepDots = document.querySelectorAll('.step-dot');

  const btnOpenEnvelope = document.getElementById('btnOpenEnvelope');
  const envelopeTrigger = document.getElementById('envelopeTrigger');
  const btnAcceptDate = document.getElementById('btnAcceptDate');
  const btnRejectDate = document.getElementById('btnRejectDate');
  const dodgeHint = document.getElementById('dodgeHint');

  const dishChips = document.querySelectorAll('#dishChips .chip');
  const btnNextToDress = document.getElementById('btnNextToDress');

  const btnRerollCompliment = document.getElementById('btnRerollCompliment');
  const complimentPhrase = document.getElementById('complimentPhrase');
  const btnNextToRSVP = document.getElementById('btnNextToRSVP');

  const btnConfirmRSVP = document.getElementById('btnConfirmRSVP');
  const whatsappBtn = document.getElementById('whatsappBtn');
  const selectedDishSummary = document.getElementById('selectedDishSummary');
  const soundToggle = document.getElementById('soundToggle');
  const soundIcon = document.getElementById('soundIcon');

  // ========================================================
  // WEB AUDIO API SOUND SYNTHESIZER (No external audio files)
  // ========================================================
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playChime(frequencies = [523.25, 659.25, 783.99, 1046.50]) {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;

      frequencies.forEach((freq, index) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.08);

        gain.gain.setValueAtTime(0, audioCtx.currentTime + index * 0.08);
        gain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + index * 0.08 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + index * 0.08 + 0.6);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(audioCtx.currentTime + index * 0.08);
        osc.stop(audioCtx.currentTime + index * 0.08 + 0.7);
      });
    } catch (e) {
      console.warn("Audio playback not supported or blocked", e);
    }
  }

  function playPop() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.16);
    } catch (e) {}
  }

  // Sound toggle button
  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundIcon.textContent = soundEnabled ? '🎵' : '🔇';
    if (soundEnabled) {
      playPop();
    }
  });

  // ========================================================
  // STEP NAVIGATION
  // ========================================================
  function goToStep(stepNumber) {
    if (stepNumber < 1 || stepNumber > totalSteps) return;

    currentStep = stepNumber;

    // Update screen display
    screens.forEach((screen, idx) => {
      if (idx === stepNumber - 1) {
        screen.classList.add('active');
      } else {
        screen.classList.remove('active');
      }
    });

    // Update progress dots
    stepDots.forEach((dot, idx) => {
      if (idx === stepNumber - 1) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    playPop();
  }

  // ========================================================
  // LAYER 1: OPEN ENVELOPE
  // ========================================================
  function handleOpenEnvelope() {
    triggerConfetti(0.5, 0.6, ['#ff477e', '#ffd166', '#ffd6df']);
    playChime([523.25, 659.25, 783.99, 1046.50]);
    setTimeout(() => {
      goToStep(2);
    }, 450);
  }

  btnOpenEnvelope.addEventListener('click', handleOpenEnvelope);
  envelopeTrigger.addEventListener('click', handleOpenEnvelope);

  // ========================================================
  // LAYER 2: PLAYFUL DODGING "NÃO" BUTTON & ACCEPT
  // ========================================================
  const dodgePhrases = [
    "Ops! O botão escorregou! 😜",
    "Essa opção não tá disponível hoje! ❤️",
    "Você tem certeza? Olha de novo! ✨",
    "O noivo não aceita 'não' como resposta! 🥰",
    "Clica no botão dourado, amor! 🥟"
  ];

  function dodgeRejectButton() {
    dodgeCount++;
    const maxOffset = 60;
    const randomX = (Math.random() - 0.5) * maxOffset * 2;
    const randomY = (Math.random() - 0.5) * maxOffset * 1.5;

    btnRejectDate.style.transform = `translate(${randomX}px, ${randomY}px) scale(0.9)`;
    dodgeHint.textContent = dodgePhrases[dodgeCount % dodgePhrases.length];

    if (dodgeCount >= 4) {
      btnRejectDate.textContent = "Tá bom, eu quero ir! 🥰";
      btnRejectDate.style.background = "linear-gradient(135deg, #ffd166, #ff7b25)";
      btnRejectDate.style.color = "#1a0812";
      btnRejectDate.style.borderColor = "transparent";
      btnRejectDate.onclick = handleAcceptDate;
    }
  }

  btnRejectDate.addEventListener('mouseenter', dodgeRejectButton);
  btnRejectDate.addEventListener('touchstart', (e) => {
    if (dodgeCount < 4) {
      e.preventDefault();
      dodgeRejectButton();
    }
  }, { passive: false });

  btnRejectDate.addEventListener('click', () => {
    if (dodgeCount < 4) {
      dodgeRejectButton();
    }
  });

  function handleAcceptDate() {
    triggerConfetti(0.5, 0.5, ['#ffd166', '#ff7b25', '#ff477e']);
    playChime([440, 554.37, 659.25, 880]);
    setTimeout(() => {
      goToStep(3);
    }, 400);
  }

  btnAcceptDate.addEventListener('click', handleAcceptDate);

  // ========================================================
  // LAYER 3: DISH PICKER & PROCEED
  // ========================================================
  dishChips.forEach(chip => {
    chip.addEventListener('click', () => {
      dishChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedDish = chip.getAttribute('data-dish');
      selectedDishSummary.textContent = selectedDish;
      updateWhatsAppLink();
      playPop();
    });
  });

  btnNextToDress.addEventListener('click', () => {
    goToStep(4);
  });

  // ========================================================
  // LAYER 4: DRESS CODE & COMPLIMENT GENERATOR
  // ========================================================
  btnRerollCompliment.addEventListener('click', () => {
    complimentIndex = (complimentIndex + 1) % compliments.length;
    complimentPhrase.style.opacity = '0';
    playPop();
    setTimeout(() => {
      complimentPhrase.textContent = `"${compliments[complimentIndex]}"`;
      complimentPhrase.style.opacity = '1';
    }, 200);
  });

  btnNextToRSVP.addEventListener('click', () => {
    updateWhatsAppLink();
    goToStep(5);
    // Automatic celebration confetti on reaching final ticket
    setTimeout(() => {
      fireHeartConfetti();
    }, 300);
  });

  // ========================================================
  // LAYER 5: FINAL CONFIRMATION & WHATSAPP MESSAGE
  // ========================================================
  function updateWhatsAppLink() {
    const text = encodeURIComponent(
      `Oi meu amor! ❤️ Aceito muito o nosso jantar no Gyoza Bar Curitiba hoje à noite! ` +
      `Já vou colocar aquele meu vestido bem lindo ✨ e estou ansiosa para comer ${selectedDish}! Te amo muito 🥰🥟🥢`
    );
    whatsappBtn.href = `https://api.whatsapp.com/send?text=${text}`;
  }

  function fireHeartConfetti() {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff477e', '#ffd166', '#ff8da1', '#ffffff', '#ff7b25']
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 250);
    }
    playChime([523.25, 659.25, 783.99, 1046.50, 1318.51]);
  }

  btnConfirmRSVP.addEventListener('click', () => {
    fireHeartConfetti();
  });

  // Helper Confetti Function
  function triggerConfetti(x = 0.5, y = 0.5, colors = ['#ff477e', '#ffd166', '#ffd6df']) {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { x, y },
        colors
      });
    }
  }

  // Initialize WhatsApp Link
  updateWhatsAppLink();

  // ========================================================
  // FALLING SAKURA CANVAS ANIMATION (Lightweight & Smooth)
  // ========================================================
  const canvas = document.getElementById('sakuraCanvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petalCount = 28;
  const petals = [];

  class Petal {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -20;
      this.size = Math.random() * 8 + 6;
      this.speedY = Math.random() * 1.2 + 0.8;
      this.speedX = Math.random() * 1.2 - 0.6;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 1.5;
      this.opacity = Math.random() * 0.45 + 0.25;
      this.color = Math.random() > 0.4 ? 'rgba(255, 183, 197,' : 'rgba(255, 215, 225,';
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.y * 0.015) * 0.6;
      this.rotation += this.rotationSpeed;

      if (this.y > height + 20 || this.x < -30 || this.x > width + 30) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.beginPath();
      ctx.fillStyle = `${this.color}${this.opacity})`;
      // Draw sakura petal shape
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(this.size / 2, -this.size / 2, this.size, 0, 0, this.size);
      ctx.bezierCurveTo(-this.size, 0, -this.size / 2, -this.size / 2, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < petalCount; i++) {
    petals.push(new Petal());
  }

  function animateSakura() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < petals.length; i++) {
      petals[i].update();
      petals[i].draw();
    }
    requestAnimationFrame(animateSakura);
  }

  animateSakura();
});
