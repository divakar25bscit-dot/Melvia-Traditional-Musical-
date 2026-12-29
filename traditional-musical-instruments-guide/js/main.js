// Traditional Musical Instruments Guide — Application Logic
// Uses Database layer for all data operations

const db = window.db;
const dbAuth = window.dbAuth;

// Derived filter sets (computed from instruments)
let COUNTRIES = [];
let FAMILIES = [];

// ---------- State ----------
const state = {
  instruments: [],
  searchQuery: "",
  regionFilter: "all",
  categoryFilter: "all",
  countryFilter: "all",
  familyFilter: "all",
  favorites: new Set(),
  userId: null,
};

// ---------- DOM Elements ----------
const els = {
  header: document.getElementById("header"),
  navToggle: document.querySelector(".nav-toggle"),
  navMenu: document.getElementById("nav-menu"),
  navLinks: document.querySelectorAll(".nav-link"),
  searchInput: document.getElementById("search-input"),
  searchBtn: document.querySelector(".search-btn"),
  regionFilter: document.getElementById("region-filter"),
  categoryFilter: document.getElementById("category-filter"),
  countryFilter: document.getElementById("country-filter"),
  familyFilter: document.getElementById("family-filter"),
  resetFilters: document.getElementById("reset-filters"),
  instrumentsGrid: document.getElementById("instruments-grid"),
  emptyState: document.getElementById("empty-state"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  regionsGrid: document.getElementById("regions-grid"),
  favBtn: document.getElementById("fav-btn"),
  favCount: document.getElementById("fav-count"),
  modal: document.getElementById("instrument-modal"),
  modalBackdrop: document.getElementById("modal-backdrop"),
  modalContainer: document.getElementById("modal-container"),
  modalClose: document.getElementById("modal-close"),
  modalContent: document.getElementById("modal-content"),
  favPanel: document.getElementById("favorites-panel"),
  panelBackdrop: document.getElementById("panel-backdrop"),
  panelContainer: document.getElementById("panel-container"),
  panelClose: document.getElementById("panel-close"),
  favList: document.getElementById("favorites-list"),
  statInstruments: document.getElementById("stat-instruments"),
  statRegions: document.getElementById("stat-regions"),
  statCategories: document.getElementById("stat-categories"),
  year: document.getElementById("year"),
};

// ---------- Helpers ----------
function escapeHtml(text) {
  if (!text) return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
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

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", async () => {
  // Initialize auth
  await dbAuth.init();

  // Set user ID from auth state
  const user = dbAuth.getCurrentUser();
  state.userId = user ? user.id : null;

  // Load instruments from database
  state.instruments = await db.getInstruments();

  // Compute derived filter sets
  COUNTRIES = [...new Set(state.instruments.flatMap((i) => i.countries))].sort();
  FAMILIES = [...new Set(state.instruments.map((i) => i.family))].sort();

  // Load user favorites from database
  if (state.userId) {
    const userFavorites = await db.getFavorites(state.userId);
    state.favorites = new Set(userFavorites.map((f) => f.instrumentId));
  }

  initStats();
  initFilters();
  renderRegions();
  renderInstruments();
  renderFavorites();
  bindEvents();
  updateFavBadge();

  // Open modal for instrument redirected from another page
  const viewId = localStorage.getItem("tmi_view_instrument");
  if (viewId) {
    localStorage.removeItem("tmi_view_instrument");
    setTimeout(() => {
      openModal(viewId);
    }, 100);
  }
});

// ---------- Stats ----------
function initStats() {
  const regionCount = [...new Set(state.instruments.map((i) => i.region))].length;
  const categoryCount = [...new Set(state.instruments.map((i) => i.category))].length;
  const instrumentCount = state.instruments.length;

  animateValue(els.statInstruments, 0, instrumentCount, 900);
  animateValue(els.statRegions, 0, regionCount, 900);
  animateValue(els.statCategories, 0, categoryCount, 900);

  if (els.year) els.year.textContent = new Date().getFullYear();
}

