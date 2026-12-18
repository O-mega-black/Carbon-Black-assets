const bgMusic = document.getElementById("bg-music");
const soundBtn = document.getElementById("btn-sound");
const startBtn = document.getElementById("btn-start");

let isPlaying = false;

function toggleAudio() {
  if (!isPlaying) {
    bgMusic.volume = 0.7;
    bgMusic.play().then(() => {
      isPlaying = true;
      soundBtn.textContent = "SOUND: ON";
    }).catch((err) => {
      console.log("Audio waiting for user tap:", err);
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    soundBtn.textContent = "SOUND: OFF";
  }
}

soundBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleAudio();
});

document.getElementById("title-screen").addEventListener("click", () => {
  if (!isPlaying) {
    toggleAudio();
  }
});

startBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!isPlaying) toggleAudio();
  startBtn.textContent = "LOADING SECTOR 0...";
});
