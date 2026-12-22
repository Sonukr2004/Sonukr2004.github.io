// ===== Mobile Navigation =====
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenuOpen(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

navToggle.addEventListener("click", () => {
  setMenuOpen(!navLinks.classList.contains("open"));
});

// Close mobile menu when clicking a link or pressing Escape
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks.classList.contains("open")) {
    setMenuOpen(false);
    navToggle.focus();
  }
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
    title: "Smart Adaptive Traffic Optimisation System",
    tag: "React • Python • PyTorch • YOLOv8 • FastAPI",
    description:
      "Full-stack adaptive traffic simulation with a DQN-based RL agent that dynamically assigns green light durations based on real-time lane density, with ambulance and emergency vehicle priority. YOLOv8 vehicle detection feeds live counts into the RL agent, with a FastAPI backend for session management and a metrics dashboard comparing Dynamic (RL) vs Static signal timing.",
    links: [
      { label: "GitHub Profile", url: "https://github.com/Sonukr2004?tab=repositories" },
    ],
  },
  {
    title: "CloudCraft Studio — AI-Powered Media SaaS",
    tag: "Next.js 14 • Cloudinary • Clerk • Prisma • NeonDB",
    description:
      "Full-stack media SaaS with video compression (up to 50% size reduction) and social media image resizing, bypassing Vercel's 4.5MB serverless limit via direct browser-to-Cloudinary uploads. AI chat assistant with multi-model fallback (Llama 3.3 70B, Mistral, Qwen) via OpenRouter, plus a daily quiz game with top-5 leaderboard using UTC-based daily restrictions.",
    links: [
      { label: "GitHub Profile", url: "https://github.com/Sonukr2004?tab=repositories" },
    ],
  },
  {
    title: "3D Face Reconstruction & Authentication System",
    tag: "Python • Streamlit • OpenCV • MediaPipe • AWS",
    description:
      "Real-time 3D facial landmark reconstruction pipeline using MediaPipe Face Mesh (468 landmarks) with four live visual modes (Neon, Heatmap, Hologram, Wireframe) and .OBJ/.PLY/.NPY export support. Face authentication simulating Apple Face ID and Windows Hello using OpenCV's SFace (128-D embeddings) and YuNet DNN detector, deployed on AWS EC2 with PM2 process management.",
    links: [
      { label: "GitHub Profile", url: "https://github.com/Sonukr2004?tab=repositories" },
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
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = "Sending...";
  btn.disabled = true;

  // If using Formspree, the form submits normally. The reset below only runs
  // if the form action is still the placeholder (simulation mode).
  if (contactForm.action.includes("YOUR_FORM_ID")) {
    e.preventDefault();
    setTimeout(() => {
      btn.textContent = "Message Sent! ✓";
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        contactForm.reset();
      }, 1500);
    }, 1000);
  }
});

// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();