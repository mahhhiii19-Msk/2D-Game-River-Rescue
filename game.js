/* =========================================================
   RIVER RESCUE - Phase 1: Project Setup & Core Structure
   Logical Canvas Resolution: 1280 x 720
   ========================================================= */

// ---------------------------------------------------------
// 1. CONSTANTS & CONFIGURATION
// ---------------------------------------------------------
const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

// Prepared structure for 5 levels (to be expanded in future phases)
const LEVELS = [
  {
    id: 1,
    name: "Whispering Spring",
    source: { x: 150, y: 390, radius: 58 },
    destination: { x: 1120, y: 455, radius: 74 },
    // Placeholder obstacle slots for future phases
    obstacles: [],
  },
  {
    id: 2,
    name: "Mossy Bend",
    source: { x: 140, y: 310, radius: 58 },
    destination: { x: 1125, y: 500, radius: 74 },
    obstacles: [],
  },
  {
    id: 3,
    name: "Boulder Gorge",
    source: { x: 155, y: 460, radius: 58 },
    destination: { x: 1110, y: 340, radius: 74 },
    obstacles: [],
  },
  {
    id: 4,
    name: "Fallen Timber",
    source: { x: 145, y: 350, radius: 58 },
    destination: { x: 1120, y: 430, radius: 74 },
    obstacles: [],
  },
  {
    id: 5,
    name: "Heart of the Valley",
    source: { x: 150, y: 400, radius: 58 },
    destination: { x: 1125, y: 420, radius: 74 },
    obstacles: [],
  },
];

// ---------------------------------------------------------
// 2. DOM ELEMENTS
// ---------------------------------------------------------
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const welcomeScreen = document.getElementById("welcome-screen");
const playBtn = document.getElementById("play-btn");
const hudElement = document.getElementById("hud");
const hudLevel = document.getElementById("hud-level");
const hudScore = document.getElementById("hud-score");
const hudTimer = document.getElementById("hud-timer");
const restartBtn = document.getElementById("restart-btn");

// ---------------------------------------------------------
// 3. GAME STATE
// ---------------------------------------------------------
const gameState = {
  screen: "welcome", // "welcome" | "playing"
  currentLevelIndex: 0,
  score: 0,
  elapsedTime: 0, // seconds
  lastTimestamp: 0,

  // Animation timers
  waterOffset: 0,
  cloudOffset: 0,
  ambientTime: 0,

  // Lightweight decorative butterflies (separate from gameplay obstacles)
  butterflies: [
    { baseX: 290, baseY: 490, speed: 1.4, phase: 0.0, color: "#f472b6" },
    { baseX: 520, baseY: 360, speed: 1.1, phase: 2.1, color: "#facc15" },
    { baseX: 740, baseY: 470, speed: 1.6, phase: 4.2, color: "#38bdf8" },
  ],

  // Basic mouse interaction state (in 1280x720 logical coordinates)
  mouse: {
    x: -1,
    y: -1,
    isInside: false,
    hoverTarget: null, // "source" | "destination" | null
  },

  // Visual click ripple feedback
  clickRipples: [],
};

// ---------------------------------------------------------
// 4. LEVEL & GAME FLOW HELPERS
// ---------------------------------------------------------
function getCurrentLevel() {
  return LEVELS[gameState.currentLevelIndex];
}

function loadLevel(levelIndex) {
  const safeIndex = Math.max(0, Math.min(levelIndex, LEVELS.length - 1));
  gameState.currentLevelIndex = safeIndex;
  gameState.elapsedTime = 0;
  gameState.clickRipples = [];
  updateHUD();
}

function startGame() {
  gameState.screen = "playing";
  gameState.score = 0;
  loadLevel(0);

  welcomeScreen.classList.add("hidden");
  hudElement.classList.remove("hidden");
}

