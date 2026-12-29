// Traditional Musical Instruments Guide — Indian Regional Exploration Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const STATES = window.STATES || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
  };

  const els = {
    stateCardsGrid: document.getElementById("state-cards-grid"),
    instrumentsGrid: document.getElementById("instruments-grid"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
  };

  // State information
  const stateInfo = {
    "Tamil Nadu": {
      icon: "🎼",
      description:
        "The heartland of Carnatic classical music, Tamil Nadu is home to the veena, mridangam, nadaswaram, thavil, ghatam, and kanjira — instruments that define South Indian rhythm and melody.",
    },
    Kerala: {
      icon: "🌴",
      description:
        "Known for its vibrant temple festival music, Kerala features the powerful chenda, edakka, and mizhavu — instruments central to Theyyam, Kathakali, and Kutiyattam traditions.",
    },
    Karnataka: {
      icon: "🏛️",
      description:
        "A cradle of Carnatic music and Haridasa tradition, Karnataka has nurtured veena mastery and devotional song traditions that span centuries.",
    },
    "Andhra Pradesh": {
      icon: "🎻",
      description:
        "Andhra Pradesh contributes to Carnatic music with the nadaswaram and thavil in temple rituals, alongside a rich folk music heritage.",
    },
    "Uttar Pradesh": {
      icon: "🕌",
      description:
        "The cradle of Hindustani classical music, Uttar Pradesh is home to the tabla, sitar, sarod, shehnai, bansuri, and harmonium — instruments of North Indian raga tradition.",
    },
    Nagaland: {
      icon: "🏔️",
      description:
        "In Northeast India, Nagaland's Naga log drum and other indigenous instruments reflect the region's tribal heritage, community gatherings, and forest-based culture.",
    },
  };

  // State colors for visual variety
  const stateColors = {
    "Tamil Nadu": ["#ef4444", "#f59e0b"],
    Kerala: ["#10b981", "#0ea5e9"],
    Karnataka: ["#7c3aed", "#ef4444"],
    "Andhra Pradesh": ["#f59e0b", "#ef4444"],
    "Uttar Pradesh": ["#ef4444", "#7c3aed"],
    Nagaland: ["#6b7280", "#f59e0b"],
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

  // Get instruments by state
  function getInstrumentsByState(stateName) {
    return INSTRUMENTS.filter((i) => i.state === stateName);
  }

  // Render state cards
  function renderStateCards() {
    if (!els.stateCardsGrid) return;
    els.stateCardsGrid.innerHTML = "";

    STATES.forEach((stateName) => {
      const instruments = getInstrumentsByState(stateName);
      const info = stateInfo[stateName] || {
        icon: "🎵",
        description: `Traditional instruments from ${stateName}.`,
      };
      const colors = stateColors[stateName] || ["#6b7280", "#f59e0b"];

      const card = document.createElement("a");
      card.className = "state-card";
      card.href = "#";
      card.setAttribute("aria-label", `View instruments from ${stateName}`);

      card.innerHTML = `
        <div class="state-visual" style="background: linear-gradient(135deg, ${colors[0]}, ${colors[1]});">
          <span class="state-icon">${info.icon}</span>
          <span class="state-category-badge">${instruments.length} instruments</span>
        </div>
        <div class="state-info">
          <h3 class="state-name">${escapeHtml(stateName)}</h3>
          <p class="state-instrument-count">${instruments.length} traditional instruments</p>
          <p class="state-description">${escapeHtml(info.description)}</p>
        </div>
        <div class="state-footer">
          <span class="state-arrow">→</span>
        </div>
      `;

      card.addEventListener("click", (e) => {
        e.preventDefault();
        // Scroll to instruments section and highlight this state's instruments
        const instrumentsSection = document.getElementById("instruments-grid");
        if (instrumentsSection) {
          instrumentsSection.scrollIntoView({ behavior: "smooth" });
        }
        // Store selected state to highlight
        localStorage.setItem("tmi_selected_state", stateName);
        renderInstruments(stateName);
      });

      els.stateCardsGrid.appendChild(card);
    });
  }

  // Render instruments grid
  function renderInstruments(filterState = null) {
    if (!els.instrumentsGrid) return;

    const instruments = filterState
      ? INSTRUMENTS.filter((i) => i.state === filterState)
      : INSTRUMENTS.filter((i) => i.state);

    els.instrumentsGrid.innerHTML = "";

    if (instruments.length === 0) {
      els.instrumentsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <h3 style="margin: 0 0 0.5rem; color: var(--color-text);">No instruments found</h3>
          <p style="margin: 0;">Select a state to view its instruments.</p>
        </div>
      `;
      return;
    }

    instruments.forEach((inst) => {
      const isFav = isFavorite(inst.id);

      const item = document.createElement("a");
      item.className = "instrument-card";
      item.href = `instrument-detail.html?id=${inst.id}`;
      item.setAttribute("aria-label", `View details for ${inst.name}`);

      item.innerHTML = `
        <div class="instrument-visual">
          <span class="instrument-icon">${inst.imageEmoji || "🎵"}</span>
          <span class="instrument-badge">${escapeHtml(inst.state)}</span>
        </div>
        <div class="instrument-info">
          <h3 class="instrument-title">${escapeHtml(inst.name)}</h3>
          <span class="instrument-category">${escapeHtml(inst.category)}</span>
        </div>
        <div class="gallery-footer" style="padding:0.75rem 1rem; border-top:none; display:flex; justify-content:space-between; align-items:center;">
          <div class="card-add-collection">
            <select class="collection-select" data-inst-id="${inst.id}">
              <option value="">Add to collection</option>
            </select>
          </div>
          <button class="gallery-fav ${isFav ? "active" : ""}" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}" title="${isFav ? "Remove from favorites" : "Add to favorites"}" style="margin:0;">
            ${isFav ? "❤️" : "🤍"}
          </button>
          <span style="font-size:0.75rem; color:var(--color-text-muted); font-weight:600;">${escapeHtml(inst.region)}</span>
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

      els.instrumentsGrid.appendChild(item);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
    renderStateCards();

    // Check for pre-selected state
    const selectedState = localStorage.getItem("tmi_selected_state");
    if (selectedState) {
      localStorage.removeItem("tmi_selected_state");
      renderInstruments(selectedState);
      // Scroll to instruments section
      setTimeout(() => {
        document.getElementById("instruments-grid")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      renderInstruments();
    }
  });
})();
