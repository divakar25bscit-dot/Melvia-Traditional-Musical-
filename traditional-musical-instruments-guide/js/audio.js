// Traditional Musical Instruments Guide — Audio Samples Page Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
    searchQuery: "",
    favoritesOnly: false,
  };

  // Track currently playing audio element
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
    renderAudio(); // re-render to reflect favorites-only state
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

  // ---------- Audio management ----------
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
    // Stop any currently playing audio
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

    // When audio ends, clear playing state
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

  // ---------- Filtering ----------
  function getFilteredInstruments() {
    return INSTRUMENTS.filter((inst) => {
      // Only instruments with audio samples
      if (!inst.audioSample) return false;

      const matchesSearch =
        inst.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.region.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.countries.some((c) => c.toLowerCase().includes(state.searchQuery.toLowerCase()));

      const matchesFav = !state.favoritesOnly || isFavorite(inst.id);

      return matchesSearch && matchesFav;
    });
  }

  // ---------- Render ----------
  function renderAudio() {
    if (!els.audioGrid) return;
    const filtered = getFilteredInstruments();

    els.audioCount.textContent = `${filtered.length} instrument${
      filtered.length !== 1 ? "s" : ""
    } with audio`;

    if (filtered.length === 0) {
      els.audioGrid.style.display = "none";
      els.audioEmpty.style.display = "block";
      return;
    }

    els.audioGrid.style.display = "grid";
    els.audioEmpty.style.display = "none";

    els.audioGrid.innerHTML = "";

    filtered.forEach((inst) => {
      const isFav = isFavorite(inst.id);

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
          <p class="audio-region">${escapeHtml(inst.region)} — ${escapeHtml(
        inst.countries.join(", ")
      )}</p>
          <div class="audio-player-container">
            <audio
              id="audio-${inst.id}"
              src="${escapeHtml(inst.audioSample)}"
              preload="none"
            ></audio>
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

      // Set up audio element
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

      // Audio ended handler
      audioEl.addEventListener("ended", () => {
        card.classList.remove("playing");
        if (currentAudio === audioEl) {
          currentAudio = null;
          currentCard = null;
        }
      });

      // Favorite button
      const favBtn = card.querySelector(".gallery-fav");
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

      els.audioGrid.appendChild(card);
    });
  }

  // ---------- Filter chips (favorites only toggle) ----------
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
    updateFavBadge();
    updateFavoritesOnlyBtn();
    renderAudio();

    // Search
    if (els.audioSearch) {
      els.audioSearch.addEventListener("input", () => {
        state.searchQuery = els.audioSearch.value.trim();
        renderAudio();
      });
    }

    // Pause all
    if (els.pauseAllBtn) {
      els.pauseAllBtn.addEventListener("click", () => {
        stopAllAudio();
      });
    }

    // Favorites only toggle
    if (els.favoritesOnlyBtn) {
      els.favoritesOnlyBtn.addEventListener("click", () => {
        state.favoritesOnly = !state.favoritesOnly;
        updateFavoritesOnlyBtn();
        renderAudio();
      });
    }

    // Clear filters
    if (els.clearFiltersBtn) {
      els.clearFiltersBtn.addEventListener("click", () => {
        state.searchQuery = "";
        state.favoritesOnly = false;
        if (els.audioSearch) els.audioSearch.value = "";
        updateFavoritesOnlyBtn();
        renderAudio();
      });
    }

    // Stop all audio when page visibility changes
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAllAudio();
      }
    });
  });
})();
