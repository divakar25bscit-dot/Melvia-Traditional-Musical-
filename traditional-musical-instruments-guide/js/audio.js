// Traditional Musical Instruments Guide — Audio Samples Page Logic (Database-backed)

(function () {
  const db = window.db;
  const dbAuth = window.dbAuth;

  const state = {
    instruments: [],
    favorites: new Set(),
    searchQuery: "",
    favoritesOnly: false,
    userId: null,
  };

  let currentAudio = null;
  let currentCard = null;

  const els = {
    audioGrid: document.getElementById("audio-grid"),
    audioCount: document.getElementById("audio-count"),
    audioEmpty: document.getElementById("audio-empty"),
    clearFiltersBtn: document.getElementById("clear-audio-filters"),
    audioSearch: document.getElementById("audio-search"),
    pauseAllBtn: document.getElementById("pause-all-btn"),
    favoritesOnlyBtn: document.getElementById("favorites-only-btn"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
  };

  async function init() {
    const user = dbAuth.getCurrentUser();
    state.userId = user ? user.id : null;

    state.instruments = await db.getInstruments();

    if (state.userId) {
      const userFavorites = await db.getFavorites(state.userId);
      state.favorites = new Set(userFavorites.map((f) => f.instrumentId));
    }

    updateFavBadge();
    updateFavoritesOnlyBtn();
    renderAudio();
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
    updateFavBadge();
    renderAudio();
  }

  function stopAllAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    if (currentCard) {
      currentCard.classList.remove("playing");
    }
    currentAudio = null;
    currentCard = null;
  }

  function playAudio(audioEl, card) {
    stopAllAudio();
    currentAudio = audioEl;
    currentCard = card;
    card.classList.add("playing");

    audioEl.play().catch((err) => {
      console.warn("Audio playback failed:", err);
      card.classList.remove("playing");
      currentAudio = null;
      currentCard = null;
    });

    audioEl.addEventListener(
      "ended",
      function onEnded() {
        card.classList.remove("playing");
        currentAudio = null;
        currentCard = null;
        audioEl.removeEventListener("ended", onEnded);
      },
      { once: true }
    );
  }

  function getFilteredInstruments() {
    return state.instruments.filter((inst) => {
      if (!inst.audioSample) return false;

      const matchesSearch =
        inst.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.region.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        (inst.countries || []).some((c) => c.toLowerCase().includes(state.searchQuery.toLowerCase()));

      const matchesFav = !state.favoritesOnly || state.favorites.has(inst.id);

      return matchesSearch && matchesFav;
    });
  }

  function renderAudio() {
    if (!els.audioGrid) return;
    const filtered = getFilteredInstruments();

    els.audioCount.textContent = `${filtered.length} instrument${filtered.length !== 1 ? "s" : ""} with audio`;

    if (filtered.length === 0) {
      els.audioGrid.style.display = "none";
      els.audioEmpty.style.display = "block";
      return;
    }

    els.audioGrid.style.display = "grid";
    els.audioEmpty.style.display = "none";

    els.audioGrid.innerHTML = "";

    filtered.forEach((inst) => {
      const isFav = state.favorites.has(inst.id);

      const card = document.createElement("article");
      card.className = "audio-card";
      card.setAttribute("aria-label", `Audio sample for ${inst.name}`);

      card.innerHTML = `
        <div class="audio-visual">
          <span class="audio-icon">${inst.imageEmoji || "🎵"}</span>
          <span class="audio-category">${escapeHtml(inst.category)}</span>
        </div>
        <div class="audio-info">
          <h3 class="audio-name">${escapeHtml(inst.name)}</h3>
          <p class="audio-region">${escapeHtml(inst.region)} — ${escapeHtml(inst.countries.join(", "))}</p>
          <div class="audio-player-container">
            <audio id="audio-${inst.id}" src="${escapeHtml(inst.audioSample)}" preload="none"></audio>
          </div>
        </div>
        <div class="gallery-footer" style="padding:1rem 1.25rem; border-top:none; display:flex; justify-content:space-between; align-items:center;">
          <div class="card-add-collection">
            <select class="collection-select" data-inst-id="${inst.id}">
              <option value="">Add to collection</option>
            </select>
          </div>
          <button class="gallery-fav ${isFav ? "active" : ""}" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}" title="${isFav ? "Remove from favorites" : "Add to favorites"}" style="margin:0;">
            ${isFav ? "❤️" : "🤍"}
          </button>
          <a href="instrument-detail.html?id=${inst.id}" class="btn btn-outline" style="padding:0.5rem 1rem; font-size:0.85rem;">View Details</a>
        </div>
      `;

      const audioEl = card.querySelector(`#audio-${inst.id}`);
      audioEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (audioEl.paused) {
          playAudio(audioEl, card);
        } else {
          audioEl.pause();
          audioEl.currentTime = 0;
          card.classList.remove("playing");
          if (currentAudio === audioEl) {
            currentAudio = null;
            currentCard = null;
          }
        }
      });

      audioEl.addEventListener("ended", () => {
        card.classList.remove("playing");
        if (currentAudio === audioEl) {
          currentAudio = null;
          currentCard = null;
        }
      });

      const favBtn = card.querySelector(".gallery-fav");
      favBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        toggleFavorite(inst.id, favBtn);
      });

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

      els.audioGrid.appendChild(card);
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

  function updateFavoritesOnlyBtn() {
    if (els.favoritesOnlyBtn) {
      if (state.favoritesOnly) {
        els.favoritesOnlyBtn.classList.add("active");
        els.favoritesOnlyBtn.textContent = "⭐ Show All";
      } else {
        els.favoritesOnlyBtn.classList.remove("active");
        els.favoritesOnlyBtn.textContent = "⭐ Favorites Only";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    init();

    if (els.audioSearch) {
      els.audioSearch.addEventListener("input", () => {
        state.searchQuery = els.audioSearch.value.trim();
        renderAudio();
      });
    }

    if (els.pauseAllBtn) {
      els.pauseAllBtn.addEventListener("click", () => {
        stopAllAudio();
      });
    }

    if (els.favoritesOnlyBtn) {
      els.favoritesOnlyBtn.addEventListener("click", () => {
        state.favoritesOnly = !state.favoritesOnly;
        updateFavoritesOnlyBtn();
        renderAudio();
      });
    }

    if (els.clearFiltersBtn) {
      els.clearFiltersBtn.addEventListener("click", () => {
        state.searchQuery = "";
        state.favoritesOnly = false;
        if (els.audioSearch) els.audioSearch.value = "";
        updateFavoritesOnlyBtn();
        renderAudio();
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAllAudio();
      }
    });
  });
})();
