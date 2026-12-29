// Traditional Musical Instruments Guide — Gallery Page Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
    searchQuery: "",
    activeFilter: "all", // category or "all"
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

  // Category icons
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

  function toggleFavorite(id, btn) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      btn.classList.remove("active");
      btn.textContent = "🤍";
    } else {
      state.favorites.add(id);
      btn.classList.add("active");
      btn.textContent = "❤️";
    }
    localStorage.setItem("tmi_favorites", JSON.stringify([...state.favorites]));
    updateFavBadge();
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

  function getFilteredInstruments() {
    return INSTRUMENTS.filter((inst) => {
      const matchesSearch =
        inst.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.region.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.countries.some((c) => c.toLowerCase().includes(state.searchQuery.toLowerCase()));

      const matchesFilter =
        state.activeFilter === "all" || inst.category === state.activeFilter;

      return matchesSearch && matchesFilter;
    });
  }

  function renderFilterChips() {
    if (!els.filterChips) return;
    const categories = [...new Set(INSTRUMENTS.map((i) => i.category))].sort();
    els.filterChips.innerHTML = "";

    // All chip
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
      const cat = isAll ? "all" : chip.textContent.replace(/^[^\w]*(\w+).*$/, "$1");
      const active = isAll ? state.activeFilter === "all" : state.activeFilter === cat;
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
        <div class="gallery-footer">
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

      // Populate collection dropdown
      const collectionSelect = item.querySelector(".collection-select");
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

      els.galleryGrid.appendChild(item);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
    renderFilterChips();
    renderGallery();

    // Search
    if (els.gallerySearch) {
      els.gallerySearch.addEventListener("input", () => {
        state.searchQuery = els.gallerySearch.value.trim();
        renderGallery();
      });
    }

    // Clear filters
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
