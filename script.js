const screens = [
  "screen-password",
  "screen-camera",
  "screen-gifts",
  "screen-letter",
  "screen-memories",
  "screen-song",
  "screen-final"
];

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const passwordError = document.getElementById("passwordError");

unlockBtn.addEventListener("click", () => {
  if (passwordInput.value === "0106") {
    passwordError.textContent = "";
    showScreen("screen-camera");
  } else {
    passwordError.textContent = "Wrong code. Try again.";
  }
});

passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") unlockBtn.click();
});

const cameraBtn = document.getElementById("cameraBtn");
const photoPopup = document.getElementById("photoPopup");
const toGiftsBtn = document.getElementById("toGiftsBtn");

cameraBtn.addEventListener("click", () => {
  cameraBtn.style.transform = "scale(0.96)";
  setTimeout(() => {
    photoPopup.classList.remove("hidden");
  }, 250);
});

toGiftsBtn.addEventListener("click", () => showScreen("screen-gifts"));

const car = document.getElementById("car");
const giftElements = document.querySelectorAll(".gift");

giftElements.forEach((gift, index) => {
  gift.addEventListener("mouseenter", () => {
    if (window.innerWidth > 800) {
      car.style.left = `${15 + index * 31}%`;
    }
  });

  gift.addEventListener("click", () => {
    const type = gift.dataset.gift;
    if (type === "letter") showScreen("screen-letter");
    if (type === "memories") showScreen("screen-memories");
    if (type === "song") showScreen("screen-song");
  });
});

document.getElementById("toMemoriesBtn").addEventListener("click", () => showScreen("screen-memories"));

const miniCamera = document.getElementById("miniCamera");
const memoriesPanel = document.getElementById("memoriesPanel");

miniCamera.addEventListener("click", () => {
  memoriesPanel.classList.remove("hidden");
});

document.getElementById("toSongBtn").addEventListener("click", () => {
  showScreen("screen-song");
});

document.getElementById("toFinalBtn").addEventListener("click", () => {
  showScreen("screen-final");
});

document.getElementById("birthdaySong").addEventListener("play", () => {
  const audio = document.getElementById("birthdaySong");
  audio.volume = 0.7;
});
