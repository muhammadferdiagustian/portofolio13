const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const loader = document.getElementById("pageLoader");

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("done"), 1350);
});

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Animasi elemen ketika masuk ke area layar.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal, .reveal-scale").forEach(el => revealObserver.observe(el));

// Progress bar di bagian atas halaman.
const progress = document.getElementById("scrollProgress");
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Angka statistik bertambah secara animatif.
const countObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const start = performance.now();
    const duration = 1400;
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    observer.unobserve(el);
  });
}, { threshold: 0.8 });
document.querySelectorAll("[data-count]").forEach(el => countObserver.observe(el));

// Menu aktif mengikuti section yang terlihat.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Efek cahaya mengikuti posisi pointer pada desktop.
const glow = document.getElementById("cursorGlow");
window.addEventListener("pointermove", event => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
}, { passive: true });

// Efek tilt lembut pada kartu utama dan tombol magnetik di desktop.
const tilt = document.querySelector(".tilt-card");
if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const visual = document.querySelector(".hero-visual");
  visual.addEventListener("pointermove", e => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    tilt.style.animationPlayState = "paused";
    tilt.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) rotate(2deg)`;
  });
  visual.addEventListener("pointerleave", () => {
    tilt.style.transform = "";
    tilt.style.animationPlayState = "running";
  });
  document.querySelectorAll(".magnetic").forEach(button => {
    button.addEventListener("pointermove", e => {
      const r = button.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      button.style.transform = `translate(${x * .12}px, ${y * .18}px)`;
    });
    button.addEventListener("pointerleave", () => button.style.transform = "");
  });
}
