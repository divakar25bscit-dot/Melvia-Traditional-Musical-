// Traditional Musical Instruments Guide — Categories Page Logic (Database-backed)

(function () {
  const db = window.db;
  const dbAuth = window.dbAuth;

  const els = {
    categoriesGrid: document.getElementById("categories-grid"),
    familyLegend: document.getElementById("family-legend"),
    categorySearch: document.getElementById("category-search"),
  };

  const categoryIcons = {
    Percussion: "🥁",
    String: "🎸",
    Wind: "🎷",
    Keyboard: "🎹",
    Brass: "🎺",
    Electronic: "🎛️",
  };

  const categoryDescriptions = {
    Percussion: "Instruments played by striking, shaking, or scraping — drums, rattles, and rhythm keepers from every culture.",
    String: "Instruments with vibrating strings, played by plucking, bowing, or strumming — from lutes to harps.",
    Wind: "Instruments played by blowing air through or across them — flutes, reed instruments, and horns.",
    Keyboard: "Instruments played using a keyboard interface to trigger notes and chords.",
    Brass: "Lip-vibrated instruments typically made of brass or metal, producing bold, resonant tones.",
    Electronic: "Instruments that generate or process sound using electronic circuits and components.",
  };

  const state = {
    instruments: [],
    categories: [],
    categorySearchQuery: "",
  };

  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  async function init() {
    state.instruments = await db.getInstruments();
    state.categories = await db.getCategories();
    renderFamilyLegend();
    renderCategories();

    if (els.categorySearch) {
      els.categorySearch.addEventListener("input", () => {
        state.categorySearchQuery = els.categorySearch.value.trim();
        renderCategories();
      });
    }
  }

  function getCategoryData() {
    const map = {};
    state.categories.forEach((cat) => {
      map[cat.name] = {
        name: cat.name,
        count: 0,
        icon: cat.emoji || categoryIcons[cat.name] || "🎵",
      };
    });

    state.instruments.forEach((inst) => {
      if (map[inst.category]) {
        map[inst.category].count += 1;
        map[inst.category].icon = categoryIcons[inst.category] || map[inst.category].icon;
      } else {
        map[inst.category] = { name: inst.category, count: 1, icon: categoryIcons[inst.category] || "🎵" };
      }
    });

    return Object.values(map).filter((c) => c.count > 0).sort((a, b) => b.count - a.count);
  }

  function renderFamilyLegend() {
    if (!els.familyLegend) return;
    const families = [...new Set(state.instruments.map((i) => i.category))].sort();
    els.familyLegend.innerHTML = "";
    families.forEach((family) => {
      const chip = document.createElement("span");
      chip.className = "family-chip";
      chip.textContent = `${categoryIcons[family] || "🎵"} ${family}`;
      chip.title = `${family} instruments`;
      els.familyLegend.appendChild(chip);
    });
  }

  function renderCategories() {
    if (!els.categoriesGrid) return;
    const categories = getCategoryData().filter((cat) =>
      cat.name.toLowerCase().includes(state.categorySearchQuery.toLowerCase())
    );
    els.categoriesGrid.innerHTML = "";

    if (categories.length === 0) {
      els.categoriesGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <h3 style="margin: 0 0 0.5rem; color: var(--color-text);">No categories found</h3>
          <p style="margin: 0;">Try adjusting your search terms.</p>
        </div>
      `;
      return;
    }

    categories.forEach((cat) => {
      const card = document.createElement("a");
      card.className = "category-card";
      card.href = `index.html#browse`;
      card.setAttribute("aria-label", `View ${cat.name} instruments (${cat.count})`);
      card.innerHTML = `
        <div class="category-visual">
          <span class="category-icon">${cat.icon}</span>
          <span class="category-badge">${escapeHtml(cat.name)}</span>
        </div>
        <div class="category-body">
          <h3 class="category-title">${escapeHtml(cat.name)}</h3>
          <p class="category-description">${escapeHtml(categoryDescriptions[cat.name] || "Traditional instruments from around the world.")}</p>
        </div>
        <div class="category-meta">
          <span class="category-count">${cat.count} instruments</span>
          <span class="category-arrow">→</span>
        </div>
      `;

      card.addEventListener("click", (e) => {
        localStorage.setItem("tmi_category_filter", cat.name);
      });

      els.categoriesGrid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