function restartLevel() {
  loadLevel(gameState.currentLevelIndex);
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateHUD() {
  const level = getCurrentLevel();
  hudLevel.textContent = `${level.id} / ${LEVELS.length}`;
  hudScore.textContent = String(gameState.score);
  hudTimer.textContent = formatTime(gameState.elapsedTime);
}

// ---------------------------------------------------------
// 5. MOUSE INTERACTION (RESPONSIVE COORDINATE MAPPING)
// ---------------------------------------------------------
function getCanvasCoordinates(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = GAME_WIDTH / rect.width;
  const scaleY = GAME_HEIGHT / rect.height;

  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function isPointInCircle(px, py, cx, cy, radius) {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= radius * radius;
}

function updateMouseHover() {
  if (!gameState.mouse.isInside) {
    gameState.mouse.hoverTarget = null;
    return;
  }

  const level = getCurrentLevel();
  const { x, y } = gameState.mouse;

  if (isPointInCircle(x, y, level.source.x, level.source.y, level.source.radius + 14)) {
    gameState.mouse.hoverTarget = "source";
  } else if (
    isPointInCircle(x, y, level.destination.x, level.destination.y, level.destination.radius + 10)
  ) {
    gameState.mouse.hoverTarget = "destination";
  } else {
    gameState.mouse.hoverTarget = null;
  }
}

function setupInputListeners() {
  playBtn.addEventListener("click", startGame);
  restartBtn.addEventListener("click", restartLevel);

  canvas.addEventListener("mousemove", (event) => {
    const pos = getCanvasCoordinates(event);
    gameState.mouse.x = pos.x;
    gameState.mouse.y = pos.y;
    gameState.mouse.isInside = true;
    updateMouseHover();
  });

  canvas.addEventListener("mouseleave", () => {
    gameState.mouse.isInside = false;
    gameState.mouse.hoverTarget = null;
  });

  canvas.addEventListener("click", (event) => {
    if (gameState.screen !== "playing") return;

    const pos = getCanvasCoordinates(event);
    // Add a visual ripple so basic mouse interaction is clearly visible
    gameState.clickRipples.push({
      x: pos.x,
      y: pos.y,
      radius: 6,
      alpha: 0.9,
    });
  });
}

// ---------------------------------------------------------
// 6. UPDATE LOOP
// ---------------------------------------------------------
function update(dt) {
  // Animate flowing water and drifting clouds continuously
  gameState.waterOffset = (gameState.waterOffset + dt * 65) % 1000;
  gameState.cloudOffset = (gameState.cloudOffset + dt * 18) % (GAME_WIDTH + 300);

  // Update click ripples
  for (let i = gameState.clickRipples.length - 1; i >= 0; i--) {
    const ripple = gameState.clickRipples[i];
    ripple.radius += dt * 70;
    ripple.alpha -= dt * 1.4;
    if (ripple.alpha <= 0) {
      gameState.clickRipples.splice(i, 1);
    }
  }

  // Advance timer only while actively playing
  if (gameState.screen === "playing") {
    gameState.elapsedTime += dt;
    hudTimer.textContent = formatTime(gameState.elapsedTime);
  }
}

// ---------------------------------------------------------
// 7. RENDERING (2D CARTOON NATURE ENVIRONMENT)
// ---------------------------------------------------------
function drawSkyAndSun() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 320);
  skyGrad.addColorStop(0, "#67c6f3");
  skyGrad.addColorStop(0.65, "#bae6fd");
  skyGrad.addColorStop(1, "#e0f7e9");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, GAME_WIDTH, 320);

  // Warm cartoon sun
  ctx.save();
  ctx.fillStyle = "rgba(253, 224, 71, 0.28)";
  ctx.beginPath();
  ctx.arc(1090, 95, 68, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(1090, 95, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCloud(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.arc(28, -10, 32, 0, Math.PI * 2);
  ctx.arc(62, -2, 25, 0, Math.PI * 2);
  ctx.arc(30, 10, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawClouds() {
  const clouds = [
    { baseX: 160, y: 90, scale: 1.0 },
    { baseX: 540, y: 65, scale: 0.85 },
    { baseX: 900, y: 115, scale: 1.1 },
  ];

  for (const cloud of clouds) {
    const x = ((cloud.baseX + gameState.cloudOffset) % (GAME_WIDTH + 220)) - 110;
    drawCloud(x, cloud.y, cloud.scale);
  }
}

function drawRollingHillsAndGround() {
  // Distant hills (lush green on left, warmer dry tones on right)
  const hillGrad = ctx.createLinearGradient(0, 180, GAME_WIDTH, 260);
  hillGrad.addColorStop(0, "#4ade80");
  hillGrad.addColorStop(0.55, "#65a30d");
  hillGrad.addColorStop(1, "#ca8a04");

  ctx.fillStyle = hillGrad;
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.quadraticCurveTo(220, 165, 470, 235);
  ctx.quadraticCurveTo(760, 170, 1010, 230);
  ctx.quadraticCurveTo(1160, 195, GAME_WIDTH, 240);
  ctx.lineTo(GAME_WIDTH, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();

  // Midground forest meadow transitioning to dry ecosystem soil
  const groundGrad = ctx.createLinearGradient(0, 260, GAME_WIDTH, 260);
  groundGrad.addColorStop(0, "#22c55e");
  groundGrad.addColorStop(0.45, "#4d7c0f");
  groundGrad.addColorStop(0.75, "#a16207");
  groundGrad.addColorStop(1, "#b45309");

  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 250, GAME_WIDTH, GAME_HEIGHT - 250);

  // Subtle soil / grass texture bands
  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  ctx.beginPath();
  ctx.ellipse(260, 560, 260, 75, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(120, 53, 15, 0.25)";
  ctx.beginPath();
  ctx.ellipse(1060, 580, 240, 90, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCartoonTree(x, y, scale, foliageColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Trunk
  ctx.fillStyle = "#78350f";
  ctx.beginPath();
  ctx.roundRect(-10, 10, 20, 52, 6);
  ctx.fill();

  // Layered foliage
  ctx.fillStyle = foliageColor;
  ctx.beginPath();
  ctx.arc(0, -10, 34, 0, Math.PI * 2);
  ctx.arc(-24, 8, 24, 0, Math.PI * 2);
  ctx.arc(24, 8, 24, 0, Math.PI * 2);
  ctx.fill();

  // Highlight
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.beginPath();
  ctx.arc(-10, -20, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawRock(x, y, rx, ry, color = "#64748b") {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Highlight
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.beginPath();
  ctx.ellipse(-rx * 0.25, -ry * 0.28, rx * 0.45, ry * 0.3, -0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawForestAndRocks() {
  // Healthy green trees near the river source
  drawCartoonTree(75, 245, 1.0, "#15803d");
  drawCartoonTree(185, 215, 0.85, "#16a34a");
  drawCartoonTree(310, 235, 0.95, "#22c55e");
  drawCartoonTree(85, 595, 1.1, "#166534");
  drawCartoonTree(260, 625, 0.9, "#15803d");

  // Mid-valley trees
  drawCartoonTree(520, 225, 0.8, "#4d7c0f");
  drawCartoonTree(690, 240, 0.75, "#65a30d");

  // Decorative rocks along the landscape
  drawRock(220, 515, 26, 16, "#64748b");
  drawRock(430, 320, 22, 14, "#475569");
  drawRock(590, 565, 30, 18, "#64748b");
  drawRock(815, 315, 25, 15, "#78716c");
  drawRock(930, 590, 28, 17, "#78716c");
}

function drawDryChannelPreview(level) {
  const { source, destination } = level;

  // Dry riverbed path connecting source toward destination
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Outer soil bank
  ctx.strokeStyle = "#78350f";
  ctx.lineWidth = 72;
  ctx.beginPath();
  ctx.moveTo(source.x + 25, source.y);
  ctx.bezierCurveTo(440, source.y - 60, 760, destination.y + 70, destination.x - 20, destination.y);
  ctx.stroke();

  // Inner dry sandy bed
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 52;
  ctx.beginPath();
  ctx.moveTo(source.x + 25, source.y);
  ctx.bezierCurveTo(440, source.y - 60, 760, destination.y + 70, destination.x - 20, destination.y);
  ctx.stroke();

  // Subtle dashed flow guide for Phase 1 visual clarity
  ctx.setLineDash([14, 14]);
  ctx.lineDashOffset = -gameState.waterOffset * 0.4;
  ctx.strokeStyle = "rgba(255, 248, 220, 0.35)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(source.x + 55, source.y);
  ctx.bezierCurveTo(440, source.y - 60, 760, destination.y + 70, destination.x - 55, destination.y);
  ctx.stroke();
  ctx.restore();
}

function drawRiverSource(level) {
  const { x, y, radius } = level.source;
  const isHovered = gameState.mouse.hoverTarget === "source";

  ctx.save();

  // Stone rim around spring
  drawRock(x - 42, y - 34, 24, 18, "#475569");
  drawRock(x + 36, y - 38, 22, 16, "#64748b");
  drawRock(x - 38, y + 40, 26, 17, "#475569");

  // Outer water glow
  ctx.fillStyle = isHovered ? "rgba(125, 211, 252, 0.45)" : "rgba(56, 189, 248, 0.25)";
  ctx.beginPath();
  ctx.arc(x, y, radius + 12, 0, Math.PI * 2);
  ctx.fill();

  // Main flowing blue water pool
  const waterGrad = ctx.createRadialGradient(x - 12, y - 12, 8, x, y, radius);
  waterGrad.addColorStop(0, "#7dd3fc");
  waterGrad.addColorStop(0.65, "#0ea5e9");
  waterGrad.addColorStop(1, "#0369a1");

  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Animated water ripples
  const pulse = (gameState.waterOffset * 0.04) % 1;
  ctx.strokeStyle = `rgba(224, 242, 254, ${0.8 - pulse * 0.7})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 16 + pulse * (radius - 18), 0, Math.PI * 2);
  ctx.stroke();

  // Short flowing stream emerging from the source
  ctx.strokeStyle = "#0ea5e9";
  ctx.lineWidth = 34;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + radius - 12, y);
  ctx.quadraticCurveTo(x + radius + 35, y - 8, x + radius + 68, y - 10);
  ctx.stroke();

  // Label
  ctx.fillStyle = "#f0f9ff";
  ctx.font = "bold 15px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("RIVER SOURCE", x, y - radius - 22);

  ctx.restore();
}

function drawDryEcosystem(level) {
  const { x, y, radius } = level.destination;
  const isHovered = gameState.mouse.hoverTarget === "destination";

  ctx.save();

  // Parched basin outline
  ctx.fillStyle = isHovered ? "rgba(251, 191, 36, 0.35)" : "rgba(180, 83, 9, 0.35)";
  ctx.beginPath();
  ctx.arc(x, y, radius + 10, 0, Math.PI * 2);
  ctx.fill();

  // Dry cracked earth basin
  ctx.fillStyle = "#92400e";
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#b45309";
  ctx.beginPath();
  ctx.arc(x, y, radius - 10, 0, Math.PI * 2);
  ctx.fill();

  // Dry soil cracks
  ctx.strokeStyle = "#451a03";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - 32, y - 12);
  ctx.lineTo(x - 6, y + 4);
  ctx.lineTo(x + 28, y - 18);
  ctx.moveTo(x - 6, y + 4);
  ctx.lineTo(x + 8, y + 34);
  ctx.stroke();

  // Wilted dry sprout icon
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y + 18);
  ctx.quadraticCurveTo(x - 4, y - 8, x + 12, y - 18);
  ctx.stroke();

  ctx.fillStyle = "#a16207";
  ctx.beginPath();
  ctx.ellipse(x + 15, y - 15, 9, 5, 0.5, 0, Math.PI * 2);
  ctx.fill();

  // Dashed target ring
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = isHovered ? "#fde047" : "rgba(254, 243, 199, 0.65)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, radius + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Label
  ctx.fillStyle = "#fef3c7";
  ctx.font = "bold 15px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("DRY ECOSYSTEM", x, y - radius - 18);

  ctx.restore();
}

function drawClickRipples() {
  for (const ripple of gameState.clickRipples) {
    ctx.save();
    ctx.strokeStyle = `rgba(224, 242, 254, ${ripple.alpha})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawLevelBanner(level) {
  if (gameState.screen !== "playing") return;

  ctx.save();
  ctx.fillStyle = "rgba(15, 38, 24, 0.65)";
  ctx.beginPath();
  ctx.roundRect(GAME_WIDTH / 2 - 170, GAME_HEIGHT - 54, 340, 36, 18);
  ctx.fill();

  ctx.fillStyle = "#ecfdf5";
  ctx.font = "bold 15px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`Level ${level.id}: ${level.name}`, GAME_WIDTH / 2, GAME_HEIGHT - 36);
  ctx.restore();
}

function render() {
  const level = getCurrentLevel();

  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  drawSkyAndSun();
  drawClouds();
  drawRollingHillsAndGround();
  drawDryChannelPreview(level);
  drawForestAndRocks();
  drawRiverSource(level);
  drawDryEcosystem(level);
  drawClickRipples();
  drawLevelBanner(level);
}

// ---------------------------------------------------------
// 8. MAIN GAME LOOP (requestAnimationFrame)
// ---------------------------------------------------------
function gameLoop(timestamp) {
  if (!gameState.lastTimestamp) {
    gameState.lastTimestamp = timestamp;
  }

  // Cap delta time to avoid huge jumps when switching tabs
  const dt = Math.min((timestamp - gameState.lastTimestamp) / 1000, 0.1);
  gameState.lastTimestamp = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

// ---------------------------------------------------------
// 9. INITIALIZATION
// ---------------------------------------------------------
function init() {
  setupInputListeners();
  updateHUD();
  requestAnimationFrame(gameLoop);
}

init();
