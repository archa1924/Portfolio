/* ==========================================================
   script.js : EDIT THE DATA BELOW to personalise your portfolio.
   Everything marked SAMPLE is a placeholder, NOT a real achievement.
   ========================================================== */

// ---------- 1. YOUR DATA ----------
const skills = {
  "Programming Languages": ["C", "Python", "Java", "JavaScript"],
  "Web Development": ["HTML", "CSS", "JavaScript"],
  "CS Fundamentals": ["Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks", "Operating Systems"],
  "Tools & Platforms": ["Git & GitHub", "VS Code", "MySQL", "Linux basics"]
};

// category, title, desc, date, link ("" if none)
const achievements = [
  ["Academic", "SAMPLE: Semester Result", "Replace with your real semester result or academic recognition.", "Year 1, Sem 1", ""],
  ["Academic", "SAMPLE: Subject Recognition", "Add a subject topper mention or department recognition, if you earned one.", "20XX", ""],
  ["Programming", "SAMPLE: HackerRank Problems", "Write how many problems you solved and in which language.", "20XX", "https://www.hackerrank.com/"],
  ["Programming", "SAMPLE: Beginner Challenge", "Describe a coding challenge or competition you took part in.", "20XX", ""],
  ["Projects", "SAMPLE: Portfolio Website", "This website can count once you finish and publish it.", "20XX", ""],
  ["Projects", "SAMPLE: Mini Project", "Add a calculator, student system or database app you built.", "20XX", ""],
  ["Technical Events", "SAMPLE: Hackathon / Workshop", "Add an event you attended, presented at or took part in.", "20XX", ""],
  ["Learning", "SAMPLE: Online Course", "Add an NPTEL or other course you completed, and the certificate.", "20XX", "https://nptel.ac.in/"],
  ["Leadership", "SAMPLE: Volunteering", "Add event volunteering, club membership or a peer-learning session.", "20XX", ""]
];

// title, description, tech, github link, demo link
const projects = [
  ["Personal Portfolio Website", "The site you are looking at, built from scratch.", "HTML, CSS, JavaScript"],
  ["Simple Calculator", "Basic arithmetic with a clean on-screen keypad.", "HTML, CSS, JavaScript"],
  ["Student Record Management", "Add, search, update and delete student records.", "Python"],
  ["To-Do List App", "Add and tick off tasks in the browser.", "JavaScript"],
  ["Library Management System", "Track books and members in a database.", "Python, MySQL"],
  ["Number Guessing Game", "Guess the secret number with hints.", "Python"],
  ["Tic-Tac-Toe Game", "Two-player game with win detection.", "HTML, CSS, JavaScript"]
].map(p => [...p, "https://github.com/your-username/repo-name", "https://your-username.github.io/demo"]);

// title, organisation, date
const certs = [
  ["SAMPLE: Programming Certificate", "Issuing organisation", "Month 20XX"],
  ["SAMPLE: Python Certification", "Issuing organisation", "Month 20XX"],
  ["SAMPLE: Web Development Certificate", "Issuing organisation", "Month 20XX"],
  ["SAMPLE: Database Certification", "Issuing organisation", "Month 20XX"],
  ["SAMPLE: Technical Workshop", "College / organiser", "Month 20XX"],
  ["SAMPLE: Online Course Completion", "Platform name", "Month 20XX"]
];

// title, type, date
const activities = [
  ["SAMPLE: College Workshop", "Workshop", "20XX"],
  ["SAMPLE: Technical Seminar", "Seminar", "20XX"],
  ["SAMPLE: Hackathon / Coding Bootcamp", "Hackathon", "20XX"],
  ["SAMPLE: Tech Fest", "Tech fest", "20XX"],
  ["SAMPLE: Department Activity / Volunteering", "Volunteering", "20XX"],
  ["SAMPLE: Peer-Learning Session", "Peer learning", "20XX"]
];

// ---------- 2. SMALL HELPERS ----------
const $ = id => document.getElementById(id);
// Makes text safe before putting it in HTML
const safe = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// ---------- 3. BUILD SECTIONS FROM THE DATA ----------
// Skills (each chip has a remove button)
function drawSkills() {
  $("skillsBox").innerHTML = Object.entries(skills).map(([group, list]) => `
    <div class="card"><h3>${safe(group)}</h3><div class="chips">
      ${list.map(s => `<span class="chip">${safe(s)}<button aria-label="Remove ${safe(s)}" data-g="${safe(group)}" data-s="${safe(s)}">×</button></span>`).join("")}
    </div></div>`).join("");
}
$("skillsBox").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  skills[b.dataset.g] = skills[b.dataset.g].filter(s => s !== b.dataset.s);
  if (!skills[b.dataset.g].length) delete skills[b.dataset.g];
  drawSkills();
});

