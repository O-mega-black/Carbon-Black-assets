const SAVE_KEY = "carbon_black_save_v1";

// Screens
const titleScreen = document.getElementById("title-screen");
const introScreen = document.getElementById("intro-screen");

// Title Menu Elements
const bgMusic = document.getElementById("bg-music");
const btnNew = document.getElementById("btn-new");
const btnLoad = document.getElementById("btn-load");
const btnSettings = document.getElementById("btn-settings");
const btnHarakiri = document.getElementById("btn-harakiri");

// Modals
const modalSettings = document.getElementById("modal-settings");
const btnSound = document.getElementById("btn-sound");
const btnCloseSettings = document.getElementById("btn-close-settings");

const modalHarakiri = document.getElementById("modal-harakiri");
const harakiriMsg = document.getElementById("harakiri-msg");
const btnConfirmWipe = document.getElementById("btn-confirm-wipe");
const btnCancelWipe = document.getElementById("btn-cancel-wipe");

// Intro Crawl Elements
const introTextEl = document.getElementById("intro-text");
const introTextBox = document.getElementById("intro-text-box");
const btnSkipIntro = document.getElementById("btn-skip-intro");
const btnContinueIntro = document.getElementById("btn-continue-intro");

let isPlaying = false;
let typingTimer = null;

// Opening Lore Script
const introLore = `WAR DID NOT END WITH A BANG. IT ENDED WITH A CHOKE.

IN THE AUTUMN OF 2098, THE GREAT REFINERIES ALONG THE NORTHERN BELT IGNITED. BILLIONS OF TONS OF SYNTHETIC FUEL AND INDUSTRIAL CARBON WERE HURLED INTO THE STRATOSPHERE.

THE SUN VANISHED BEHIND A PERMANENT SHROUD OF BLACK SOOT. TEMPERATURES PLUMMETED. ACIDIC ASH FELL LIKE SNOW FOR SEVEN YEARS.

FIFTY-ONE YEARS LATER, THE SURFACE IS A FROZEN, TOXIC SLAG HEAP KNOWN ONLY AS THE CARBON WASTES.

YOUR BUNKER'S AIR SCRUBBERS HAVE FINALLY FAILED. WITH ONLY A CRACKED RESPIRATOR AND SCAVENGED RATIONS, THE BLAST DOORS UNSEAL.

SURVIVE THE ASH. FIND CLEAN AIR. DO NOT TRUST THE SILENCE.`;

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

// Typewriter Function for Intro Crawl
function startIntroCrawl() {
  titleScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");

  introTextEl.textContent = "";
  btnSkipIntro.classList.remove("hidden");
  btnContinueIntro.classList.add("hidden");

  let index = 0;
  clearInterval(typingTimer);

  typingTimer = setInterval(() => {
    if (index < introLore.length) {
      introTextEl.textContent += introLore.charAt(index);
      index++;
      introTextBox.scrollTop = introTextBox.scrollHeight;
    } else {
      finishIntroCrawl();
    }
  }, 32); // Typing speed in milliseconds
}

function finishIntroCrawl() {
  clearInterval(typingTimer);
  introTextEl.textContent = introLore;
  introTextBox.scrollTop = introTextBox.scrollHeight;
  btnSkipIntro.classList.add("hidden");
  btnContinueIntro.classList.remove("hidden");
}

// 1. NEW GAME -> Launch Narrative Crawl
btnNew.addEventListener("click", () => {
  startIntroCrawl();
});

btnSkipIntro.addEventListener("click", () => {
  finishIntroCrawl();
});

btnContinueIntro.addEventListener("click", () => {
  btnContinueIntro.textContent = "BOOTING CHARACTER PROTOCOL...";
  // Next step: transition to Character Creation or Wasteland Map!
});

// 2. LOAD GAME
btnLoad.addEventListener("click", () => {
  const savedData = localStorage.getItem(SAVE_KEY);
  if (savedData) {
    btnLoad.textContent = "RESTORING SAVE...";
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
