<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { ArrowLeft, RotateCcw } from 'lucide-vue-next';

const emit = defineEmits(['exit']);

const canvasRef = ref(null);
const score = ref(0);
const highScore = ref(Number(localStorage.getItem('group4_tower_hi') || 0));
const streak = ref(0);
const gameState = ref('ready'); // 'ready' | 'playing' | 'gameover'

const LOGICAL_W = 540;
const LOGICAL_H = 520;
const BLOCK_H = 30;
const BASE_W = 220;
const BASE_Y = LOGICAL_H - 58;
const PERFECT_TOLERANCE = 5;

let animId = null;
let lastTime = 0;

let stack = [];
let fallingPieces = [];
let currentBlock = null;
let cameraY = 0;
let targetCameraY = 0;
let flashAlpha = 0;
let flashY = 0;

const SHADES = ['#111111', '#3F3F46'];

function initGame() {
  stack = [
    {
      x: (LOGICAL_W - BASE_W) / 2,
      y: BASE_Y,
      w: BASE_W,
      shade: SHADES[0],
      isBase: true
    }
  ];
  fallingPieces = [];
  cameraY = 0;
  targetCameraY = 0;
  flashAlpha = 0;
  score.value = 0;
  streak.value = 0;
  spawnNextBlock();
}

function spawnNextBlock() {
  const top = stack[stack.length - 1];
  const level = stack.length;
  const speed = Math.min(460, 190 + level * 11);
  const fromLeft = level % 2 === 1;

  currentBlock = {
    x: fromLeft ? 24 : LOGICAL_W - top.w - 24,
    y: top.y - BLOCK_H,
    w: top.w,
    vx: fromLeft ? speed : -speed,
    shade: SHADES[level % 2]
  };

  const desiredScreenY = LOGICAL_H * 0.62;
  const worldTopY = currentBlock.y;
  if (worldTopY + targetCameraY < desiredScreenY) {
    targetCameraY = desiredScreenY - worldTopY;
  }
}

function startOrDrop() {
  if (gameState.value === 'ready' || gameState.value === 'gameover') {
    initGame();
    gameState.value = 'playing';
    return;
  }
  placeBlock();
}

function placeBlock() {
  if (!currentBlock) return;
  const prev = stack[stack.length - 1];
  const delta = currentBlock.x - prev.x;

  if (Math.abs(delta) <= PERFECT_TOLERANCE) {
    stack.push({
      x: prev.x,
      y: currentBlock.y,
      w: prev.w,
      shade: currentBlock.shade
    });
    streak.value += 1;
    score.value += 1;
    flashAlpha = 0.85;
    flashY = currentBlock.y;
    updateHighScore();
    spawnNextBlock();
    return;
  }

  streak.value = 0;
  const overlapStart = Math.max(currentBlock.x, prev.x);
  const overlapEnd = Math.min(currentBlock.x + currentBlock.w, prev.x + prev.w);
  const overlapW = overlapEnd - overlapStart;

  if (overlapW <= 0) {
    fallingPieces.push({
      x: currentBlock.x,
      y: currentBlock.y,
      w: currentBlock.w,
      h: BLOCK_H,
      vx: delta > 0 ? 40 : -40,
      vy: 0,
      rot: 0,
      vrot: delta > 0 ? 1.8 : -1.8,
      shade: currentBlock.shade
    });
    currentBlock = null;
    gameState.value = 'gameover';
    return;
  }

  stack.push({
    x: overlapStart,
    y: currentBlock.y,
    w: overlapW,
    shade: currentBlock.shade
  });

  const cutW = currentBlock.w - overlapW;
  const cutX = delta > 0 ? overlapEnd : currentBlock.x;
  fallingPieces.push({
    x: cutX,
    y: currentBlock.y,
    w: cutW,
    h: BLOCK_H,
    vx: delta > 0 ? 75 : -75,
    vy: -20,
    rot: 0,
    vrot: delta > 0 ? 2.6 : -2.6,
    shade: currentBlock.shade
  });

  score.value += 1;
  updateHighScore();
  spawnNextBlock();
}