// Achievements with category filter
function drawAchievements(cat = "All") {
  const shown = achievements.filter(a => cat === "All" || a[0] === cat);
  $("achGrid").innerHTML = shown.map(a => `
    <article class="card ach-card">
      <span class="tag t${cats.indexOf(a[0]) % 4}">${safe(a[0])}</span>
      <h3>${safe(a[1])}</h3><p>${safe(a[2])}</p>
      <span class="when">${safe(a[3])}</span>
      <div class="proof">Proof image placeholder</div>
      ${a[4] ? `<a href="${safe(a[4])}" target="_blank" rel="noopener">View link</a>` : ""}
      ${a[1].startsWith("SAMPLE") ? '<span class="sample">Sample placeholder, replace with a real achievement</span>' : ""}
    </article>`).join("");
}
const cats = ["All", ...new Set(achievements.map(a => a[0]))];
$("filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}">${c}</button>`).join("");
$("filters").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("on"));
  e.target.classList.add("on");
  drawAchievements(e.target.textContent);
});

// Projects (flip cards)
$("projGrid").innerHTML = projects.map(p => `
  <article class="card proj" tabindex="0">
    <div class="proj-in">
      <div class="face"><div class="shot">Preview image</div><h3>${safe(p[0])}</h3><p>${safe(p[1])}</p><span class="tech">${safe(p[2])}</span></div>
      <div class="face back"><h3>${safe(p[0])}</h3><p>Built with:<br><span class="tech">${safe(p[2])}</span></p>
        <div class="row"><a class="btn" href="${safe(p[3])}" target="_blank" rel="noopener">GitHub</a><a class="btn ghost" href="${safe(p[4])}" target="_blank" rel="noopener">Live Demo</a></div></div>
    </div>
  </article>`).join("");
// Flip on click / Enter (for touch screens and keyboards)
$("projGrid").addEventListener("click", e => { const c = e.target.closest(".proj"); if (c && !e.target.closest("a")) c.classList.toggle("flip"); });
$("projGrid").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("proj")) e.target.classList.toggle("flip"); });

// Certificates + preview window
$("certGrid").innerHTML = certs.map((c, i) => `
  <article class="card cert"><h3>${safe(c[0])}</h3><p>${safe(c[1])}</p><p class="when">${safe(c[2])}</p>
    <div class="proof">Image placeholder</div>
    <button class="btn" data-i="${i}">View Certificate</button></article>`).join("");
const modal = $("modal");
$("certGrid").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const c = certs[b.dataset.i];
  $("mTitle").textContent = c[0];
  $("mInfo").textContent = c[1] + " · " + c[2];
  modal.hidden = false; $("mClose").focus();
});
const closeModal = () => modal.hidden = true;
$("mClose").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// Activities timeline
$("actList").innerHTML = activities.map(a => `<li><b>${safe(a[0])}</b><span>${safe(a[1])} · ${safe(a[2])}</span></li>`).join("");

drawSkills(); drawAchievements();
$("year").textContent = new Date().getFullYear();

// ---------- 4. NAVIGATION ----------
// Hamburger menu
$("burger").onclick = () => {
  const open = $("menu").classList.toggle("open");
  $("burger").setAttribute("aria-expanded", open);
};
$("menu").addEventListener("click", e => { if (e.target.tagName === "A") $("menu").classList.remove("open"); });

// Highlight the link of the section on screen
const links = document.querySelectorAll(".menu a");
const sectionWatcher = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => sectionWatcher.observe(s));

// Back-to-top button
window.addEventListener("scroll", () => $("topBtn").classList.toggle("show", window.scrollY > 500));
$("topBtn").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// ---------- 5. ANIMATIONS ----------
// Reveal sections when they scroll into view
const revealer = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); revealer.unobserve(en.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => revealer.observe(el));

// Typing animation (change the phrases!)
const phrases = ["Aspiring Software Developer", "Curious Problem Solver", "Learning by Building"];
let pi = 0, ci = 0, deleting = false;
function type() {
  const word = phrases[pi];
  $("typed").textContent = word.slice(0, ci);
  ci += deleting ? -1 : 1;
  let delay = deleting ? 40 : 90;
  if (!deleting && ci > word.length) { deleting = true; delay = 1200; }
  else if (deleting && ci < 0) { deleting = false; ci = 0; pi = (pi + 1) % phrases.length; delay = 300; }
  setTimeout(type, delay);
}
type();

// Moving background shapes: circles, rings, squares and code symbols
// (change `count` for more or fewer, or edit `kinds` / `symbols`)
(function makeShapes() {
  const box = $("bgShapes");
  const count = window.innerWidth < 700 ? 10 : 18;
  const kinds = ["circle", "ring", "square", "code", "code"];
  const symbols = ["</>", "{ }", "01", "#", "py", "()", "=>", ";"];
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const size = 20 + Math.random() * 50;                 // 20 to 70 px
    s.className = "shape " + kind;
    s.style.width = s.style.height = size + "px";
    // pick a random shade from the palette
    const shades = ["var(--accent)", "var(--accent2)", "var(--rose)", "var(--mauve)", "var(--plum)"];
    s.style.setProperty("--c", shades[Math.floor(Math.random() * shades.length)]);
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDuration = 18 + Math.random() * 22 + "s";   // slow and calm
    s.style.animationDelay = -Math.random() * 30 + "s";          // start at different heights
    s.style.setProperty("--sway", (Math.random() * 120 - 60) + "px");
    if (kind === "code") {
      s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      s.style.fontSize = size * 0.6 + "px";
    }
    box.appendChild(s);
  }
})();

// ---------- 6. DARK / LIGHT MODE ----------
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $("themeBtn").textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}  // remember the choice
}
let saved = "light";
try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
setTheme(saved);
$("themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

// ---------- 7. CONTACT FORM VALIDATION ----------
// No server here, so the form only checks input, then opens your email app.
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const rules = {
    name: v("name").length >= 2 ? "" : "Enter your name (at least 2 letters).",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? "" : "Enter a valid email address.",
    subject: v("subject") ? "" : "Enter a subject.",
    message: v("message").length >= 10 ? "" : "Write at least 10 characters."
  };
  let ok = true;
  for (const k in rules) { $("e-" + k).textContent = rules[k]; if (rules[k]) ok = false; }
  if (!ok) { $("formMsg").textContent = ""; return; }
  $("formMsg").textContent = "Looks good! Opening your email app. (No message is sent from this page.)";
  const body = encodeURIComponent(v("message") + "\n\nFrom: " + v("name") + " (" + v("email") + ")");
  window.location.href = "mailto:your.email@example.com?subject=" + encodeURIComponent(v("subject")) + "&body=" + body;
  $("form").reset();
});
