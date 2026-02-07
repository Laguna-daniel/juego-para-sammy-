const game = document.getElementById("game");
const player = document.getElementById("player");
const message = document.getElementById("message");
const counter = document.getElementById("counter");
const final = document.getElementById("final");

let playerX = 10;
let collected = 0;

// Cosas bonitas (TÚ LAS CAMBIAS)
const things = [
  "Tu sonrisa 💖",
  "Tu risa ✨",
  "Tu forma de ser 🌸",
  "Tus ojos 👀",
  "Tu voz 🎵",
  "Tu bondad 💕",
  "Tu alegría 🌈",
  "Tu paciencia 🌼",
  "Tu apoyo 🤍",
  "Tu forma de querer 💞"
];

function createItem(text, x) {
  const item = document.createElement("div");
  item.classList.add("item");
  item.style.left = x + "px";
  item.innerHTML = "⭐";
  item.dataset.text = text;
  game.appendChild(item);
}

things.forEach((t, i) => {
  createItem(t, 50 + i * 50);
});

function move(direction) {
  if (direction === "right") playerX += 20;
  if (direction === "left") playerX -= 20;

  if (playerX < 0) playerX = 0;
  if (playerX > game.offsetWidth - 80)
    playerX = game.offsetWidth - 80;

  player.style.left = playerX + "px";
  checkCollision();
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") move("right");
  if (e.key === "ArrowLeft") move("left");
});

function checkCollision() {
  document.querySelectorAll(".item").forEach(item => {
    const itemX = item.offsetLeft;
    if (Math.abs(playerX - itemX) < 40) {
      message.innerText = item.dataset.text;
      item.remove();
      collected++;
      counter.innerText = `Objetos: ${collected} / 10`;

      if (collected === 10) endGame();
    }
  });
}

function endGame() {
  message.innerText = "✨ Todo esto es por ti ✨";
  final.classList.remove("hidden");
}
