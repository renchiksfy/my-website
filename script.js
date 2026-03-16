// --- Love list button ---
const btn = document.getElementById('myBtn');
const loveList = document.getElementById('lovelist');

btn.addEventListener('click', () => {
  const isVisible = loveList.style.display === 'block';
  loveList.style.display = isVisible ? 'none' : 'block';
  btn.textContent = isVisible ? 'Click me' : 'Hide';
});

// --- Music ---
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');

musicBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicBtn.textContent = '⏸ Pause Music';
  } else {
    bgMusic.pause();
    musicBtn.textContent = '🎵 Play Music';
  }
});

// --- Countdown ---
const timer = document.getElementById('timer');
const target = new Date('2029-03-16T00:00:00');
let celebrated = false;

function updateCountdown() {
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) {
    timer.textContent = "🛴 It's here! Enjoy your Kukirin G2!";
    if (!celebrated) { launchCelebration(); celebrated = true; }
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  timer.textContent = `${days}d ${hours}h ${mins}m ${secs}s to go!`;

  if (days < 1 && !celebrated) { launchCelebration(); celebrated = true; }
}

function launchCelebration() {
  const end = Date.now() + 5000;
  (function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

updateCountdown();
setInterval(updateCountdown, 1000);
