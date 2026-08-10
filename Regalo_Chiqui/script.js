const scenes = [...document.querySelectorAll('.scene')];
const particles = document.getElementById('particles');
const confetti = document.getElementById('confetti');
const music = document.getElementById('music');
const flow = [0, 2, 1, 4, 3, 5];
let sceneIndex = 0;

function showScene(index) {
  scenes[sceneIndex].classList.remove('active');
  sceneIndex = index;
  scenes[sceneIndex].classList.add('active');
  if (sceneIndex === 1 || sceneIndex === 5) launchConfetti(42);
  if (sceneIndex === 2) resetMissions();
  if (sceneIndex === 4) resetCake();
}

function goNext() {
  const position = flow.indexOf(sceneIndex);
  showScene(flow[Math.min(position + 1, flow.length - 1)]);
}

function launchConfetti(amount = 30) {
  const colors = ['#ffd34e', '#ff7baa', '#76d95c', '#35bce8', '#fff'];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * .7}s`;
    confetti.appendChild(piece);
    setTimeout(() => piece.remove(), 3700);
  }
}

function createParticles() {
  for (let i = 0; i < 32; i++) {
    const dot = document.createElement('i');
    dot.className = 'particle';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.bottom = `${-10 - Math.random() * 60}px`;
    dot.style.animationDuration = `${7 + Math.random() * 9}s`;
    dot.style.animationDelay = `${-Math.random() * 12}s`;
    particles.appendChild(dot);
  }
}

function spawnHeart() {
  const heart = document.createElement('i');
  heart.textContent = '♥';
  heart.className = 'particle';
  heart.style.left = `${40 + Math.random() * 20}%`;
  heart.style.bottom = '25%';
  heart.style.color = '#ff7baa';
  heart.style.background = 'transparent';
  heart.style.fontSize = '26px';
  heart.style.animationDuration = '2.6s';
  particles.appendChild(heart);
  setTimeout(() => heart.remove(), 2700);
}

function updateMissions() {
  const checks = [...document.querySelectorAll('.mission-list input')];
  const progress = Math.round(checks.filter(check => check.checked).length / checks.length * 100);
  document.getElementById('progressBar').style.width = `${progress}%`;
  document.getElementById('progressText').textContent = `${progress}% completado`;
  const next = document.getElementById('missionNext');
  const message = document.getElementById('missionComplete');
  if (progress === 100) {
    message.textContent = '¡MISIÓN COMPLETADA! 🏆';
    next.classList.remove('hidden');
    if (!next.dataset.done) { launchConfetti(35); next.dataset.done = 'true'; }
  } else {
    message.textContent = 'Completa todas las misiones para continuar.';
    next.classList.add('hidden');
    next.dataset.done = '';
  }
}

function resetMissions() {
  document.querySelectorAll('.mission-list input').forEach(check => check.checked = false);
  updateMissions();
}

function openCakeSurprise() {
  const cake = document.getElementById('cakeButton');
  if (cake.dataset.opened) return;
  cake.dataset.opened = 'true';
  cake.classList.add('celebrating');
  document.getElementById('cakeMessage').textContent = '¡Que todos tus deseos se llenen de amor! 💖';
  launchConfetti(55);
  for (let i = 0; i < 30; i++) setTimeout(spawnHeart, i * 55);
  setTimeout(() => document.getElementById('cakeNext').classList.remove('hidden'), 900);
}

function resetCake() {
  const cake = document.getElementById('cakeButton');
  cake.dataset.opened = '';
  cake.classList.remove('celebrating');
  document.getElementById('cakeMessage').textContent = '';
  document.getElementById('cakeNext').classList.add('hidden');
}

function toggleMusic() {
  const button = document.getElementById('musicButton');
  if (music.paused) {
    music.play().then(() => { button.classList.add('on'); button.innerHTML = '🔇 <span>Silenciar</span>'; });
  } else {
    music.pause();
    button.classList.remove('on');
    button.innerHTML = '🔊 <span>Música</span>';
  }
}

document.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', goNext));
document.querySelectorAll('.mission-list input').forEach(check => check.addEventListener('change', updateMissions));
document.getElementById('cakeButton').addEventListener('click', openCakeSurprise);
document.getElementById('musicButton').addEventListener('click', toggleMusic);
document.getElementById('restart').addEventListener('click', () => showScene(0));
createParticles();
