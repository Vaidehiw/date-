const yesButton = document.querySelector("#yes-button");
const maybeButton = document.querySelector("#maybe-button");
const response = document.querySelector("#response");
const confettiLayer = document.querySelector("#confetti-layer");

const confettiColors = ["#f7a9bf", "#e8ddff", "#fff0bc", "#b8e4d3", "#f7c48b"];

yesButton.addEventListener("click", () => {
  response.textContent = "YAY! It's a date. I knew your schedule had excellent taste. 💕";
  launchConfetti();
});

maybeButton.addEventListener("click", () => {
  response.textContent = "Your schedule says: cancel everything, you're booked for cuteness. 📅";
});

function launchConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  for (let index = 0; index < 42; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--color", confettiColors[index % confettiColors.length]);
    piece.style.setProperty("--duration", `${1.6 + Math.random() * 1.8}s`);
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    piece.style.setProperty("--rotation", `${Math.random() * 360}deg`);
    confettiLayer.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}
