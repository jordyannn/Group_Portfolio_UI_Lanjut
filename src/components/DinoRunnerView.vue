<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { ArrowLeft, RotateCcw } from 'lucide-vue-next';

const emit = defineEmits(['exit']);

const canvasRef = ref(null);
const score = ref(0);
const highScore = ref(Number(localStorage.getItem('studio05_dino_hi') || 0));
const gameState = ref('ready'); // 'ready' | 'running' | 'gameover'

let animId = null;
let lastTime = 0;

// Game constants & entities
const LOGICAL_W = 860;
const LOGICAL_H = 300;
const GROUND_Y = 246;
const GRAVITY = 2150;
const JUMP_VEL = -730;

const dino = {
  x: 64,
  y: GROUND_Y - 48,
  w: 42,
  h: 48,
  vy: 0,
  isGrounded: true,
  isDucking: false,
  legFrame: 0,
  legTimer: 0
};

let obstacles = [];
let groundMarks = [];
let clouds = [];
let speed = 380;
let spawnTimer = 0.9;
let distance = 0;

function initScenery() {
  groundMarks = Array.from({ length: 24 }, (_, i) => ({
    x: i * 40 + Math.random() * 20,
    w: 4 + Math.random() * 14,
    y: GROUND_Y + 8 + Math.random() * 12
  }));
  clouds = Array.from({ length: 4 }, (_, i) => ({
    x: 160 + i * 210,
    y: 44 + (i % 2) * 34,
    w: 46 + (i % 3) * 14
  }));
}

function resetGame() {
  dino.y = GROUND_Y - 48;
  dino.h = 48;
  dino.vy = 0;
  dino.isGrounded = true;
  dino.isDucking = false;
  obstacles = [];
  speed = 380;
  spawnTimer = 0.85;
  distance = 0;
  score.value = 0;
  gameState.value = 'running';
}

function jump() {
  if (gameState.value === 'ready' || gameState.value === 'gameover') {
    resetGame();
    return;
  }
  if (dino.isGrounded) {
    dino.vy = JUMP_VEL;
    dino.isGrounded = false;
    dino.isDucking = false;
    dino.h = 48;
  }
}

function setDuck(active) {
  if (gameState.value !== 'running') return;
  dino.isDucking = active;
  if (active && dino.isGrounded) {
    dino.h = 28;
    dino.y = GROUND_Y - 28;
  } else if (!active && dino.isGrounded) {
    dino.h = 48;
    dino.y = GROUND_Y - 48;
  } else if (active && !dino.isGrounded) {
    dino.vy += 90;
  }
}

function spawnObstacle() {
  const canFly = score.value > 180;
  const roll = Math.random();

  if (canFly && roll > 0.72) {
    const heights = [GROUND_Y - 38, GROUND_Y - 68, GROUND_Y - 92];
    obstacles.push({
      type: 'bird',
      x: LOGICAL_W + 20,
      y: heights[Math.floor(Math.random() * heights.length)],
      w: 38,
      h: 24,
      wingFrame: 0
    });
  } else {
    const variant = Math.floor(Math.random() * 3);
    const w = variant === 0 ? 20 : variant === 1 ? 34 : 46;
    const h = variant === 0 ? 42 : variant === 1 ? 34 : 46;
    obstacles.push({
      type: 'cactus',
      variant,
      x: LOGICAL_W + 20,
      y: GROUND_Y - h,
      w,
      h
    });
  }
}