function animateValue(el, start, end, duration) {
  if (!el) return;
  const range = end - start;
  let startTime = null;
  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    el.textContent = Math.floor(progress * range + start);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}

// ---------- Filters ----------
function initFilters() {
  // Region options
  const regions = [...new Set(state.instruments.map((i) => i.region))].sort();
  els.regionFilter.innerHTML = '<option value="all">All Regions</option>';
  regions.forEach((region) => {
    const opt = document.createElement("option");
    opt.value = region;
    opt.textContent = region;
    els.regionFilter.appendChild(opt);
  });

  // Category options
  const categories = [...new Set(state.instruments.map((i) => i.category))].sort();
  els.categoryFilter.innerHTML = '<option value="all">All Types</option>';
  categories.forEach((category) => {
    const opt = document.createElement("option");
    opt.value = category;
    opt.textContent = category;
    els.categoryFilter.appendChild(opt);
  });

  // Country options
  els.countryFilter.innerHTML = '<option value="all">All Countries</option>';
  COUNTRIES.forEach((country) => {
    const opt = document.createElement("option");
    opt.value = country;
    opt.textContent = country;
    els.countryFilter.appendChild(opt);
  });

  // Family options
  els.familyFilter.innerHTML = '<option value="all">All Families</option>';
  FAMILIES.forEach((family) => {
    const opt = document.createElement("option");
    opt.value = family;
    opt.textContent = family;
    els.familyFilter.appendChild(opt);
  });
}

function getFilteredInstruments() {
  return state.instruments.filter((inst) => {
    const matchesSearch =
      inst.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      inst.region.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      inst.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      (inst.countries || []).some((c) => c.toLowerCase().includes(state.searchQuery.toLowerCase())) ||
      inst.description.toLowerCase().includes(state.searchQuery.toLowerCase());

    const matchesRegion = state.regionFilter === "all" || inst.region === state.regionFilter;
    const matchesCategory = state.categoryFilter === "all" || inst.category === state.categoryFilter;
    const matchesCountry = state.countryFilter === "all" || (inst.countries || []).includes(state.countryFilter);
    const matchesFamily = state.familyFilter === "all" || inst.family === state.familyFilter;

    return matchesSearch && matchesRegion && matchesCategory && matchesCountry && matchesFamily;
  });
}

// ---------- Render Instruments ----------
function renderInstruments() {
  const filtered = getFilteredInstruments();
  els.instrumentsGrid.innerHTML = "";

  if (filtered.length === 0) {
    els.emptyState.style.display = "block";
    els.instrumentsGrid.style.display = "none";
    return;
  }

  els.emptyState.style.display = "none";
  els.instrumentsGrid.style.display = "grid";

  filtered.forEach((inst) => {
    const card = document.createElement("article");
    card.className = "instrument-card";
    card.dataset.id = inst.id;
    card.setAttribute("role", "listitem");
    card.setAttribute("aria-label", `${inst.name} — ${inst.region}`);

    card.innerHTML = `
      <div class="card-visual">
        <span class="card-icon">${inst.imageEmoji}</span>
        ${inst.category ? `<span class="card-badge">${escapeHtml(inst.category)}</span>` : ""}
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
          <button class="card-fav ${state.favorites.has(inst.id) ? "active" : ""}" aria-label="Toggle favorite for ${inst.name}" title="Toggle favorite">
            ${state.favorites.has(inst.id) ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    `;

    // Click card to open details page
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-fav")) return;
      if (e.target.closest(".card-add-collection")) return;
      recordRecentlyViewed(inst.id);
      window.location.href = `instrument-detail.html?id=${inst.id}`;
    });

    // Favorite toggle
    const favBtn = card.querySelector(".card-fav");
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(inst.id);
    });

    // Collection dropdown
    const collectionSelect = card.querySelector(".collection-select");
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

    els.instrumentsGrid.appendChild(card);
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

