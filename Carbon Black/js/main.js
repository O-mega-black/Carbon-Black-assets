const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const logBox = document.getElementById("console-log");

const TILE_SIZE = 40; // 9x9 grid on a 360x360 canvas
const GRID_SIZE = 9;

// Game State
const state = {
  hp: 25,
  maxHp: 25,
  ap: 8,
  maxAp: 8,
  rads: 0,
  player: { x: 4, y: 4 },
  inventory: ["RUSTED CANTEEN", "FLINT LIGHTER"],
  // 0 = Ash Ground, 1 = Ruined Wall, 2 = Scrap Loot, 3 = Rad Hazard
  map: [,
 ,
 ,
 ,
 ,
 ,
 ,
 ,
    [1, 1, 1, 1, 1, 1, 1, 1, 1]
  ]
};

// Print messages to the Pip-Boy console
function log(msg) {
  const p = document.createElement("p");
  p.textContent = `> ${msg}`;
  logBox.appendChild(p);
  logBox.scrollTop = logBox.scrollHeight;
}

// Refresh top HUD stats
function updateHUD() {
  document.getElementById("stat-hp").textContent = `${state.hp}/${state.maxHp}`;
  document.getElementById("stat-ap").textContent = `${state.ap}/${state.maxAp}`;
  document.getElementById("stat-rads").textContent = state.rads;
}

// Render the 9x9 Wasteland Grid
function draw() {
  ctx.fillStyle = "#070907";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const tile = state.map[y][x];
      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;

      // Subtle grid lines
      ctx.strokeStyle = "#1f1800";
      ctx.strokeRect(px, py, TILE_SIZE, TILE_SIZE);

      if (tile === 1) {
        // Ruined Concrete Wall
        ctx.fillStyle = "#4a3500";
        ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
      } else if (tile === 2) {
        // Scavengeable Loot Crate
        ctx.fillStyle = "#ffb000";
        ctx.font = "bold 18px Courier New";
        ctx.fillText("[?]", px + 4, py + 26);
      } else if (tile === 3) {
        // Radiation Hot Spot
        ctx.fillStyle = "#a37000";
        ctx.font = "bold 18px Courier New";
        ctx.fillText("(~)", px + 4, py + 26);
      }
    }
  }

  // Draw Survivor (@)
  const playerPx = state.player.x * TILE_SIZE;
  const playerPy = state.player.y * TILE_SIZE;
  ctx.fillStyle = "#ffb000";
  ctx.font = "bold 24px Courier New";
  ctx.fillText("@", playerPx + 12, playerPy + 28);
}

// Tap-to-Move on Canvas
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const clickX = Math.floor(((e.clientX - rect.left) * scaleX) / TILE_SIZE);
  const clickY = Math.floor(((e.clientY - rect.top) * scaleY) / TILE_SIZE);

  // Only allow moving 1 tile at a time (up, down, left, right)
  const dist = Math.abs(clickX - state.player.x) + Math.abs(clickY - state.player.y);
  if (dist !== 1) {
    log("TAP AN ADJACENT TILE TO MOVE.");
    return;
  }

  if (state.ap <= 0) {
    log("OUT OF AP! TAP [WAIT] TO RECOVER.");
    return;
  }

  const targetTile = state.map[clickY][clickX];
  if (targetTile === 1) {
    log("PATH BLOCKED BY CHARRED RUBBLE.");
    return;
  }

  // Move player and spend 1 AP
  state.player.x = clickX;
  state.player.y = clickY;
  state.ap -= 1;

  // Check tile events
  if (targetTile === 2) {
    state.map[clickY][clickX] = 0;
    state.inventory.push("CARBON FILTER");
    log("SCAVENGED: [CARBON FILTER] ADDED TO PACK.");
  } else if (targetTile === 3) {
    state.rads += 5;
    log("GEIGER CLICKING! +5 RADS ABSORBED.");
  }

  updateHUD();
  draw();
});

// Terminal Button Controls
document.getElementById("btn-wait").addEventListener("click", () => {
  state.ap = state.maxAp;
  log("RESTED. ACTION POINTS RESTORED TO MAX.");
  updateHUD();
});

document.getElementById("btn-inv").addEventListener("click", () => {
  log(`PACK: ${state.inventory.join(", ")}`);
});

document.getElementById("btn-stat").addEventListener("click", () => {
  log(`SURVIVOR // HP:${state.hp} AP:${state.ap} RADS:${state.rads}`);
});

document.getElementById("btn-audio").addEventListener("click", (e) => {
  const isOff = e.target.textContent.includes("OFF");
  e.target.textContent = isOff ? "AUDIO: ON" : "AUDIO: OFF";
  log(isOff ? "AUDIO SYSTEM PRIMED." : "AUDIO MUTED.");
});

// Boot Game
updateHUD();
draw();
log("TAP ADJACENT TILES TO EXPLORE SECTOR 0.");
