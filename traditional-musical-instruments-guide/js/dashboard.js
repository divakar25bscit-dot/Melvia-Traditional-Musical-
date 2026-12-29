// Traditional Musical Instruments Guide — Dashboard Logic (Database-backed)

(function () {
  const db = window.db;
  const dbAuth = window.dbAuth;
  const state = {
    instruments: [],
    favorites: new Set(),
    recentlyViewed: [],
    userId: null,
  };

  const els = {
    categoriesGrid: document.getElementById("categories-grid"),
    recentContainer: document.getElementById("recent-container"),
    popularGrid: document.getElementById("popular-grid"),
    savedContainer: document.getElementById("saved-container"),
    statCategories: document.getElementById("stat-categories-count"),
    statInstruments: document.getElementById("stat-instruments-count"),
    statFavorites: document.getElementById("stat-favorites-count"),
    statRecent: document.getElementById("stat-recent-count"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
    viewFavoritesDashboard: document.getElementById("view-favorites-dashboard"),
  };

  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  async function init() {
    const user = dbAuth.getCurrentUser();
    state.userId = user ? user.id : null;

    state.instruments = await db.getInstruments();

    if (state.userId) {
      const userFavorites = await db.getFavorites(state.userId);
      state.favorites = new Set(userFavorites.map((f) => f.instrumentId));
    }

    const recentIds = JSON.parse(localStorage.getItem("tmi_recently_viewed") || "[]");
    state.recentlyViewed = recentIds;

    updateFavBadge();
    renderCategories();
    renderRecentlyViewed();
    renderPopular();
    renderSavedCollections();

    const viewId = localStorage.getItem("tmi_view_instrument");
    if (viewId) {
      localStorage.removeItem("tmi_view_instrument");
    }
  }

  function updateFavBadge() {
    const count = state.favorites.size;
    if (els.favCount) {
      els.favCount.textContent = count;
      els.favCount.style.display = count > 0 ? "block" : "none";
    }
    if (els.favBtn) {
      els.favBtn.setAttribute("aria-label", `View favorites (${count})`);
      els.favBtn.setAttribute("title", `View favorites (${count})`);
    }
    if (els.statFavorites) {
      els.statFavorites.textContent = count;
    }
  }

  async function toggleFavorite(id, btn) {
    if (!state.userId) {
      alert("Please log in to save favorites");
      window.location.href = "login.html";
      return;
    }

    if (state.favorites.has(id)) {
      await db.removeFavorite(state.userId, id);
      state.favorites.delete(id);
      if (btn) {
        btn.classList.remove("active");
        btn.textContent = "🤍";
      }
    } else {
      await db.addFavorite(state.userId, id);
      state.favorites.add(id);
      if (btn) {
        btn.classList.add("active");
        btn.textContent = "❤️";
      }
    }
    updateFavBadge();
    renderSavedCollections();
  }

  function getCategoryData() {
    const map = {};
    const categories = [...new Set(state.instruments.map((i) => i.category))];
    categories.forEach((cat) => {
      map[cat] = { name: cat, count: 0, icon: "🎵" };
    });

    const categoryIcons = {
      Percussion: "🥁",
      String: "🎸",
      Wind: "🎷",
      Keyboard: "🎹",
      Brass: "🎺",
      Electronic: "🎛️",
    };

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

  function getCategoryDescription(category) {
    const descriptions = {
      Percussion: "Drums, shakers, and rhythm instruments played by striking or shaking.",
      String: "Instruments with vibrating strings, plucked, bowed, or strummed.",
      Wind: "Flutes, reeds, and horns played by blowing air through them.",
      Keyboard: "Instruments played using a keyboard to trigger notes.",
      Brass: "Lip-vibrated instruments made of brass or metal.",
      Electronic: "Instruments that generate or process sound electronically.",
    };
    return descriptions[category] || "Traditional instruments from around the world.";
  }

  async function renderCategories() {
    if (!els.categoriesGrid) return;
    const categories = getCategoryData();
    els.categoriesGrid.innerHTML = "";

    if (els.statCategories) els.statCategories.textContent = categories.length;

    categories.forEach((cat) => {
      const card = document.createElement("a");
      card.className = "category-card";
      card.href = `index.html#browse`;
      card.setAttribute("aria-label", `View ${cat.name} instruments (${cat.count})`);
      card.innerHTML = `
        <div class="category-icon">${cat.icon}</div>
        <div class="category-info">
          <h3>${escapeHtml(cat.name)}</h3>
          <p>${escapeHtml(getCategoryDescription(cat.name))}</p>
        </div>
        <span class="category-count">${cat.count} instruments</span>
      `;
      card.addEventListener("click", (e) => {
        localStorage.setItem("tmi_category_filter", cat.name);
      });
      els.categoriesGrid.appendChild(card);
    });
  }

  async function renderRecentlyViewed() {
    if (!els.recentContainer) return;

    const recentIds = [...state.recentlyViewed].reverse();
    const recentInstruments = recentIds
      .map((id) => state.instruments.find((i) => i.id === id))
      .filter(Boolean);

    if (els.statRecent) els.statRecent.textContent = recentInstruments.length;

    if (recentInstruments.length === 0) {
      els.recentContainer.innerHTML = `
        <div class="empty-section">
          <div class="empty-icon">🕒</div>
          <h3>No recently viewed instruments</h3>
          <p>Start exploring instruments to see them here.</p>
        </div>
      `;
      return;
    }

    const list = document.createElement("div");
    list.className = "recent-list";

    recentInstruments.forEach((inst) => {
      const item = document.createElement("div");
      item.className = "recent-item";
      item.setAttribute("aria-label", `${inst.name} from ${inst.region}`);
      item.innerHTML = `
        <div class="recent-icon">${inst.imageEmoji}</div>
        <div class="recent-info">
          <h3>${escapeHtml(inst.name)}</h3>
          <p>${escapeHtml(inst.region)}</p>
        </div>
        <span class="recent-time">Recently viewed</span>
      `;
      item.addEventListener("click", () => {
        localStorage.setItem("tmi_view_instrument", inst.id);
        window.location.href = "index.html#browse";
      });
      list.appendChild(item);
    });

    els.recentContainer.innerHTML = "";
    els.recentContainer.appendChild(list);
  }

  async function renderPopular() {
    if (!els.popularGrid) return;

    const popularIds = ["sitar", "djembe", "kora", "didgeridoo", "erhu", "bagpipes"];
    const popularInstruments = popularIds
      .map((id) => state.instruments.find((i) => i.id === id))
      .filter(Boolean);

    if (els.statInstruments) els.statInstruments.textContent = state.instruments.length;

    els.popularGrid.innerHTML = "";
    popularInstruments.forEach((inst) => {
      const card = createDashboardCard(inst);
      els.popularGrid.appendChild(card);
    });
  }

  async function renderSavedCollections() {
    if (!els.savedContainer) return;

    if (!state.userId) {
      els.savedContainer.innerHTML = `
        <div class="empty-section">
          <div class="empty-icon">🤍</div>
          <h3>Log in to save collections</h3>
          <p>Log in to save instruments to your collections.</p>
        </div>
      `;
      return;
    }

    const favInstruments = state.instruments.filter((i) => state.favorites.has(i.id));

    if (favInstruments.length === 0) {
      els.savedContainer.innerHTML = `
        <div class="empty-section">
          <div class="empty-icon">🤍</div>
          <h3>No saved collections yet</h3>
          <p>Bookmark instruments to save them here.</p>
        </div>
      `;
      return;
    }

    const grid = document.createElement("div");
    grid.className = "instruments-grid-dashboard";

    favInstruments.forEach((inst) => {
      const card = createDashboardCard(inst, true);
      grid.appendChild(card);
    });

    els.savedContainer.innerHTML = "";
    els.savedContainer.appendChild(grid);
  }

  function createDashboardCard(inst, isSaved = false) {
    const card = document.createElement("a");
    card.className = "dashboard-card";
    card.href = "#";
    card.setAttribute("aria-label", `${inst.name} — ${inst.region}`);

    const isFav = state.favorites.has(inst.id);

    card.innerHTML = `
      <div class="card-visual">
        <span class="card-icon">${inst.imageEmoji}</span>
        <span class="card-badge">${escapeHtml(inst.category)}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(inst.name)}</h3>
        <p class="card-region">${escapeHtml(inst.region)}</p>
        <p class="card-excerpt">${escapeHtml(inst.description)}</p>
        <div class="card-footer">
          <span class="card-category">${escapeHtml(inst.category)}</span>
          <button class="card-fav dashboard-small ${isFav || isSaved ? "active" : ""}" aria-label="${isFav || isSaved ? "Remove from favorites" : "Add to favorites"}" title="${isFav || isSaved ? "Remove from favorites" : "Add to favorites"}">
            ${isFav || isSaved ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-fav")) return;
      e.preventDefault();
      recordRecentlyViewed(inst.id);
      window.location.href = `instrument-detail.html?id=${inst.id}`;
    });

    const favBtn = card.querySelector(".card-fav");
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      toggleFavorite(inst.id, favBtn);
    });

    return card;
  }

  function recordRecentlyViewed(id) {
    if (!id) return;
    try {
      const arr = JSON.parse(localStorage.getItem("tmi_recently_viewed") || "[]");
      const filtered = arr.filter((itemId) => itemId !== id);
      filtered.unshift(id);
      localStorage.setItem("tmi_recently_viewed", JSON.stringify(filtered.slice(0, 10)));
    } catch (e) {
      console.warn("Failed to record recently viewed:", e);
    }
  }

  if (els.viewFavoritesDashboard) {
    els.viewFavoritesDashboard.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("tmi_show_favorites", "true");
      window.location.href = "index.html";
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
