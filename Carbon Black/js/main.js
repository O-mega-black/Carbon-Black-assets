const SAVE_KEY = "carbon_black_save_v1";

const bgMusic = document.getElementById("bg-music");
const btnNew = document.getElementById("btn-new");
const btnLoad = document.getElementById("btn-load");
const btnSettings = document.getElementById("btn-settings");
const btnHarakiri = document.getElementById("btn-harakiri");

const modalSettings = document.getElementById("modal-settings");
const btnSound = document.getElementById("btn-sound");
const btnCloseSettings = document.getElementById("btn-close-settings");

const modalHarakiri = document.getElementById("modal-harakiri");
const harakiriMsg = document.getElementById("harakiri-msg");
const btnConfirmWipe = document.getElementById("btn-confirm-wipe");
const btnCancelWipe = document.getElementById("btn-cancel-wipe");

let isPlaying = false;

// Check if a saved game exists
function refreshSaveStatus() {
  const savedData = localStorage.getItem(SAVE_KEY);
  if (savedData) {
    btnLoad.disabled = false;
    btnLoad.textContent = "LOAD GAME";
  } else {
    btnLoad.disabled = true;
    btnLoad.textContent = "LOAD GAME (EMPTY)";
  }
}

// Audio Toggle inside Settings
function toggleAudio() {
  if (!isPlaying) {
    bgMusic.volume = 0.7;
    bgMusic.play().then(() => {
      isPlaying = true;
      btnSound.textContent = "SOUND: ON";
    }).catch((err) => {
      console.log("Audio blocked until tap:", err);
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    btnSound.textContent = "SOUND: OFF";
  }
}

// 1. NEW GAME
btnNew.addEventListener("click", () => {
  btnNew.textContent = "INITIALIZING...";
  // Next step: open S.P.E.C.I.A.L. character creation or Sector 0 map
});

// 2. LOAD GAME
btnLoad.addEventListener("click", () => {
  const savedData = localStorage.getItem(SAVE_KEY);
  if (savedData) {
    btnLoad.textContent = "RESTORING SAVE...";
    // Next step: parse savedData and jump straight into gameplay
  }
});

// 3. SETTINGS MENU
btnSettings.addEventListener("click", () => {
  modalSettings.classList.remove("hidden");
});

btnSound.addEventListener("click", toggleAudio);

btnCloseSettings.addEventListener("click", () => {
  modalSettings.classList.add("hidden");
});

// 4. HARAKIRI (WIPE SAVE)
btnHarakiri.addEventListener("click", () => {
  harakiriMsg.textContent = "PERMANENTLY WIPE ALL SAVED DATA?";
  btnConfirmWipe.style.display = "block";
  modalHarakiri.classList.remove("hidden");
});

btnConfirmWipe.addEventListener("click", () => {
  localStorage.removeItem(SAVE_KEY);
  harakiriMsg.textContent = "SAVE DATA OBLITERATED.";
  btnConfirmWipe.style.display = "none";
  refreshSaveStatus();
});

btnCancelWipe.addEventListener("click", () => {
  modalHarakiri.classList.add("hidden");
});

// Initialize Menu State
refreshSaveStatus();
