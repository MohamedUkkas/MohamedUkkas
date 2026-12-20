const canvas = document.getElementById("field");
const ctx = canvas.getContext("2d");
let width, height, particles;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({ length: Math.min(90, Math.floor(width / 16)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12,
    r: Math.random() * 1.2 + 0.3
  }));
}

function drawField() {
  ctx.clearRect(0, 0, width, height);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = width;
    if (p.x > width) p.x = 0;
    if (p.y < 0) p.y = height;
    if (p.y > height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(199,255,61,.32)";
    ctx.fill();
  }
  requestAnimationFrame(drawField);
}

resize();
drawField();
window.addEventListener("resize", resize);

const cursor = document.querySelector(".cursor");
window.addEventListener("mousemove", (event) => {
  cursor.style.left = event.clientX + "px";
  cursor.style.top = event.clientY + "px";
});
document.querySelectorAll("a, [data-tilt]").forEach((item) => {
  item.addEventListener("mouseenter", () => cursor.classList.add("active"));
  item.addEventListener("mouseleave", () => cursor.classList.remove("active"));
});

const stage = document.getElementById("profileStage");
const heroVisual = document.querySelector(".hero-visual");
heroVisual.addEventListener("mousemove", (event) => {
  if (window.innerWidth < 721) return;
  const rect = heroVisual.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  stage.style.transform = `rotateY(${x * 14}deg) rotateX(${y * -10}deg)`;
});
heroVisual.addEventListener("mouseleave", () => {
  stage.style.transform = "rotateY(0deg) rotateX(0deg)";
});

document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 721) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 5}deg) rotateX(${y * -5}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0)";
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
