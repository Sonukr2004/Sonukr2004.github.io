// ===== Mobile Navigation =====
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ===== Navbar scroll effect =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.padding = "0.6rem 0";
    navbar.style.background = "rgba(15, 23, 42, 0.95)";
  } else {
    navbar.style.padding = "1rem 0";
    navbar.style.background = "rgba(15, 23, 42, 0.8)";
  }
});

// ===== Projects data =====
const projects = [
  {
    title: "E-Commerce Platform",
    tag: "React • Node.js • Stripe",
    description:
      "A full-stack online store with product catalog, cart, and secure checkout using Stripe payments.",
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
  {
    title: "Task Management Dashboard",
    tag: "Vue.js • Firebase • Tailwind",
    description:
      "Collaborative task board with real-time updates, drag-and-drop, and team workspaces.",
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
  {
    title: "Weather App",
    tag: "JavaScript • OpenWeather API",
    description:
      "Minimalist weather application with 7-day forecast, location search, and dark mode.",
    links: [
      { label: "Live Demo", url: "#" },
      { label: "GitHub", url: "#" },
    ],
  },
];

const projectsGrid = document.getElementById("projects-grid");

projects.forEach((p) => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML = `
    <span class="project-tag">${p.tag}</span>
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <div class="project-links">
      ${p.links
        .map(
          (l) =>
            `<a href="${l.url}" target="_blank" rel="noopener">${l.label} →</a>`
        )
        .join("")}
    </div>
  `;
  projectsGrid.appendChild(card);
});

// ===== Contact form =====
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = "Sending...";
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = "Message Sent! ✓";
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      contactForm.reset();
    }, 1500);
  }, 1000);
});

// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();