function updateHighScore() {
  if (score.value > highScore.value) {
    highScore.value = score.value;
    localStorage.setItem('group4_tower_hi', String(score.value));
  }
}

function update(dt) {
  cameraY += (targetCameraY - cameraY) * Math.min(1, dt * 8);

  if (flashAlpha > 0) {
    flashAlpha = Math.max(0, flashAlpha - dt * 2.4);
  }

  if (gameState.value === 'playing' && currentBlock) {
    currentBlock.x += currentBlock.vx * dt;
    if (currentBlock.x <= 12) {
      currentBlock.x = 12;
      currentBlock.vx = Math.abs(currentBlock.vx);
    } else if (currentBlock.x + currentBlock.w >= LOGICAL_W - 12) {
      currentBlock.x = LOGICAL_W - 12 - currentBlock.w;
      currentBlock.vx = -Math.abs(currentBlock.vx);
    }
  }

  for (let i = fallingPieces.length - 1; i >= 0; i--) {
    const p = fallingPieces[i];
    p.vy += 1200 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
    if (p.y + cameraY > LOGICAL_H + 120) {
      fallingPieces.splice(i, 1);
    }
  }
}

/**
 * Draws a minimal monochrome building floor: solid wall + simple white window squares.
 * The bottom-most floor includes a centered white door.
 */
function drawBuildingFloor(ctx, x, y, w, h, shade, isBase = false) {
  ctx.fillStyle = shade;
  ctx.fillRect(x, y, w, h);

  const doorW = 20;
  const doorH = 18;
  const doorX = x + Math.floor((w - doorW) / 2);

  if (isBase) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(doorX, y + h - doorH, doorW, doorH);
    ctx.fillStyle = shade;
    ctx.fillRect(doorX + Math.floor(doorW / 2), y + h - doorH, 1, doorH);
  }

  const padX = 10;
  const winW = 8;
  const winH = 10;
  const gap = 8;
  const winY = y + Math.floor((h - winH) / 2);
  const usableW = w - padX * 2;

  if (usableW >= winW) {
    const count = Math.floor((usableW + gap) / (winW + gap));
    const totalGridW = count * winW + (count - 1) * gap;
    const startX = x + Math.floor((w - totalGridW) / 2);

    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < count; i++) {
      const wx = startX + i * (winW + gap);
      if (isBase && wx + winW > doorX - 4 && wx < doorX + doorW + 4) {
        continue;
      }
      ctx.fillRect(wx, winY, winW, winH);
    }
  }
}

function render() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#F7F7F5';
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

  // Subtle architectural blueprint grid
  ctx.strokeStyle = '#E4E4E0';
  ctx.lineWidth = 1;
  const offset = ((cameraY % 40) + 40) % 40;
  for (let y = offset; y < LOGICAL_H; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(LOGICAL_W, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, cameraY);

  // Ground line
  ctx.fillStyle = '#111111';
  ctx.fillRect(40, BASE_Y + BLOCK_H, LOGICAL_W - 80, 2);

  // Stacked building floors
  for (const b of stack) {
    drawBuildingFloor(ctx, b.x, b.y, b.w, BLOCK_H, b.shade, b.isBase);
  }

  // Perfect drop highlight
  if (flashAlpha > 0) {
    const top = stack[stack.length - 1];
    if (top) {
      ctx.strokeStyle = `rgba(17, 17, 17, ${flashAlpha})`;
      ctx.lineWidth = 2;
      ctx.strokeRect(top.x - 2, flashY - 2, top.w + 4, BLOCK_H + 4);
    }
  }

  // Active moving floor
  if (currentBlock && gameState.value === 'playing') {
    drawBuildingFloor(
      ctx,
      currentBlock.x,
      currentBlock.y,
      currentBlock.w,
      BLOCK_H,
      currentBlock.shade
    );
  }

  // Falling sliced pieces
  for (const p of fallingPieces) {
    ctx.save();
    ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
    ctx.rotate(p.rot);
    ctx.globalAlpha = 0.78;
    drawBuildingFloor(ctx, -p.w / 2, -p.h / 2, p.w, p.h, p.shade);
    ctx.restore();
  }

  ctx.restore();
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
  if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowDown') {
    e.preventDefault();
    startOrDrop();
  } else if (e.code === 'KeyR' && gameState.value === 'gameover') {
    initGame();
    gameState.value = 'playing';
  } else if (e.code === 'Escape') {
    emit('exit');
  }
}