function update(dt) {
  if (gameState.value !== 'running') return;

  speed = Math.min(760, speed + dt * 11);
  distance += speed * dt;
  const currentScore = Math.floor(distance / 14);
  if (currentScore !== score.value) {
    score.value = currentScore;
    if (currentScore > highScore.value) {
      highScore.value = currentScore;
      localStorage.setItem('studio05_dino_hi', String(currentScore));
    }
  }

  // Dino physics
  if (!dino.isGrounded) {
    dino.vy += GRAVITY * dt;
    dino.y += dino.vy * dt;
    const targetH = dino.isDucking ? 28 : 48;
    if (dino.y >= GROUND_Y - targetH) {
      dino.y = GROUND_Y - targetH;
      dino.h = targetH;
      dino.vy = 0;
      dino.isGrounded = true;
    }
  } else {
    dino.legTimer += dt;
    if (dino.legTimer > 0.09) {
      dino.legFrame = (dino.legFrame + 1) % 2;
      dino.legTimer = 0;
    }
  }

  // Ground & clouds
  for (const mark of groundMarks) {
    mark.x -= speed * dt;
    if (mark.x + mark.w < 0) {
      mark.x = LOGICAL_W + Math.random() * 30;
    }
  }
  for (const cloud of clouds) {
    cloud.x -= speed * 0.14 * dt;
    if (cloud.x + cloud.w < 0) {
      cloud.x = LOGICAL_W + 40;
    }
  }

  // Obstacles
  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    spawnObstacle();
    const minGap = Math.max(0.62, 1.25 - (speed - 380) / 850);
    spawnTimer = minGap + Math.random() * 0.65;
  }

  const dinoHitbox = {
    x: dino.x + 8,
    y: dino.y + 6,
    w: dino.w - 16,
    h: dino.h - 10
  };

  for (let i = obstacles.length - 1; i >= 0; i--) {
    const obs = obstacles[i];
    obs.x -= speed * dt;
    if (obs.type === 'bird') {
      obs.wingFrame += dt * 8;
    }

    const obsHitbox = {
      x: obs.x + 4,
      y: obs.y + 4,
      w: obs.w - 8,
      h: obs.h - 8
    };

    const hit =
      dinoHitbox.x < obsHitbox.x + obsHitbox.w &&
      dinoHitbox.x + dinoHitbox.w > obsHitbox.x &&
      dinoHitbox.y < obsHitbox.y + obsHitbox.h &&
      dinoHitbox.y + dinoHitbox.h > obsHitbox.y;

    if (hit) {
      gameState.value = 'gameover';
      break;
    }

    if (obs.x + obs.w < -20) {
      obstacles.splice(i, 1);
    }
  }
}

function drawDino(ctx) {
  ctx.fillStyle = '#111111';
  const x = dino.x;
  const y = dino.y;

  if (dino.isDucking && dino.isGrounded) {
    // Low profile ducking dino
    ctx.fillRect(x, y + 6, 32, 16);
    ctx.fillRect(x + 28, y + 4, 18, 12);
    ctx.fillStyle = '#F7F7F5';
    ctx.fillRect(x + 36, y + 7, 3, 3);
    ctx.fillStyle = '#111111';
  } else {
    // Head + snout
    ctx.fillRect(x + 18, y, 22, 16);
    ctx.fillRect(x + 32, y + 10, 10, 4);
    // Eye
    ctx.fillStyle = '#F7F7F5';
    ctx.fillRect(x + 24, y + 4, 4, 4);
    ctx.fillStyle = '#111111';
    // Body & tail
    ctx.fillRect(x + 8, y + 14, 22, 22);
    ctx.fillRect(x, y + 18, 10, 10);
    // Arm
    ctx.fillRect(x + 30, y + 20, 6, 4);
  }

  // Legs
  const legY = y + dino.h - 12;
  if (!dino.isGrounded) {
    ctx.fillRect(x + 10, legY, 6, 12);
    ctx.fillRect(x + 22, legY, 6, 12);
  } else if (dino.legFrame === 0) {
    ctx.fillRect(x + 10, legY, 6, 12);
    ctx.fillRect(x + 22, legY, 6, 6);
  } else {
    ctx.fillRect(x + 10, legY, 6, 6);
    ctx.fillRect(x + 22, legY, 6, 12);
  }
}

function drawObstacles(ctx) {
  ctx.fillStyle = '#111111';
  for (const obs of obstacles) {
    if (obs.type === 'cactus') {
      // Main trunk
      const midX = obs.x + Math.floor(obs.w / 2) - 4;
      ctx.fillRect(midX, obs.y, 8, obs.h);
      // Left arm
      ctx.fillRect(obs.x, obs.y + 10, 6, 14);
      ctx.fillRect(obs.x, obs.y + 20, midX - obs.x + 2, 5);
      // Right arm
      if (obs.variant > 0) {
        ctx.fillRect(obs.x + obs.w - 6, obs.y + 6, 6, 16);
        ctx.fillRect(midX + 6, obs.y + 18, obs.x + obs.w - (midX + 6), 5);
      }
    } else {
      // Pterodactyl
      const wingUp = Math.floor(obs.wingFrame) % 2 === 0;
      ctx.fillRect(obs.x + 8, obs.y + 10, 22, 8);
      ctx.fillRect(obs.x, obs.y + 10, 10, 5);
      if (wingUp) {
        ctx.fillRect(obs.x + 14, obs.y, 10, 10);
      } else {
        ctx.fillRect(obs.x + 14, obs.y + 18, 10, 8);
      }
    }
  }
}

