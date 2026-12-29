// Traditional Musical Instruments Guide — Indian Instruments Page Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
  };

  const els = {
    indianGrid: document.getElementById("indian-grid"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
  };

  // Filter instruments from India
  const indianInstruments = INSTRUMENTS.filter((i) =>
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

  function renderIndianInstruments() {
    if (!els.indianGrid) return;
    els.indianGrid.innerHTML = "";

    indianInstruments.forEach((inst) => {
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
        e.preventDefault();
        recordRecentlyViewed(inst.id);
        window.location.href = `instrument-detail.html?id=${inst.id}`;
      });

      const favBtn = card.querySelector(".card-fav");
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

      els.indianGrid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
    renderIndianInstruments();

    // If coming back from browse with a selected instrument, open its modal
    const viewId = localStorage.getItem("tmi_view_instrument");
    if (viewId) {
      localStorage.removeItem("tmi_view_instrument");
      // We can't open the modal on this page; user is redirected to index.html#browse
      // where main.js will handle opening the modal if needed.
    }
  });
})();
