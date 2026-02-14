const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const messageBox = document.getElementById("message");

canvas.width = innerWidth;
canvas.height = innerHeight;

addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});

const compliments = [
  "You make my world bloom",
  "Every moment with you shines",
  "You are my favorite feeling",
  "Love grows where you are",
  "You are pure magic",
  "My heart feels home with you",
  "You are endlessly beautiful"
];

class Rose {
  constructor(x) {
    this.x = x;
    this.y = canvas.height + 50;
    this.height = 0;
    this.maxHeight = 120 + Math.random() * 80;
    this.bloom = 0;
    this.phase = "grow";
    this.sway = Math.random() * Math.PI;
  }

  update() {
    this.sway += 0.02;

    if (this.phase === "grow") {
      this.height += 2;
      if (this.height >= this.maxHeight) {
        this.phase = "bloom";
      }
    }

    if (this.phase === "bloom") {
      this.bloom += 0.03;
      if (this.bloom > 1) this.bloom = 1;
    }
  }

  drawStem() {
    ctx.strokeStyle = "#2f7a4a";
    ctx.lineWidth = 4;
    ctx.beginPath();

    const swayOffset = Math.sin(this.sway) * 8;

    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x + swayOffset, this.y - this.height);
    ctx.stroke();
  }

  drawBloom() {
    if (this.bloom <= 0) return;

    const topX = this.x + Math.sin(this.sway) * 8;
    const topY = this.y - this.height;

    ctx.save();
    ctx.translate(topX, topY);
    ctx.scale(this.bloom, this.bloom);

    ctx.shadowBlur = 20;
    ctx.shadowColor = "rgba(255,80,120,0.8)";

    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, 12, 8, 16, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#ff4f7d";
      ctx.fill();
    }

    ctx.restore();
  }

  draw() {
    this.drawStem();
    this.drawBloom();
  }
}

class Leaf {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.speed = 1 + Math.random();
    this.size = 6 + Math.random() * 6;
  }

  update() {
    this.y += this.speed;
  }

  draw() {
    ctx.fillStyle = "rgba(120,255,160,0.5)";
    ctx.beginPath();
    ctx.ellipse(this.x, this.y, this.size, this.size / 2, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

let roses = [];
let leaves = [];
let clicks = 0;

function showMessage() {
  const text = compliments[Math.floor(Math.random() * compliments.length)];
  messageBox.textContent = text;
  messageBox.style.opacity = 1;

  setTimeout(() => {
    messageBox.style.opacity = 0;
  }, 3000);
}

canvas.addEventListener("click", e => {
  roses.push(new Rose(e.clientX));
  clicks++;

  showMessage();

  if (clicks > 8) {
    for (let i = 0; i < 5; i++) {
      roses.push(new Rose(Math.random() * canvas.width));
    }
  }
});

function spawnLeaf() {
  if (Math.random() < 0.1) leaves.push(new Leaf());
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  spawnLeaf();

  leaves.forEach((l, i) => {
    l.update();
    l.draw();
    if (l.y > canvas.height) leaves.splice(i, 1);
  });

  roses.forEach(r => {
    r.update();
    r.draw();
  });

  requestAnimationFrame(animate);
}

animate();