// ---------- Render Regions ----------
function renderRegions() {
  const regionCounts = {};
  state.instruments.forEach((i) => {
    regionCounts[i.region] = (regionCounts[i.region] || 0) + 1;
  });

  const regionIcons = {
    "West Africa": "🌍",
    "Southern Africa": "🌍",
    "South Asia": "🪔",
    "East Asia": "🏮",
    "Southeast Asia": "🏯",
    "Western Asia (Caucasus)": "🕌",
    "Northern Europe": "🏰",
    "Eastern Europe": "🏰",
    "Andes (South America)": "🏔️",
    Oceania: "🌺",
    "Middle East & North Africa": "🏜️",
    "Middle East": "🕌",
  };

  els.regionsGrid.innerHTML = "";
  const regions = [...new Set(state.instruments.map((i) => i.region))].sort();
  regions.forEach((region) => {
    const card = document.createElement("article");
    card.className = "region-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `View instruments from ${region} (${regionCounts[region] || 0})`);
    card.innerHTML = `
      <div class="region-icon">${regionIcons[region] || "🌐"}</div>
      <h3 class="region-title">${escapeHtml(region)}</h3>
      <p class="region-desc">Traditional instruments from ${escapeHtml(region)}</p>
      <span class="region-count">${regionCounts[region] || 0} instruments</span>
    `;
    const onSelect = () => {
      els.regionFilter.value = region;
      state.regionFilter = region;
      renderInstruments();
      document.getElementById("browse").scrollIntoView({ behavior: "smooth" });
    };
    card.addEventListener("click", onSelect);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect();
      }
    });
    els.regionsGrid.appendChild(card);
  });
}

// ---------- Modal ----------
function openModal(id) {
  const inst = state.instruments.find((i) => i.id === id);
  if (!inst) return;

  const isFav = state.favorites.has(id);

  els.modalContent.innerHTML = `
    <div class="modal-header">
      <span class="modal-icon">${inst.imageEmoji}</span>
      <div>
        <h2 class="modal-title">${escapeHtml(inst.name)}</h2>
        <p class="modal-region">${escapeHtml(inst.region)}</p>
        <span class="modal-category">${escapeHtml(inst.category)} — ${escapeHtml(inst.family)}</span>
      </div>
      <button class="card-fav ${isFav ? "active" : ""}" style="margin-left:auto; width:40px; height:40px; font-size:1.4rem;" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}" title="${isFav ? "Remove from favorites" : "Add to favorites"}">
        ${isFav ? "❤️" : "🤍"}
      </button>
    </div>

    <div class="modal-description">${escapeHtml(inst.description)}</div>

    <div class="modal-details">
      <div class="detail-item">
        <span class="detail-label">Region</span>
        <span class="detail-value">${escapeHtml(inst.region)}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Category</span>
        <span class="detail-value">${escapeHtml(inst.category)}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Family</span>
        <span class="detail-value">${escapeHtml(inst.family)}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Countries</span>
        <span class="detail-value">${(inst.countries || []).join(", ")}</span>
      </div>
    </div>

    <h3 style="font-family:var(--font-serif); font-size:1.25rem; margin:1.5rem 0 0.75rem; color:var(--color-text);">History</h3>
    <p style="color:var(--color-text-muted); line-height:1.7; margin:0 0 1.5rem;">${escapeHtml(inst.history)}</p>

    <h3 style="font-family:var(--font-serif); font-size:1.25rem; margin:1.5rem 0 0.75rem; color:var(--color-text);">How It's Played</h3>
    <p style="color:var(--color-text-muted); line-height:1.7; margin:0 0 1.5rem;">${escapeHtml(inst.howPlayed)}</p>

    <h3 style="font-family:var(--font-serif); font-size:1.25rem; margin:1.5rem 0 0.75rem; color:var(--color-text);">Cultural Significance</h3>
    <p style="color:var(--color-text-muted); line-height:1.7; margin:0;">${escapeHtml(inst.culturalSignificance)}</p>

    <div class="modal-actions" style="margin-top:2rem;">
      <button class="btn btn-outline" onclick="closeModal()">Close</button>
      <button class="btn btn-primary" onclick="playAudio('${escapeHtml(inst.audioSample)}', '${escapeHtml(inst.name)}')" ${inst.audioSample ? "" : "disabled"}>🔊 Listen to Sample</button>
      <div class="card-add-collection" style="margin-left:1rem;">
        <select class="collection-select" data-inst-id="${inst.id}">
          <option value="">Add to collection</option>
        </select>
      </div>
    </div>
  `;

  // Wire modal favorite button
  const modalFav = els.modalContent.querySelector(".card-fav");
  if (modalFav) {
    modalFav.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(id);
      const isNowFav = state.favorites.has(id);
      modalFav.classList.toggle("active", isNowFav);
      modalFav.textContent = isNowFav ? "❤️" : "🤍";
      modalFav.setAttribute("aria-label", isNowFav ? "Remove from favorites" : "Add to favorites");
      modalFav.setAttribute("title", isNowFav ? "Remove from favorites" : "Add to favorites");
      updateFavBadge();
      renderFavorites();
    });
  }

  // Collection dropdown in modal
  const collectionSelect = els.modalContent.querySelector(".collection-select");
  if (collectionSelect && state.userId) {
    populateCollectionDropdown(collectionSelect, id);
    collectionSelect.addEventListener("change", (e) => {
      const collId = e.target.value;
      if (!collId) return;
      db.addInstrumentToCollection(state.userId, collId, id).then(() => {
        e.target.value = "";
        showToast("Added to collection!");
      });
    });
  }

  els.modal.style.display = "block";
  els.modalContainer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  els.modalClose.focus();
  bindModalEvents();
}