function render() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  ctx.fillStyle = '#F7F7F5';
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

  // Clouds
  ctx.fillStyle = '#E4E4E0';
  for (const c of clouds) {
    ctx.fillRect(c.x, c.y, c.w, 10);
    ctx.fillRect(c.x + 10, c.y - 6, c.w - 20, 6);
  }

  // Ground line
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, GROUND_Y, LOGICAL_W, 2);

  // Ground pebbles
  ctx.fillStyle = '#A1A1A7';
  for (const m of groundMarks) {
    ctx.fillRect(m.x, m.y, m.w, 2);
  }

  drawDino(ctx);
  drawObstacles(ctx);
}

function loop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
  lastTime = timestamp;

  update(dt);
  render();
  animId = requestAnimationFrame(loop);
}

function onKeyDown(e) {
  if (e.code === 'Space' || e.code === 'ArrowUp') {
    e.preventDefault();
    jump();
  } else if (e.code === 'ArrowDown') {
    e.preventDefault();
    setDuck(true);
  } else if (e.code === 'KeyR' && gameState.value === 'gameover') {
    resetGame();
  } else if (e.code === 'Escape') {
    emit('exit');
  }
}

function onKeyUp(e) {
  if (e.code === 'ArrowDown') {
    setDuck(false);
  }
}

onMounted(() => {
  initScenery();
  render();
  animId = requestAnimationFrame(loop);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
});

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId);
  window.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('keyup', onKeyUp);
});
</script>

<template>
  <div class="dino-page">
    <header class="dino-topbar">
      <div class="container dino-topbar-inner">
        <button type="button" class="back-btn" @click="emit('exit')">
          <ArrowLeft :size="16" :stroke-width="1.6" />
          <span>Back to Portfolio</span>
        </button>

        <div class="score-board tabular-nums">
          <span class="hi-score">HI {{ String(highScore).padStart(5, '0') }}</span>
          <span class="cur-score">{{ String(score).padStart(5, '0') }}</span>
        </div>
      </div>
    </header>

    <main class="container dino-main">
      <div class="dino-intro">
        <p class="dino-eyebrow">Easter Egg · Offline Runner</p>
        <h1 class="dino-title">Dino Run</h1>
        <p class="dino-hint">
          Tekan <kbd>Space</kbd> atau <kbd>↑</kbd> untuk melompat, <kbd>↓</kbd> untuk menunduk,
          atau ketuk layar di perangkat sentuh.
        </p>
      </div>

      <div class="canvas-shell" @click="jump">
        <canvas
          ref="canvasRef"
          :width="LOGICAL_W"
          :height="LOGICAL_H"
          class="dino-canvas"
        ></canvas>

        <div v-if="gameState === 'ready'" class="overlay-prompt">
          <p class="overlay-title">Press Space or Tap to Start</p>
        </div>

        <div v-else-if="gameState === 'gameover'" class="overlay-prompt">
          <p class="overlay-title">Game Over</p>
          <button type="button" class="restart-btn" @click.stop="resetGame">
            <RotateCcw :size="15" :stroke-width="1.6" />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.dino-page {
  min-height: 100vh;
  background-color: var(--bg-canvas);
  color: var(--ink-primary);
  display: flex;
  flex-direction: column;
}

.dino-topbar {
  height: var(--topbar-height);
  border-bottom: 1px solid var(--border-hairline);
  background-color: rgba(247, 247, 245, 0.9);
  backdrop-filter: blur(12px);
}

.dino-topbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-primary);
  transition: border-color 0.2s;
}

.back-btn:hover {
  border-color: var(--ink-primary);
}

.score-board {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 15px;
  font-weight: 600;
}

.hi-score {
  color: var(--ink-muted);
}

.cur-score {
  color: var(--ink-primary);
}

.dino-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
  padding-block: 48px;
}

.dino-intro {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dino-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
}

.dino-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
}

.dino-hint {
  font-size: 14px;
  color: var(--ink-secondary);
}

.dino-hint kbd {
  padding: 2px 6px;
  border-radius: 6px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
}

.canvas-shell {
  position: relative;
  width: 100%;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-card);
  overflow: hidden;
  cursor: pointer;
  user-select: none;
  box-shadow: 0 14px 36px rgba(17, 17, 17, 0.05);
}

.dino-canvas {
  display: block;
  width: 100%;
  height: auto;
}

.overlay-prompt {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background-color: rgba(247, 247, 245, 0.72);
  backdrop-filter: blur(2px);
}

.overlay-title {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ink-primary);
}

.restart-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: var(--radius-pill);
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 13px;
  font-weight: 500;
}

.restart-btn:hover {
  opacity: 0.88;
}
</style>
