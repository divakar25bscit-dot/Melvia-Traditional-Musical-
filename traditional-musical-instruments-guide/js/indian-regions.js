// Traditional Musical Instruments Guide — Indian Regional Exploration Logic (Database-backed)

(function () {
  const db = window.db;
  const dbAuth = window.dbAuth;

  const state = {
    instruments: [],
    favorites: new Set(),
    userId: null,
  };

  const els = {
    stateCardsGrid: document.getElementById("state-cards-grid"),
    indianGrid: document.getElementById("indian-grid"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
  };

  const stateInfo = {
    "Tamil Nadu": { icon: "🎼", description: "The heartland of Carnatic classical music, Tamil Nadu is home to the veena, mridangam, nadaswaram, thavil, ghatam, and kanjira — instruments that define South Indian rhythm and melody." },
    Kerala: { icon: "🌴", description: "Known for its vibrant temple festival music, Kerala features the powerful chenda, edakka, and mizhavu — instruments central to Theyyam, Kathakali, and Kutiyattam traditions." },
    Karnataka: { icon: "🏛️", description: "A cradle of Carnatic music and Haridasa tradition, Karnataka has nurtured veena mastery and devotional song traditions that span centuries." },
    "Andhra Pradesh": { icon: "🎻", description: "Andhra Pradesh contributes to Carnatic music with the nadaswaram and thavil in temple rituals, alongside a rich folk music heritage." },
    "Uttar Pradesh": { icon: "🕌", description: "The cradle of Hindustani classical music, Uttar Pradesh is home to the tabla, sitar, sarod, shehnai, bansuri, and harmonium — instruments of North Indian raga tradition." },
    Nagaland: { icon: "🏔️", description: "In Northeast India, Nagaland's Naga log drum and other indigenous instruments reflect the region's tribal heritage, community gatherings, and forest-based culture." },
  };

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

  async function init() {
    const user = dbAuth.getCurrentUser();
    state.userId = user ? user.id : null;

    state.instruments = await db.getInstruments();

    if (state.userId) {
      const userFavorites = await db.getFavorites(state.userId);
      state.favorites = new Set(userFavorites.map((f) => f.instrumentId));
    }

    updateFavBadge();
    renderStateCards();
    renderInstruments();

    const selectedState = localStorage.getItem("tmi_selected_state");
    if (selectedState) {
      localStorage.removeItem("tmi_selected_state");
      renderInstruments(selectedState);
      setTimeout(() => {
        document.getElementById("instruments-grid")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      renderInstruments();
    }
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
    renderInstruments();
  }

  function getInstrumentsByState(stateName) {
    return state.instruments.filter((i) => i.state === stateName);
  }

  function renderStateCards() {
    if (!els.stateCardsGrid) return;
    const states = [...new Set(state.instruments.filter((i) => i.state).map((i) => i.state))].sort();
    els.stateCardsGrid.innerHTML = "";

    states.forEach((stateName) => {
      const instruments = getInstrumentsByState(stateName);
      const info = stateInfo[stateName] || { icon: "🎵", description: `Traditional instruments from ${stateName}.` };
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
        const instrumentsSection = document.getElementById("instruments-grid");
        if (instrumentsSection) {
          instrumentsSection.scrollIntoView({ behavior: "smooth" });
        }
        localStorage.setItem("tmi_selected_state", stateName);
        renderInstruments(stateName);
      });

      els.stateCardsGrid.appendChild(card);
    });
  }

  function renderInstruments(filterState = null) {
    if (!els.indianGrid) return;

    const instruments = filterState
      ? state.instruments.filter((i) => i.state === filterState)
      : state.instruments.filter((i) => i.state);

    els.indianGrid.innerHTML = "";

    if (instruments.length === 0) {
      els.indianGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <h3 style="margin: 0 0 0.5rem; color: var(--color-text);">No instruments found</h3>
          <p style="margin: 0;">Select a state to view its instruments.</p>
        </div>
      `;
      return;
    }

    instruments.forEach((inst) => {
      const isFav = state.favorites.has(inst.id);

      const item = document.createElement("a");
      item.className = "instrument-card";
      item.href = `instrument-detail.html?id=${inst.id}`;
      item.setAttribute("aria-label", `${inst.name} — Traditional Indian instrument`);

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

      els.indianGrid.appendChild(item);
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

  document.addEventListener("DOMContentLoaded", init);
})();