onMounted(() => {
  initGame();
  render();
  animId = requestAnimationFrame(loop);
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId);
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
  <div class="tower-page">
    <header class="tower-topbar">
      <div class="container tower-topbar-inner">
        <button type="button" class="back-btn" @click="emit('exit')">
          <ArrowLeft :size="16" :stroke-width="1.6" />
          <span>Back to Portfolio</span>
        </button>

        <div class="score-board tabular-nums">
          <span v-if="streak >= 2" class="streak-pill">Perfect x{{ streak }}</span>
          <span class="hi-score">BEST {{ String(highScore).padStart(3, '0') }}</span>
          <span class="cur-score">{{ String(score).padStart(3, '0') }}</span>
        </div>
      </div>
    </header>

    <main class="container tower-main">
      <div class="tower-intro">
        <p class="tower-eyebrow">Easter Egg · Architectural Stacker</p>
        <h1 class="tower-title">Tower Stack</h1>
        <p class="tower-hint">
          Tekan <kbd>Space</kbd> atau klik area kanvas untuk menyusun lantai gedung kaca setinggi
          mungkin.
        </p>
      </div>

      <div class="canvas-shell" @click="startOrDrop">
        <canvas
          ref="canvasRef"
          :width="LOGICAL_W"
          :height="LOGICAL_H"
          class="tower-canvas"
        ></canvas>

        <div v-if="gameState === 'ready'" class="overlay-prompt">
          <p class="overlay-title">Press Space or Tap to Start</p>
        </div>

        <div v-else-if="gameState === 'gameover'" class="overlay-prompt">
          <p class="overlay-title">Tower Collapsed · {{ score }} Floors</p>
          <button
            type="button"
            class="restart-btn"
            @click.stop="
              initGame();
              gameState = 'playing';
            "
          >
            <RotateCcw :size="15" :stroke-width="1.6" />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.tower-page {
  min-height: 100vh;
  background-color: var(--bg-canvas);
  color: var(--ink-primary);
  display: flex;
  flex-direction: column;
}

.tower-topbar {
  height: var(--topbar-height);
  border-bottom: 1px solid var(--border-hairline);
  background-color: rgba(247, 247, 245, 0.9);
  backdrop-filter: blur(12px);
}

.tower-topbar-inner {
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
  gap: 16px;
  font-size: 15px;
  font-weight: 600;
}

.streak-pill {
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  background-color: var(--bg-subtle);
  border: 1px solid var(--border-strong);
  font-size: 12px;
  color: var(--ink-primary);
}

.hi-score {
  color: var(--ink-muted);
}

.cur-score {
  color: var(--ink-primary);
}

.tower-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding-block: 36px;
}

.tower-intro {
  width: 100%;
  max-width: 540px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tower-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-muted);
}

.tower-title {
  font-size: clamp(1.85rem, 3.6vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
}

.tower-hint {
  font-size: 14px;
  color: var(--ink-secondary);
}

.tower-hint kbd {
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
  max-width: 540px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-card);
  overflow: hidden;
  cursor: pointer;
  user-select: none;
  box-shadow: 0 14px 36px rgba(17, 17, 17, 0.05);
}

.tower-canvas {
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
