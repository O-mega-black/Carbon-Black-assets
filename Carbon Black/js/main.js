const SAVE_KEY = "carbon_black_save_v1";

// Active Game State
let gameState = {
  character: null, // "ADRIAN" or "CASSANDRA"
  gender: null     // "M" or "F"
};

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

// Intro Crawl & Dialogue Choice Elements
const introTextEl = document.getElementById("intro-text");
const introTextBox = document.getElementById("intro-text-box");
const btnSkipIntro = document.getElementById("btn-skip-intro");
const dialogueChoices = document.getElementById("dialogue-choices");
const btnChooseAdrian = document.getElementById("btn-choose-adrian");
const btnChooseCassandra = document.getElementById("btn-choose-cassandra");

let isPlaying = false;
let typingTimer = null;

// Opening Lore Script
const introLore = `WAR DID NOT END OUR WORLD WITH A BANG. IT ENDED WITH A CHOKE. A LAST GASP OF BREATH, THE LUNGS OF THE PLANET ITSELF CAPSIZING UNDER THE WEIGHT OF GREED CORRUPTION AND POLLUTION.

IN THE WINTER OF 2040, THE GREAT REFINERIES AND AI DATA CENTERS BEGAN CHOKING OUT THE PLANET BY THEN IT WAS TOO LATE. ALONG THE NORTHERN BELT IGNITED. BILLIONS OF TONS OF SYNTHETIC FUEL AND INDUSTRIAL CARBON WERE HURLED INTO THE STRATOSPHERE.

THE SUN VANISHED BEHIND A PERMANENT SHROUD OF BLACK SOOT. TEMPERATURES PLUMMETED AND THEN SKYROCKETED TEMPERATURES SO EXTREME IN EITHER DIRECTION. ACIDIC ASH FELL LIKE SNOW LITTLE DID WE KNOW THAT THE POLLUTION WOULD HAVE A PERMANENT EFFECT.

THE SURFACE IS BOTH A FROZEN WASTELAND AND A HELLISH APOCALYPTIC BONFIRE, THIS AWAKENED ALL MANNER OF DISEASE FROM THE PRIMORDIAL GLACIERS AND PERMAFROST, SOCIETY DEVOLVED PEOPLE BEGAN RAIDING OTHERS AND SCAVENGING AND WHEN IT CAME DOWN TO IT CRIMES AGAINST NATURE, THIS TOXIC SLAG HEAP IS KNOWN ONLY AS THE BIG BLACK.

DO NOT TRUST THE SILENCE THERE ARE THINGS IN THE MIST. THERE'S A WAY TO REVERSE IT. BEFORE EVERYTHING FELL AND THE LAW OF THE JUNGLE BECAME THE GOING NORM, THERE WAS A CRAZY MAD SCIENTIST CLAIMED HE HAD IT ALL FIGURED OUT, THAT HE COULD BUILD A MACHINE THAT WOULD GET RID OF THE SMOG AND POLLUTION.

BUT THERE I GO PRATTLING ON AGAIN. WHAT DID YOU SAY YOUR NAME WAS AGAIN???`;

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
  dialogueChoices.classList.add("hidden");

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
  }, 30);
}

function finishIntroCrawl() {
  clearInterval(typingTimer);
  introTextEl.textContent = introLore;
  introTextBox.scrollTop = introTextBox.scrollHeight;
  btnSkipIntro.classList.add("hidden");
  dialogueChoices.classList.remove("hidden");
}

function selectCharacter(name, gender) {
  gameState.character = name;
  gameState.gender = gender;

  // Save initial selection so LOAD GAME becomes active
  localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
  refreshSaveStatus();

  // Visual confirmation inside the dialogue box
  dialogueChoices.innerHTML = `<div class="dialogue-btn">> IDENTITY CONFIRMED: ${name} (${gender === "M" ? "♂" : "♀"})</div>`;
  // Next step: load character sprite & S.P.E.C.I.A.L. stats or transition to map!
}

// 1. NEW GAME -> Launch Narrative Crawl
btnNew.addEventListener("click", () => {
  startIntroCrawl();
});

btnSkipIntro.addEventListener("click", () => {
  finishIntroCrawl();
});

btnChooseAdrian.addEventListener("click", () => {
  selectCharacter("ADRIAN", "M");
});

btnChooseCassandra.addEventListener("click", () => {
  selectCharacter("CASSANDRA", "F");
});

// 2. LOAD GAME
btnLoad.addEventListener("click", () => {
  const savedData = localStorage.getItem(SAVE_KEY);
  if (savedData) {
    gameState = JSON.parse(savedData);
    btnLoad.textContent = `LOADED: ${gameState.character}`;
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
                             
