// Inicializa ícones Feather
feather.replace();

// Tema Dark / Light com persistência
const html = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

function applyTheme(isDark) {
  if (isDark) {
    html.classList.add("dark");
    themeIcon.setAttribute("data-feather", "sun");
  } else {
    html.classList.remove("dark");
    themeIcon.setAttribute("data-feather", "moon");
  }
  feather.replace();
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme ? savedTheme === "dark" : prefersDark);

themeToggle.addEventListener("click", () => {
  const isDark = !html.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  applyTheme(isDark);
});

// Navbar border/shadow ao rolar
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.classList.add("border-slate-200", "dark:border-slate-800/80", "shadow-sm");
    navbar.classList.remove("border-transparent");
  } else {
    navbar.classList.remove("border-slate-200", "dark:border-slate-800/80", "shadow-sm");
    navbar.classList.add("border-transparent");
  }
});

// Animação Reveal on Scroll
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealElements.forEach((el) => revealObserver.observe(el));

// Copiar e-mail com feedback visual
function copyEmail() {
  navigator.clipboard.writeText("matheussleal98@gmail.com").then(() => {
    const icon = document.getElementById("copy-icon");
    icon.setAttribute("data-feather", "check");
    feather.replace();
    setTimeout(() => {
      icon.setAttribute("data-feather", "copy");
      feather.replace();
    }, 2000);
  });
}

// Controle do Modal do Projeto em Destaque
const modal = document.getElementById("project-modal");

function openProjectModal() {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
