const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const fpsEl = document.getElementById('fps');

let lastTime = performance.now();
let frames = 0;
let fps = 0;
let playerY = 260;
let velocityY = 0;
let jumpRequested = false;
let started = false;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawScene(time) {
  const width = window.innerWidth;
  const height = window.innerHeight;

  ctx.clearRect(0, 0, width, height);

  // Background
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#13233b');
  sky.addColorStop(1, '#05070c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Ground
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, height - 92, width, 92);

  // Player
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(width * 0.22, playerY, 64, 64);

  // Simple parallax clouds
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.arc(width * 0.3, 90, 20, 0, Math.PI * 2);
  ctx.arc(width * 0.35, 100, 28, 0, Math.PI * 2);
  ctx.arc(width * 0.4, 90, 20, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();

  // Loop
  requestAnimationFrame(drawScene);
}

function updateGame(delta) {
  if (!started) {
    started = true;
    statusEl.textContent = 'Live';
  }

  if (jumpRequested) {
    velocityY = -11;
    jumpRequested = false;
  }

  velocityY += 0.4;
  playerY += velocityY;

  const groundY = window.innerHeight - 92 - 64;
  if (playerY > groundY) {
    playerY = groundY;
    velocityY = 0;
  }
}

function loop(now) {
  const delta = (now - lastTime) / 1000;
  lastTime = now;
  frames += 1;
  if (frames % 10 === 0) {
    fps = Math.round(1 / delta);
    fpsEl.textContent = `${fps} fps`;
  }
  updateGame(delta);
  drawScene(now);
  requestAnimationFrame(loop);
}

window.addEventListener('resize', resizeCanvas);
window.addEventListener('pointerdown', () => {
  jumpRequested = true;
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'ArrowUp') jumpRequested = true;
});

resizeCanvas();
statusEl.textContent = 'Booting…';
requestAnimationFrame(loop);
