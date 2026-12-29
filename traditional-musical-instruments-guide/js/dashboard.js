// Traditional Musical Instruments Guide — Dashboard Logic

(function () {
  // ---------- Globals from instruments.js ----------
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const CATEGORIES = window.CATEGORIES || [];

  // ---------- State ----------
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
    recentlyViewed: JSON.parse(localStorage.getItem("tmi_recently_viewed") || "[]"),
  };

  // ---------- DOM Elements ----------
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

  // ---------- Helpers ----------
  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function updateFavBadge() {
    const count = state.favorites.size;
    if (els.favCount) {
      els.favCount.textContent = count;
    }
    if (els.favBtn) {
      els.favBtn.setAttribute("aria-label", `View favorites (${count})`);
      els.favBtn.setAttribute("title", `View favorites (${count})`);
    }
    if (els.statFavorites) {
      els.statFavorites.textContent = count;
    }
  }

  function toggleFavorite(id, btn) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      if (btn) {
        btn.classList.remove("active");
        btn.textContent = "🤍";
      }
    } else {
      state.favorites.add(id);
      if (btn) {
        btn.classList.add("active");
        btn.textContent = "❤️";
      }
    }
    localStorage.setItem("tmi_favorites", JSON.stringify([...state.favorites]));
    updateFavBadge();
    renderSavedCollections();
  }

  function addToCollection(collectionId, instrumentId) {
    const coll = state.collections[collectionId];
    if (!coll) return;
    if (!coll.instruments) coll.instruments = [];
    if (!coll.instruments.includes(instrumentId)) {
      coll.instruments.push(instrumentId);
      localStorage.setItem("tmi_collections", JSON.stringify(state.collections));
    }
  }

  // ---------- Category Data ----------
  function getCategoryData() {
    const map = {};
    CATEGORIES.forEach((cat) => {
      map[cat] = {
        name: cat,
        count: 0,
        icon: "🎵",
      };
    });

    // Category icons
    const categoryIcons = {
      Percussion: "🥁",
      String: "🎸",
      Wind: "🎷",
      Keyboard: "🎹",
      "Brass": "🎺",
      "Electronic": "🎛️",
    };

    INSTRUMENTS.forEach((inst) => {
      if (map[inst.category]) {
        map[inst.category].count += 1;
      }
      map[inst.category] = map[inst.category] || {
        name: inst.category,
        count: 0,
        icon: categoryIcons[inst.category] || "🎵",
      };
      map[inst.category].icon = categoryIcons[inst.category] || map[inst.category].icon;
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

  // ---------- Render Categories ----------
  function renderCategories() {
    if (!els.categoriesGrid) return;
    const categories = getCategoryData();
    els.categoriesGrid.innerHTML = "";

    if (els.statCategories) {
      els.statCategories.textContent = categories.length;
    }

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
      // Click to filter by category on browse page
      card.addEventListener("click", (e) => {
        // Store filter in localStorage so browse page can apply it
        localStorage.setItem("tmi_category_filter", cat.name);
      });
      els.categoriesGrid.appendChild(card);
    });
  }

  // ---------- Render Recently Viewed ----------
  function renderRecentlyViewed() {
    if (!els.recentContainer) return;

    // Build list of recently viewed instruments (most recent first)
    const recentIds = [...state.recentlyViewed].reverse();
    const recentInstruments = recentIds
      .map((id) => INSTRUMENTS.find((i) => i.id === id))
      .filter(Boolean);

    if (els.statRecent) {
      els.statRecent.textContent = recentInstruments.length;
    }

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

    // Horizontal list style for recently viewed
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

  // ---------- Record Recently Viewed ----------
  function recordRecentlyViewed(id) {
    if (!id) return;
    const arr = state.recentlyViewed.filter((itemId) => itemId !== id);
    arr.unshift(id);
    // Keep last 10
    state.recentlyViewed = arr.slice(0, 10);
    localStorage.setItem("tmi_recently_viewed", JSON.stringify(state.recentlyViewed));
  }

  // ---------- Render Popular Instruments ----------
  function renderPopular() {
    if (!els.popularGrid) return;

    // Popular = instruments not yet recently viewed, sorted by some order
    // We'll show a curated set of featured instruments
    const popularIds = ["sitar", "djembe", "kora", "didgeridoo", "erhu", "bagpipes"];
    const popularInstruments = popularIds
      .map((id) => INSTRUMENTS.find((i) => i.id === id))
      .filter(Boolean);

    if (els.statInstruments) {
      els.statInstruments.textContent = INSTRUMENTS.length;
    }

    els.popularGrid.innerHTML = "";
    popularInstruments.forEach((inst) => {
      const card = createDashboardCard(inst);
      els.popularGrid.appendChild(card);
    });
  }

  // ---------- Render Saved Collections (Favorites) ----------
  function renderSavedCollections() {
    if (!els.savedContainer) return;

    const favInstruments = INSTRUMENTS.filter((i) => state.favorites.has(i.id));

    if (favInstruments.length === 0) {
      els.savedContainer.innerHTML = `
        <div class="empty-section">
          <div class="empty-icon">⭐</div>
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

  // ---------- Create Dashboard Card ----------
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
          <div class="card-add-collection">
            <select class="collection-select" data-inst-id="${inst.id}">
              <option value="">Add to collection</option>
            </select>
          </div>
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

    // Populate collection dropdown
    const collectionSelect = card.querySelector(".collection-select");
    if (collectionSelect) {
      Object.keys(state.collections).forEach((collId) => {
        const coll = state.collections[collId];
        const option = document.createElement("option");
        option.value = collId;
        option.textContent = coll.name;
        if (coll.instruments && coll.instruments.includes(inst.id)) {
          option.disabled = true;
          option.textContent = `✓ ${coll.name}`;
        }
        collectionSelect.appendChild(option);
      });
      collectionSelect.addEventListener("change", (e) => {
        const collId = e.target.value;
        if (!collId) return;
        addToCollection(collId, inst.id);
        e.target.value = "";
      });
    }

    return card;
  }

  // ---------- View Favorites Link ----------
  if (els.viewFavoritesDashboard) {
    els.viewFavoritesDashboard.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("tmi_show_favorites", "true");
      window.location.href = "index.html";
    });
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
    renderCategories();
    renderRecentlyViewed();
    renderPopular();
    renderSavedCollections();

    // If a recently viewed instrument was flagged, record it
    const viewId = localStorage.getItem("tmi_view_instrument");
    if (viewId) {
      recordRecentlyViewed(viewId);
      localStorage.removeItem("tmi_view_instrument");
      // Re-render recent section
      renderRecentlyViewed();
    }
  });
})();
