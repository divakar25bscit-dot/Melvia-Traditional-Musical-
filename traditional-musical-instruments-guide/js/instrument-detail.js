// Traditional Musical Instruments Guide — Instrument Detail Page Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
  };

  // ---------- Elements ----------
  const els = {
    pageTitle: document.getElementById("page-title"),
    detailName: document.getElementById("detail-name"),
    detailNameHero: document.getElementById("detail-name-hero"),
    detailRegion: document.getElementById("detail-region"),
    detailRegionHero: document.getElementById("detail-region-hero"),
    detailCategory: document.getElementById("detail-category"),
    detailBadge: document.getElementById("detail-badge"),
    detailIcon: document.getElementById("detail-icon"),
    detailDescription: document.getElementById("detail-description"),
    detailOrigin: document.getElementById("detail-origin"),
    detailHistory: document.getElementById("detail-history"),
    detailMaterials: document.getElementById("detail-materials"),
    detailHowPlayed: document.getElementById("detail-how-played"),
    detailCultural: document.getElementById("detail-cultural"),
    detailFavBtn: document.getElementById("detail-fav-btn"),
    detailAudio: document.getElementById("detail-audio"),
    audioSection: document.getElementById("audio-section"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
    relatedGrid: document.getElementById("related-grid"),
  };

  // ---------- Helpers ----------
  function getUrlParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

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

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
    } else {
      state.favorites.add(id);
    }
    localStorage.setItem("tmi_favorites", JSON.stringify([...state.favorites]));
    updateFavBadge();
    renderFavoriteButton();
  }

  function renderFavoriteButton() {
    const id = getUrlParam("id");
    if (!id) return;
    const inst = INSTRUMENTS.find((i) => i.id === id);
    if (!inst) return;
    if (isFavorite(inst.id)) {
      els.detailFavBtn.textContent = "❤️";
      els.detailFavBtn.classList.add("active");
      els.detailFavBtn.setAttribute("aria-label", "Remove from favorites");
      els.detailFavBtn.setAttribute("title", "Remove from favorites");
    } else {
      els.detailFavBtn.textContent = "🤍";
      els.detailFavBtn.classList.remove("active");
      els.detailFavBtn.setAttribute("aria-label", "Add to favorites");
      els.detailFavBtn.setAttribute("title", "Add to favorites");
    }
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

  // ---------- Materials ----------
  const instrumentMaterials = {
    djembe: "Hardwood body (single piece), goatskin or cowhide drumhead, rope or nylon tuning cords.",
    kora: "Large calabash gourd resonator, cowhide cover, hardwood neck, 21 nylon or fishing-line strings.",
    mbira: "Wooden soundboard, metal tines (keys) of varying lengths, gourd resonator (optional), bottle cap buzzers.",
    "talking-drum": "Hourglass-shaped wood body, goatskin or lizard skin drumheads, leather tension cords.",
    sitar: "Tuned gourd resonator (tumba), teak or tun wood neck and soundboard, brass or bronze frets, steel and brass strings.",
    erhu: "Hardwood resonator (hexagonal or circular), python or snakeskin soundboard, hardwood neck, silk or steel strings, bamboo bow.",
    shamisen: "Square wooden body, cat or dog skin soundboard, hardwood neck, silk or nylon strings, ivory or tortoiseshell plectrum (bachi).",
    gamelan: "Bronze or brass metallophones and gongs, bamboo or hardwood frames, hardwood or bamboo mallets, leather drumheads.",
    duduk: "Aged apricot wood body, wide cane double reed, wooden mouthpiece.",
    bagpipes: "Hardwood or African blackwood chanter and drones, leather or synthetic bag, cane or plastic reeds.",
    balalaika: "Spruce or fir soundboard, hardwood back and neck, steel or nylon strings.",
    "pan-flute": "Bamboo or cane tubes of graduated lengths, natural bindings or glue.",
    charango: "Wooden body (traditionally armadillo shell), hardwood neck, nylon or steel strings.",
    didgeridoo: "Eucalyptus branch naturally hollowed by termites, beeswax mouthpiece, natural ochre pigments (optional decoration).",
    ukulele: "Koa, mahogany, or spruce body, hardwood neck, nylon strings.",
    oud: "Lighter wood bowl (rosewood, walnut, or maple), spruce soundboard, hardwood fretless neck, nylon or gut strings.",
    darbuka: "Clay, ceramic, aluminum, or copper body, goatskin or synthetic drumhead.",
    ney: "Hollow reed (giant cane), wooden or plastic mouthpiece (bashpare).",
    "hurdy-gurdy": "Hardwood body and wheel, rosined cotton wheel, hardwood keys, gut or steel strings.",
    nyckelharpa: "Hardwood body and neck, metal keys acting as tangents, steel strings, horsehair bow.",
    veena: "Jackwood body, large gourd resonator, brass frets, steel and brass strings.",
    tabla: "Wood (dayan) and clay or metal (bayan) drums, goatskin heads, black tuning paste (syahi) of iron filings and rice paste.",
    mridangam: "Jackwood barrel body, animal skin heads (goat or cow), leather straps.",
    bansuri: "Single piece of bamboo, natural bindings or thread for finger hole adjustment.",
    nadaswaram: "Hardwood body (aacha or bamboo), wide double reed, wooden or ivory mouthpiece.",
    thavil: "Jackwood barrel body, animal skin heads, leather straps.",
    accordion: "Wooden or plastic bellows, reed blocks (brass or steel reeds), piano or button keys, bass buttons, leather or synthetic straps.",
    harmonium: "Wooden case and frame, brass reeds, hand-pumped bellows, keyboard keys, wooden stops.",
  };

  function getMaterials(inst) {
    return instrumentMaterials[inst.id] || "Traditional materials specific to this instrument's cultural origin.";
  }

  // ---------- Render ----------
  function renderInstrument(inst) {
    if (!inst) {
      // Not found
      document.title = "Instrument Not Found | Traditional Musical Instruments Guide";
      if (els.pageTitle) els.pageTitle.textContent = "Instrument Not Found";
      return;
    }

    // Page title
    document.title = `${inst.name} | Traditional Musical Instruments Guide`;
    if (els.pageTitle) els.pageTitle.textContent = `${inst.name} | Traditional Musical Instruments Guide`;

    // Header
    els.detailName.textContent = inst.name;
    els.detailNameHero.textContent = inst.name;
    els.detailRegion.textContent = inst.region;
    els.detailRegionHero.textContent = inst.region;
    els.detailCategory.textContent = `${inst.category} • ${inst.family}`;
    els.detailBadge.textContent = inst.category;
    els.detailIcon.textContent = inst.imageEmoji || "🎵";
    els.detailDescription.textContent = inst.description;

    // Detail sections
    els.detailOrigin.textContent = `${inst.region} — ${inst.countries.join(", ")}`;
    els.detailHistory.textContent = inst.history;
    els.detailMaterials.textContent = getMaterials(inst);
    els.detailHowPlayed.textContent = inst.howPlayed;
    els.detailCultural.textContent = inst.culturalSignificance;

    // Audio
    if (inst.audioSample) {
      els.audioSection.style.display = "block";
      els.detailAudio.src = inst.audioSample;
    } else {
      els.audioSection.style.display = "none";
    }

    // Favorite button
    renderFavoriteButton();

    // Related instruments (same category, excluding current)
    const related = INSTRUMENTS.filter(
      (i) => i.category === inst.category && i.id !== inst.id
    ).slice(0, 4);

    els.relatedGrid.innerHTML = "";
    if (related.length === 0) {
      els.relatedGrid.innerHTML = `
        <p style="color:var(--color-text-muted); text-align:center;">No related instruments found.</p>
      `;
    } else {
      related.forEach((inst2) => {
        const card = document.createElement("a");
        card.className = "related-card";
        card.href = `instrument-detail.html?id=${inst2.id}`;
        card.innerHTML = `
          <div class="related-icon">${inst2.imageEmoji || "🎵"}</div>
          <h3 class="related-title">${escapeHtml(inst2.name)}</h3>
          <p class="related-region">${escapeHtml(inst2.region)}</p>
        `;
        els.relatedGrid.appendChild(card);
      });
    }
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    const id = getUrlParam("id");
    if (!id) {
      // No ID — show not found
      document.title = "Instrument Not Found | Traditional Musical Instruments Guide";
      if (els.pageTitle) els.pageTitle.textContent = "Instrument Not Found";
      return;
    }

    const inst = INSTRUMENTS.find((i) => i.id === id);
    renderInstrument(inst);

    // Set up collection dropdown
    const collectionSelect = document.querySelector(".collection-select");
    if (collectionSelect) {
      collectionSelect.setAttribute("data-inst-id", id);
      Object.keys(state.collections).forEach((collId) => {
        const coll = state.collections[collId];
        const option = document.createElement("option");
        option.value = collId;
        option.textContent = coll.name;
        if (coll.instruments && coll.instruments.includes(id)) {
          option.disabled = true;
          option.textContent = `✓ ${coll.name}`;
        }
        collectionSelect.appendChild(option);
      });
      collectionSelect.addEventListener("change", (e) => {
        const collId = e.target.value;
        if (!collId) return;
        addToCollection(collId, id);
        e.target.value = "";
      });
    }

    // Favorite button click
    els.detailFavBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(id);
    });

    updateFavBadge();
  });
})();
