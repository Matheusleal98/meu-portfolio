feather.replace();

// Tema Dark / Light com persistência
const html = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

function applyTheme(isDark) {
  html.classList.toggle("dark", isDark);
  themeIcon.setAttribute("data-feather", isDark ? "sun" : "moon");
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

// Navbar + Barra de progresso do scroll
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("scroll-progress");

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;

  if (scrollTop > 30) {
    navbar.classList.add("border-slate-200", "dark:border-slate-800/80", "shadow-sm");
    navbar.classList.remove("border-transparent");
  } else {
    navbar.classList.remove("border-slate-200", "dark:border-slate-800/80", "shadow-sm");
    navbar.classList.add("border-transparent");
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// Stagger automático em grupos
document.querySelectorAll("[data-reveal-group]").forEach((group) => {
  group.querySelectorAll("[data-reveal-item]").forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${index * 90}ms`);
  });
});

// Observer de scroll reveals
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll("[data-reveal], [data-reveal-group]").forEach((el) => {
  revealObserver.observe(el);
});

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

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeProjectModal();
  }
});