function closeModal() {
  els.modal.style.display = "none";
  els.modalContainer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  unbindModalEvents();
}

function bindModalEvents() {
  els.modalClose.addEventListener("click", closeModal);
  els.modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", onModalKeydown);
}

function unbindModalEvents() {
  els.modalClose.removeEventListener("click", closeModal);
  els.modalBackdrop.removeEventListener("click", closeModal);
  document.removeEventListener("keydown", onModalKeydown);
}

function onModalKeydown(e) {
  if (e.key === "Escape") closeModal();
}

// ---------- Audio ----------
window.playAudio = function (url, name) {
  if (!url) return;
  window.stopAudio = (window.stopAudio || (() => {}));
  window.stopAudio();

  const audio = new Audio(url);
  window.stopAudio = () => {
    audio.pause();
    audio.removeEventListener("loadedmetadata", () => {});
  };

  audio
    .play()
    .then(() => {
      showToast(`Playing sample: ${name}`);
    })
    .catch((err) => {
      console.warn("Audio playback blocked or failed:", err);
      showToast("Audio playback is blocked by the browser. Try clicking the play button again after interacting with the page.");
    });
};

// ---------- Favorites ----------
async function toggleFavorite(id) {
  if (!state.userId) {
    alert("Please log in to save favorites");
    window.location.href = "login.html";
    return;
  }

  if (state.favorites.has(id)) {
    await db.removeFavorite(state.userId, id);
    state.favorites.delete(id);
  } else {
    await db.addFavorite(state.userId, id);
    state.favorites.add(id);
  }
  updateFavBadge();
  renderInstruments();
  renderFavorites();
}

async function persistFavorites() {
  // Favorites are now stored in the database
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
}

async function renderFavorites() {
  if (!els.favList) return;
  els.favList.innerHTML = "";

  if (!state.userId) {
    els.favList.innerHTML = `
      <div class="empty-favorites">
        <div class="empty-icon">🤍</div>
        <h3>Log in to save favorites</h3>
        <p>Log in to save instruments to your favorites.</p>
      </div>
    `;
    return;
  }

  const favInstruments = await db.getFavorites(state.userId);
  const favInstrumentIds = favInstruments.map((f) => f.instrumentId);
  const favInstrumentObjs = state.instruments.filter((i) => favInstrumentIds.includes(i.id));

  if (favInstrumentObjs.length === 0) {
    els.favList.innerHTML = `
      <div class="empty-favorites">
        <div class="empty-icon">🤍</div>
        <h3>No favorites yet</h3>
        <p>Tap the heart on any instrument to save it here.</p>
      </div>
    `;
    return;
  }

  favInstrumentObjs.forEach((inst) => {
    const item = document.createElement("div");
    item.className = "instrument-card";
    item.innerHTML = `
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
          <button class="card-fav active" aria-label="Remove from favorites" title="Remove from favorites">❤️</button>
        </div>
      </div>
    `;
    item.querySelector(".card-fav").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(inst.id);
    });
    item.addEventListener("click", () => openModal(inst.id));
    els.favList.appendChild(item);
  });
}

