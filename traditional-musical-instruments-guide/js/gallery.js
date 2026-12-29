// Traditional Musical Instruments Guide — Gallery Page Logic (Database-backed)

(function () {
  const db = window.db;
  const dbAuth = window.dbAuth;

  const state = {
    instruments: [],
    favorites: new Set(),
    searchQuery: "",
    activeFilter: "all",
    userId: null,
  };

  const els = {
    galleryGrid: document.getElementById("gallery-grid"),
    galleryCount: document.getElementById("gallery-count"),
    galleryEmpty: document.getElementById("gallery-empty"),
    clearFiltersBtn: document.getElementById("clear-gallery-filters"),
    gallerySearch: document.getElementById("gallery-search"),
    filterChips: document.getElementById("filter-chips"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
  };

  const categoryIcons = {
    Percussion: "🥁",
    String: "🎸",
    Wind: "🎷",
    Keyboard: "🎹",
    Brass: "🎺",
    Electronic: "🎛️",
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

    updateFavBadge();
    renderFilterChips();
    renderGallery();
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
  }

  function isFavorite(id) {
    return state.favorites.has(id);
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
      btn.classList.remove("active");
      btn.textContent = "🤍";
    } else {
      await db.addFavorite(state.userId, id);
      state.favorites.add(id);
      btn.classList.add("active");
      btn.textContent = "❤️";
    }
    localStorage.setItem("tmi_favorites", JSON.stringify([...state.favorites]));
    updateFavBadge();
    renderGallery();
  }

  function getFilteredInstruments() {
    return state.instruments.filter((inst) => {
      const matchesSearch =
        inst.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.region.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        (inst.countries || []).some((c) => c.toLowerCase().includes(state.searchQuery.toLowerCase()));

      const matchesFilter =
        state.activeFilter === "all" || inst.category === state.activeFilter;

      return matchesSearch && matchesFilter;
    });
  }

  function renderFilterChips() {
    if (!els.filterChips) return;
    const categories = [...new Set(state.instruments.map((i) => i.category))].sort();
    els.filterChips.innerHTML = "";

    const allChip = document.createElement("button");
    allChip.className = `filter-chip ${state.activeFilter === "all" ? "active" : ""}`;
    allChip.textContent = "All Instruments";
    allChip.setAttribute("aria-pressed", state.activeFilter === "all");
    allChip.addEventListener("click", () => {
      state.activeFilter = "all";
      updateChipStates();
      renderGallery();
    });
    els.filterChips.appendChild(allChip);

    categories.forEach((cat) => {
      const chip = document.createElement("button");
      chip.className = `filter-chip ${state.activeFilter === cat ? "active" : ""}`;
      chip.textContent = `${categoryIcons[cat] || "🎵"} ${cat}`;
      chip.setAttribute("aria-pressed", state.activeFilter === cat);
      chip.addEventListener("click", () => {
        state.activeFilter = cat;
        updateChipStates();
        renderGallery();
      });
      els.filterChips.appendChild(chip);
    });
  }

  function updateChipStates() {
    if (!els.filterChips) return;
    const chips = els.filterChips.querySelectorAll(".filter-chip");
    chips.forEach((chip) => {
      const isAll = chip.textContent === "All Instruments";
      const active = isAll ? state.activeFilter === "all" : state.activeFilter === chip.textContent.replace(/^[^\w]*(\w+).*$/, "$1");
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", active);
    });
  }

  function renderGallery() {
    if (!els.galleryGrid) return;
    const filtered = getFilteredInstruments();

    els.galleryCount.textContent = `${filtered.length} instrument${filtered.length !== 1 ? "s" : ""}`;

    if (filtered.length === 0) {
      els.galleryGrid.style.display = "none";
      els.galleryEmpty.style.display = "block";
      return;
    }

    els.galleryGrid.style.display = "grid";
    els.galleryEmpty.style.display = "none";

    els.galleryGrid.innerHTML = "";

    filtered.forEach((inst) => {
      const isFav = isFavorite(inst.id);

      const item = document.createElement("a");
      item.className = "gallery-item";
      item.href = `instrument-detail.html?id=${inst.id}`;
      item.setAttribute("aria-label", `View details for ${inst.name}`);

      item.innerHTML = `
        <div class="gallery-image">
          <span class="gallery-icon">${inst.imageEmoji || "🎵"}</span>
          <span class="gallery-category">${escapeHtml(inst.category)}</span>
        </div>
        <div class="gallery-info">
          <h3 class="gallery-name">${escapeHtml(inst.name)}</h3>
          <p class="gallery-region">${escapeHtml(inst.region)}</p>
          <p class="gallery-description">${escapeHtml(inst.description)}</p>
        </div>
        <div class="gallery-footer" style="padding:1rem 1.25rem; border-top:none; display:flex; justify-content:space-between; align-items:center;">
          <div class="card-add-collection">
            <select class="collection-select" data-inst-id="${inst.id}">
              <option value="">Add to collection</option>
            </select>
          </div>
          <span class="gallery-category-tag">${escapeHtml(inst.category)}</span>
          <button class="gallery-fav ${isFav ? "active" : ""}" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}" title="${isFav ? "Remove from favorites" : "Add to favorites"}">
            ${isFav ? "❤️" : "🤍"}
          </button>
        </div>
      `;

      const favBtn = item.querySelector(".gallery-fav");
      favBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        toggleFavorite(inst.id, favBtn);
      });

      const collectionSelect = item.querySelector(".collection-select");
      if (collectionSelect && state.userId) {
        populateCollectionDropdown(collectionSelect, inst.id);
        collectionSelect.addEventListener("change", (e) => {
          const collId = e.target.value;
          if (!collId) return;
          db.addInstrumentToCollection(state.userId, collId, inst.id).then(() => {
            e.target.value = "";
            showToast("Added to collection!");
          });
        });
      }

      els.galleryGrid.appendChild(item);
    });
  }

  async function populateCollectionDropdown(select, instrumentId) {
    if (!state.userId) return;
    const collections = await db.getCollections(state.userId);
    select.innerHTML = '<option value="">Add to collection</option>';
    collections.forEach((coll) => {
      const alreadyHas = (coll.instruments || []).includes(instrumentId);
      const option = document.createElement("option");
      option.value = coll.id;
      option.textContent = alreadyHas ? `✓ ${coll.name}` : coll.name;
      if (alreadyHas) option.disabled = true;
      select.appendChild(option);
    });
  }

  function showToast(message) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 1.5rem;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: var(--color-text);
      color: #fff;
      padding: 0.85rem 1.25rem;
      border-radius: var(--radius-xl);
      font-size: 0.9rem;
      box-shadow: var(--color-shadow);
      z-index: 200;
      opacity: 0;
      transition: transform 0.3s ease, opacity 0.3s ease;
      pointer-events: none;
      max-width: 80%;
      text-align: center;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.transform = "translateX(-50%) translateY(0)";
      toast.style.opacity = "1";
    });
    setTimeout(() => {
      toast.style.transform = "translateX(-50%) translateY(100px)";
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  document.addEventListener("DOMContentLoaded", () => {
    init();

    if (els.gallerySearch) {
      els.gallerySearch.addEventListener("input", () => {
        state.searchQuery = els.gallerySearch.value.trim();
        renderGallery();
      });
    }

    if (els.clearFiltersBtn) {
      els.clearFiltersBtn.addEventListener("click", () => {
        state.searchQuery = "";
        state.activeFilter = "all";
        if (els.gallerySearch) els.gallerySearch.value = "";
        renderFilterChips();
        renderGallery();
      });
    }
  });
})();
