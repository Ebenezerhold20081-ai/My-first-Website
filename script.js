// ---------- Storage helper (doesn't crash if storage is blocked) ----------
const store = {
  get(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }
};

// ---------- Theme toggle (remembered across all pages) ----------
function setupTheme() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let theme = store.get("theme") || (prefersDark ? "dark" : "light");

  function apply() {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    button.textContent = isDark ? "☀️" : "🌙";
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  button.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    store.set("theme", theme);
    apply();
  });

  apply();
}

setupTheme();

// ---------- Skills from an array (home page only) ----------
const skills = [
  { name: "HTML & CSS",     icon: "🌐", category: "Frontend",    level: 85 },
  { name: "JavaScript",     icon: "⚡", category: "Frontend",    level: 60 },
  { name: "Python",         icon: "🐍", category: "Programming", level: 65 },
  { name: "C++",            icon: "💻", category: "Programming", level: 55 },
  { name: "Arduino",        icon: "🔌", category: "Electronics", level: 70 },
  { name: "Circuit design", icon: "🔧", category: "Electronics", level: 60 },
  { name: "Git & GitHub",   icon: "🔀", category: "Tools",       level: 50 },
  { name: "Teamwork",       icon: "🤝", category: "Soft skill",  level: 80 }
];

function renderSkills() {
  const container = document.getElementById("skills-list");
  if (!container) return;               // this page has no skills section

  skills.forEach((skill) => {
    const card = document.createElement("article");
    card.className = "skill-card";
    card.innerHTML = `
      <div class="skill-top">
        <span class="skill-icon" aria-hidden="true">${skill.icon}</span>
        <h3 class="skill-name">${skill.name}</h3>
      </div>
      <p class="skill-category">${skill.category}</p>
      <div class="skill-bar" aria-hidden="true">
        <span class="skill-fill" style="--level: ${skill.level}%"></span>
      </div>
      <p class="skill-level">${skill.level}%</p>
    `;
    container.appendChild(card);
  });
}

renderSkills();

// ---------- Like buttons (projects page only) ----------
function setupLikes() {
  document.querySelectorAll(".like-btn").forEach((button) => {
    const id = button.dataset.id;
    const countEl = button.querySelector(".like-count");
    const icon = button.querySelector("span[aria-hidden]");

    let count = Number(store.get("likes:" + id)) || 0;
    let liked = store.get("liked:" + id) === "1";

    function render() {
      countEl.textContent = count;
      button.setAttribute("aria-pressed", String(liked));
      icon.textContent = liked ? "♥" : "♡";
    }

    button.addEventListener("click", () => {
      liked = !liked;
      count += liked ? 1 : -1;
      store.set("likes:" + id, count);
      store.set("liked:" + id, liked ? "1" : "0");
      render();
    });

    render();
  });
}

setupLikes();