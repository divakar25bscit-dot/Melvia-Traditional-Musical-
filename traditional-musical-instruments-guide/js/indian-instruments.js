// Traditional Musical Instruments Guide — Indian Instruments Page Logic (Database-backed)

(function () {
  const db = window.db;
  const dbAuth = window.dbAuth;

  const state = {
    instruments: [],
    favorites: new Set(),
    userId: null,
  };

  const els = {
    indianGrid: document.getElementById("indian-grid"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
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

    // Filter instruments from India
    const indianInstruments = state.instruments.filter((i) =>
      i.countries.some((c) => c.toLowerCase().includes("india"))
    );

    // Sort to match requested order: veena, sitar, tabla, mridangam, flute, nadaswaram, thavil
    const order = ["veena", "sitar", "tabla", "mridangam", "bansuri", "nadaswaram", "thavil"];
    indianInstruments.sort((a, b) => {
      const ai = order.indexOf(a.id);
      const bi = order.indexOf(b.id);
      if (ai === -1 && bi === -1) return 0;
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });

    if (state.userId) {
      const userFavorites = await db.getFavorites(state.userId);
      state.favorites = new Set(userFavorites.map((f) => f.instrumentId));
    }

    renderIndianInstruments(indianInstruments);
    updateFavBadge();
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
    renderIndianInstruments(state.instruments.filter((i) => i.countries.some((c) => c.toLowerCase().includes("india"))));
  }

  function renderIndianInstruments(instruments) {
    if (!els.indianGrid) return;
    els.indianGrid.innerHTML = "";

    instruments.forEach((inst) => {
      const isFav = state.favorites.has(inst.id);

      const card = document.createElement("a");
      card.className = "instrument-card";
      card.href = "#";
      card.setAttribute("aria-label", `${inst.name} — Traditional Indian instrument`);

      card.innerHTML = `
        <div class="card-visual">
          <span class="card-icon">${inst.imageEmoji}</span>
          <span class="card-badge">${escapeHtml(inst.region)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(inst.name)}</h3>
          <p class="card-region">${escapeHtml(inst.countries.join(", "))}</p>
          <p class="card-excerpt">${escapeHtml(inst.description)}</p>
          <div class="card-footer">
            <span class="card-category">${escapeHtml(inst.category)}</span>
            <div class="card-add-collection">
              <select class="collection-select" data-inst-id="${inst.id}">
                <option value="">Add to collection</option>
              </select>
            </div>
            <button class="card-fav ${isFav ? "active" : ""}" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}" title="${isFav ? "Remove from favorites" : "Add to favorites"}">
              ${isFav ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      `;

      card.addEventListener("click", (e) => {
        if (e.target.closest(".card-fav")) return;
        if (e.target.closest(".card-add-collection")) return;
        e.preventDefault();
        localStorage.setItem("tmi_view_instrument", inst.id);
        window.location.href = `instrument-detail.html?id=${inst.id}`;
      });

      const favBtn = card.querySelector(".card-fav");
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

      els.indianGrid.appendChild(card);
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
