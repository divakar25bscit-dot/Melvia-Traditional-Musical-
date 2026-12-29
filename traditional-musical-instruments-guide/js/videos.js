// Traditional Musical Instruments Guide — Video Learning Page Logic (Database-backed)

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
    videoGrid: document.getElementById("video-grid"),
    videoCount: document.getElementById("video-count"),
    videoEmpty: document.getElementById("video-empty"),
    clearFiltersBtn: document.getElementById("clear-video-filters"),
    videoSearch: document.getElementById("video-search"),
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

  const videoData = {
    djembe: "https://www.w3schools.com/html/mov_bbb.mp4",
    kora: "https://www.w3schools.com/html/mov_bbb.mp4",
    mbira: "https://www.w3schools.com/html/mov_bbb.mp4",
    "talking-drum": "https://www.w3schools.com/html/mov_bbb.mp4",
    sitar: "https://www.w3schools.com/html/mov_bbb.mp4",
    erhu: "https://www.w3schools.com/html/mov_bbb.mp4",
    shamisen: "https://www.w3schools.com/html/mov_bbb.mp4",
    gamelan: "https://www.w3schools.com/html/mov_bbb.mp4",
    duduk: "https://www.w3schools.com/html/mov_bbb.mp4",
    bagpipes: "https://www.w3schools.com/html/mov_bbb.mp4",
    balalaika: "https://www.w3schools.com/html/mov_bbb.mp4",
    "pan-flute": "https://www.w3schools.com/html/mov_bbb.mp4",
    charango: "https://www.w3schools.com/html/mov_bbb.mp4",
    didgeridoo: "https://www.w3schools.com/html/mov_bbb.mp4",
    ukulele: "https://www.w3schools.com/html/mov_bbb.mp4",
    oud: "https://www.w3schools.com/html/mov_bbb.mp4",
    darbuka: "https://www.w3schools.com/html/mov_bbb.mp4",
    ney: "https://www.w3schools.com/html/mov_bbb.mp4",
    "hurdy-gurdy": "https://www.w3schools.com/html/mov_bbb.mp4",
    nyckelharpa: "https://www.w3schools.com/html/mov_bbb.mp4",
    veena: "https://www.w3schools.com/html/mov_bbb.mp4",
    tabla: "https://www.w3schools.com/html/mov_bbb.mp4",
    mridangam: "https://www.w3schools.com/html/mov_bbb.mp4",
    bansuri: "https://www.w3schools.com/html/mov_bbb.mp4",
    nadaswaram: "https://www.w3schools.com/html/mov_bbb.mp4",
    thavil: "https://www.w3schools.com/html/mov_bbb.mp4",
    accordion: "https://www.w3schools.com/html/mov_bbb.mp4",
    harmonium: "https://www.w3schools.com/html/mov_bbb.mp4",
    edakka: "https://www.w3schools.com/html/mov_bbb.mp4",
    ghatam: "https://www.w3schools.com/html/mov_bbb.mp4",
    kanjira: "https://www.w3schools.com/html/mov_bbb.mp4",
    sarod: "https://www.w3schools.com/html/mov_bbb.mp4",
    shehnai: "https://www.w3schools.com/html/mov_bbb.mp4",
    mizhavu: "https://www.w3schools.com/html/mov_bbb.mp4",
    "nagaland-drum": "https://www.w3schools.com/html/mov_bbb.mp4",
  };

  const videoDescriptions = {
    djembe: "Learn the three fundamental djembe strokes — bass, tone, and slap — and how they create the heartbeat of West African rhythms.",
    kora: "Watch a griot demonstrate the 21-string kora, showing how melody, harmony, and rhythm are played simultaneously.",
    mbira: "Discover the interlocking patterns of the Zimbabwean mbira thumb piano and its role in spiritual ceremonies.",
    "talking-drum": "See how the talking drum mimics human speech through pitch modulation using tension cords.",
    sitar: "Observe the intricate sitar technique — meend, gamaka, and sympathetic strings — in Hindustani classical music.",
    erhu: "Watch the Chinese erhu being played with its distinctive sliding technique and expressive bowing.",
    shamisen: "Learn how the Japanese shamisen is struck with the bachi plectrum in traditional folk and theater music.",
    gamelan: "Experience the interlocking layers of a Balinese gamelan ensemble with metallophones, gongs, and drums.",
    duduk: "Hear the mellow, breathy sound of the Armenian duduk and its circular breathing technique.",
    bagpipes: "Watch the Great Highland bagpipes being played, with the chanter, drones, and bag working together.",
    balalaika: "See the Russian balalaika being strummed with its distinctive triangular body and bright sound.",
    "pan-flute": "Discover the Andean pan flute (siku) and how musicians move between pipes to create melodies.",
    charango: "Learn the charango's rapid strumming patterns that drive Andean folk ensembles.",
    didgeridoo: "Observe the didgeridoo's drone and circular breathing technique in Aboriginal Australian music.",
    ukulele: "Watch the ukulele's cheerful strumming patterns and fingerpicking styles from Hawaii.",
    oud: "See the fretless oud being played with microtonal slides essential to maqam-based music.",
    darbuka: "Learn the dum, tek, and ka strokes that make the darbuka the heartbeat of Arabic music.",
    ney: "Watch the Sufi ney being played with its breathy, soulful tone and circular breathing.",
    "hurdy-gurdy": "See the medieval hurdy-gurdy's crank-driven wheel and keyboard in action.",
    nyckelharpa: "Discover the Swedish nyckelharpa's keyed fiddle technique and resonant sympathetic strings.",
    veena: "Learn the veena's sliding gamaka technique central to Carnatic classical music.",
    tabla: "Watch the tabla's complex bols (rhythmic syllables) and tala cycles in North Indian classical music.",
    mridangam: "See the mridangam's bass and treble strokes forming the foundation of Carnatic music.",
    bansuri: "Watch the bamboo bansuri flute's breathy meend and its connection to Krishna devotion.",
    nadaswaram: "Observe the loud, auspicious nadaswaram played at South Indian temple festivals.",
    thavil: "Learn the thavil's powerful rhythms played with stick and hand in temple processions.",
    accordion: "See the accordion's bellows control and button technique in folk traditions.",
    harmonium: "Watch the harmonium's hand-pumped bellows and keyboard in devotional music.",
    edakka: "Watch the edakka being played in Kerala temple rituals.",
    ghatam: "See the clay pot ghatam being played in Carnatic music.",
    kanjira: "Watch the kanjira frame drum adding sparkle to Carnatic percussion.",
    sarod: "Learn the sarod's fretless fingerboard technique in Hindustani classical music.",
    shehnai: "Watch the shehnai being played at Indian weddings and temple festivals.",
    mizhavu: "See the mizhavu copper pot drum used in Kutiyattam Sanskrit theatre.",
    "nagaland-drum": "Watch the Naga log drum being played in community celebrations.",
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
    renderVideos();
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
    renderVideos();
  }

  function renderVideos() {
    if (!els.videoGrid) return;

    const filtered = INSTRUMENTS.filter((inst) => {
      const matchesSearch =
        inst.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.region.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        inst.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        (inst.countries || []).some((c) => c.toLowerCase().includes(state.searchQuery.toLowerCase()));

      const matchesFilter =
        state.activeFilter === "all" || inst.category === state.activeFilter;

      return matchesSearch && matchesFilter;
    });

    els.videoCount.textContent = `${filtered.length} video${filtered.length !== 1 ? "s" : ""}`;

    if (filtered.length === 0) {
      els.videoGrid.style.display = "none";
      els.videoEmpty.style.display = "block";
      return;
    }

    els.videoGrid.style.display = "grid";
    els.videoEmpty.style.display = "none";

    els.videoGrid.innerHTML = "";

    filtered.forEach((inst) => {
      const isFav = state.favorites.has(inst.id);
      const videoUrl = videoData[inst.id] || "";
      const videoDesc = videoDescriptions[inst.id] || inst.description;

      const card = document.createElement("article");
      card.className = "video-card";
      card.setAttribute("aria-label", `Video demonstration of ${inst.name}`);

      card.innerHTML = `
        <div class="video-player-wrapper">
          ${videoUrl ? `
            <video id="video-${inst.id}" src="${escapeHtml(videoUrl)}" preload="none" poster=""></video>
            <div class="video-play-overlay" aria-label="Play video for ${inst.name}" role="button" tabindex="0">
              <div class="video-play-button">
                <div class="video-play-icon"></div>
              </div>
            </div>
          ` : `
            <div class="video-play-overlay" style="background: rgba(0,0,0,0.2); cursor: not-allowed;">
              <div class="video-play-button" style="background: #6b7280;">
                <div class="video-play-icon"></div>
              </div>
            </div>
          `}
          <span class="video-category-badge">${escapeHtml(inst.category)}</span>
        </div>
        <div class="video-info">
          <h3 class="video-name">${escapeHtml(inst.name)}</h3>
          <p class="video-region">${escapeHtml(inst.region)} — ${escapeHtml(inst.countries.join(", "))}</p>
          <p class="video-description">${escapeHtml(videoDesc)}</p>
        </div>
        <div class="video-footer">
          <div class="card-add-collection">
            <select class="collection-select" data-inst-id="${inst.id}">
              <option value="">Add to collection</option>
            </select>
          </div>
          <span class="video-duration">Demo</span>
          <button class="video-fav ${isFav ? "active" : ""}" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}" title="${isFav ? "Remove from favorites" : "Add to favorites"}" style="margin:0;">
            ${isFav ? "❤️" : "🤍"}
          </button>
        </div>
      `;

      const videoEl = card.querySelector(`#video-${inst.id}`);
      const playOverlay = card.querySelector(".video-play-overlay");

      if (videoEl && playOverlay) {
        playOverlay.addEventListener("click", (e) => {
          e.stopPropagation();
          e.preventDefault();
          videoEl.play().catch((err) => {
            console.warn("Video playback failed:", err);
            alert("Video playback is not available in this browser. Please try a different browser or device.");
          });
        });

        playOverlay.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            videoEl.play().catch((err) => {
              console.warn("Video playback failed:", err);
            });
          }
        });

        videoEl.addEventListener("play", () => {
          playOverlay.style.display = "none";
        });

        videoEl.addEventListener("pause", () => {
          playOverlay.style.display = "flex";
        });

        videoEl.addEventListener("ended", () => {
          playOverlay.style.display = "flex";
        });
      }

      const favBtn = card.querySelector(".video-fav");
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

      els.videoGrid.appendChild(card);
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

  function renderFilterChips() {
    if (!els.filterChips) return;
    const categories = [...new Set(state.instruments.map((i) => i.category))].sort();
    els.filterChips.innerHTML = "";

    const allChip = document.createElement("button");
    allChip.className = `filter-chip ${state.activeFilter === "all" ? "active" : ""}`;
    allChip.textContent = "All Videos";
    allChip.setAttribute("aria-pressed", state.activeFilter === "all");
    allChip.addEventListener("click", () => {
      state.activeFilter = "all";
      updateChipStates();
      renderVideos();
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
        renderVideos();
      });
      els.filterChips.appendChild(chip);
    });
  }

  function updateChipStates() {
    if (!els.filterChips) return;
    const chips = els.filterChips.querySelectorAll(".filter-chip");
    chips.forEach((chip) => {
      const isAll = chip.textContent === "All Videos";
      const active = isAll ? state.activeFilter === "all" : state.activeFilter === chip.textContent.replace(/^[^\w]*(\w+).*$/, "$1");
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", active);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    init();

    if (els.videoSearch) {
      els.videoSearch.addEventListener("input", () => {
        state.searchQuery = els.videoSearch.value.trim();
        renderVideos();
      });
    }

    if (els.clearFiltersBtn) {
      els.clearFiltersBtn.addEventListener("click", () => {
        state.searchQuery = "";
        state.activeFilter = "all";
        if (els.videoSearch) els.videoSearch.value = "";
        renderFilterChips();
        renderVideos();
      });
    }
  });
})();
