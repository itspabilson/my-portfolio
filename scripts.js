// 1. Dark Mode Toggle + lưu trạng thái vào localStorage
const themeToggleBtn = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  rootElement.setAttribute("data-theme", "dark");
  if (themeToggleBtn) themeToggleBtn.textContent = "☀️";
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = rootElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      rootElement.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "light");
      themeToggleBtn.textContent = "🌙";
    } else {
      rootElement.setAttribute("data-theme", "dark");
      localStorage.setItem("portfolio-theme", "dark");
      themeToggleBtn.textContent = "☀️";
    }
  });
}

// 2. Animation khi cuộn trang bằng Intersection Observer
const revealElements = document.querySelectorAll(".reveal");

const scrollObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealElements.forEach((el) => scrollObserver.observe(el));