// ---------- Panel (Favorites Drawer) ----------
function openFavPanel() {
  renderFavorites();
  els.favPanel.style.display = "block";
  els.panelContainer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  els.panelClose.focus();
}

function closeFavPanel() {
  els.favPanel.style.display = "none";
  els.panelContainer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function bindPanelEvents() {
  els.panelClose.addEventListener("click", closeFavPanel);
  els.panelBackdrop.addEventListener("click", closeFavPanel);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeFavPanel();
  });
}

// ---------- Search ----------
function handleSearch() {
  state.searchQuery = els.searchInput.value.trim();
  renderInstruments();
}

els.searchInput.addEventListener("input", handleSearch);
els.searchBtn.addEventListener("click", handleSearch);

// Clear search
els.clearSearchBtn.addEventListener("click", () => {
  els.searchInput.value = "";
  state.searchQuery = "";
  renderInstruments();
  els.searchInput.focus();
});

// ---------- Filter change handlers ----------
els.regionFilter.addEventListener("change", (e) => {
  state.regionFilter = e.target.value;
  renderInstruments();
});

els.categoryFilter.addEventListener("change", (e) => {
  state.categoryFilter = e.target.value;
  renderInstruments();
});

els.countryFilter.addEventListener("change", (e) => {
  state.countryFilter = e.target.value;
  renderInstruments();
});

els.familyFilter.addEventListener("change", (e) => {
  state.familyFilter = e.target.value;
  renderInstruments();
});

els.resetFilters.addEventListener("click", () => {
  els.regionFilter.value = "all";
  els.categoryFilter.value = "all";
  els.countryFilter.value = "all";
  els.familyFilter.value = "all";
  state.regionFilter = "all";
  state.categoryFilter = "all";
  state.countryFilter = "all";
  state.familyFilter = "all";
  els.searchInput.value = "";
  state.searchQuery = "";
  renderInstruments();
});

// ---------- Navigation ----------
function bindEvents() {
  // Mobile menu toggle
  els.navToggle.addEventListener("click", () => {
    const isOpen = els.navMenu.classList.toggle("open");
    els.navToggle.setAttribute("aria-expanded", isOpen);
    const bars = els.navToggle.querySelectorAll(".nav-toggle-bar");
    if (isOpen) {
      bars[0].style.transform = "rotate(45deg) translate(5px, 6px)";
      bars[1].style.opacity = "0";
      bars[2].style.transform = "rotate(-45deg) translate(5px, -6px)";
    } else {
      bars[0].style.transform = "none";
      bars[1].style.opacity = "1";
      bars[2].style.transform = "none";
    }
  });

  // Close mobile menu on link click
  els.navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      els.navMenu.classList.remove("open");
      els.navToggle.setAttribute("aria-expanded", "false");
      const bars = els.navToggle.querySelectorAll(".nav-toggle-bar");
      bars[0].style.transform = "none";
      bars[1].style.opacity = "1";
      bars[2].style.transform = "none";
    });
  });

  // Favorites button
  els.favBtn.addEventListener("click", () => {
    if (els.favPanel.style.display === "block") {
      closeFavPanel();
    } else {
      openFavPanel();
    }
  });

  // Logout button
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      dbAuth.logout();
    });
  }

  bindPanelEvents();
}

// ---------- Header scroll effect ----------
let lastScrollY = window.scrollY;
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    els.header.style.boxShadow = "0 4px 6px -1px rgba(0,0,0,0.06)";
  } else {
    els.header.style.boxShadow = "none";
  }
  lastScrollY = window.scrollY;
});

// Expose openModal/closeModal globally
window.openModal = openModal;
window.closeModal = closeModal;
