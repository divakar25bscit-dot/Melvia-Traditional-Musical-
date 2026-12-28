/* ==========================================================================
   Traditional Musical Instruments Guide — Application Script
   ========================================================================== */

// Instrument data
const instruments = [
  {
    id: 1,
    name: "Sitar",
    category: "String",
    origin: "India 🇮🇳",
    description:
      "A plucked stringed instrument used in Hindustani classical music, known for its distinctive resonant sound and long neck.",
  },
  {
    id: 2,
    name: "Djembe",
    category: "Percussion",
    origin: "West Africa 🇲🇱",
    description:
      "A rope-tuned skin-covered goblet drum played with bare hands, traditionally used in social gatherings and ceremonies.",
  },
  {
    id: 3,
    name: "Didgeridoo",
    category: "Wind",
    origin: "Australia 🇦🇺",
    description:
      "A wooden wind instrument developed by Indigenous Australians, producing a deep drone through circular breathing.",
  },
  {
    id: 4,
    name: "Balalaika",
    category: "String",
    origin: "Russia 🇷🇺",
    description:
      "A Russian stringed instrument with a triangular body and three strings, often played in folk ensembles.",
  },
  {
    id: 5,
    name: "Shamisen",
    category: "String",
    origin: "Japan 🇯🇵",
    description:
      "A three-stringed traditional Japanese instrument played with a plectrum, commonly used in kabuki theater.",
  },
  {
    id: 6,
    name: "Bagpipes",
    category: "Wind",
    origin: "Scotland 🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    description:
      "A wind instrument using enclosed reeds fed from a constant reservoir of air in the form of a bag.",
  },
  {
    id: 7,
    name: "Kalimba",
    category: "Percussion",
    origin: "Zimbabwe 🇿🇼",
    description:
      "A thumb piano consisting of a wooden board with attached staggered metal tines, played by plucking with the thumbs.",
  },
  {
    id: 8,
    name: "Oud",
    category: "String",
    origin: "Middle East 🇸🇦",
    description:
      "A pear-shaped stringed instrument commonly used in Middle Eastern music, ancestor of the European lute.",
  },
  {
    id: 9,
    name: "Hang Drum",
    category: "Percussion",
    origin: "Switzerland 🇨🇭",
    description:
      "A modern handpan instrument made of two half-shells of deep drawn, nitrided steel sheet glued together.",
  },
];

// DOM elements
const instrumentsGrid = document.getElementById("instrumentsGrid");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navLinksItems = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");
const statNumbers = document.querySelectorAll("[data-target]");
const yearEl = document.getElementById("year");

// Render instrument cards
function renderInstruments(filterCategory = null) {
  instrumentsGrid.innerHTML = "";

  const filtered =
    filterCategory === null
      ? instruments
      : instruments.filter((inst) => inst.category === filterCategory);

  filtered.forEach((instrument) => {
    const card = document.createElement("article");
    card.className = "instrument-card";

    card.innerHTML = `
      <div class="instrument-image">
        <span class="instrument-placeholder">🎵</span>
        <span class="instrument-badge">${instrument.category}</span>
      </div>
      <div class="instrument-content">
        <span class="instrument-category">${instrument.category}</span>
        <h3>${instrument.name}</h3>
        <p>${instrument.description}</p>
        <div class="instrument-footer">
          <span class="origin-tag">📍 ${instrument.origin}</span>
          <a href="#" class="btn btn-outline btn-sm" style="font-size:0.75rem;padding:0.5rem 1rem;">Learn More</a>
        </div>
      </div>
    `;

    instrumentsGrid.appendChild(card);
  });
}

// Mobile navigation toggle
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);

  // Animate hamburger bars
  const bars = document.querySelectorAll(".nav-toggle-bar");
  if (isOpen) {
    bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    bars[1].style.opacity = "0";
    bars[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    bars[0].style.transform = "none";
    bars[1].style.opacity = "1";
    bars[2].style.transform = "none";
  }
});

// Close mobile nav when clicking a link
navLinksItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    const bars = document.querySelectorAll(".nav-toggle-bar");
    bars[0].style.transform = "none";
    bars[1].style.opacity = "1";
    bars[2].style.transform = "none";
  });
});

// Category filtering
document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const category = card.getAttribute("data-category");

    // Update active state
    document.querySelectorAll(".category-card").forEach((c) => {
      c.style.opacity = "0.6";
      c.style.transform = "scale(0.98)";
    });
    card.style.opacity = "1";
    card.style.transform = "scale(1)";

    renderInstruments(category);
  });
});

// Reset filter on section scroll (optional enhancement)
window.addEventListener("scroll", () => {
  // Back to top visibility
  if (window.scrollY > 300) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animated counting numbers
function animateStats() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const finalValue = +target.getAttribute("data-target");
          const duration = 2000; // ms
          const increment = finalValue / (duration / 16);
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= finalValue) {
              target.textContent = finalValue.toLocaleString();
              clearInterval(timer);
            } else {
              target.textContent = Math.floor(current).toLocaleString();
            }
          }, 16);

          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((stat) => observer.observe(stat));
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  yearEl.textContent = new Date().getFullYear();
  renderInstruments();
  animateStats();
});
