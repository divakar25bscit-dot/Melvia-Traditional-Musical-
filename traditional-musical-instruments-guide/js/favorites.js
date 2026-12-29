// Traditional Musical Instruments Guide — Favorites Page Logic (Database-backed)

(function () {
  const db = window.db;
  const dbAuth = window.dbAuth;

  const state = {
    favorites: new Set(),
    userId: null,
    instruments: [],
  };

  const els = {
    favoritesGrid: document.getElementById("favorites-grid"),
    favoritesEmpty: document.getElementById("favorites-empty"),
    favoritesCount: document.getElementById("favorites-count"),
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

    if (state.userId) {
      const userFavorites = await db.getFavorites(state.userId);
      state.favorites = new Set(userFavorites.map((f) => f.instrumentId));
    }

    updateFavBadge();
    renderFavorites();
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
    if (els.favoritesCount) {
      els.favoritesCount.textContent = `${count} favorite${count !== 1 ? "s" : ""}`;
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
      if (btn) {
        btn.classList.remove("active");
        btn.textContent = "🤍";
      }
    } else {
      await db.addFavorite(state.userId, id);
      state.favorites.add(id);
      if (btn) {
        btn.classList.add("active");
        btn.textContent = "❤️";
      }
    }
    updateFavBadge();
    renderFavorites();
  }

  async function removeFromCollection(id, btn) {
    if (!state.userId) return;
    if (btn) {
      btn.classList.add("removing");
      btn.style.transform = "scale(0)";
    }
    setTimeout(() => {
      state.favorites.delete(id);
      localStorage.setItem("tmi_favorites", JSON.stringify([...state.favorites]));
      updateFavBadge();
      renderFavorites();
    }, 200);
  }

  async function renderFavorites() {
    if (!els.favoritesGrid) return;
    const favInstruments = state.instruments.filter((i) => state.favorites.has(i.id));

    if (favInstruments.length === 0) {
      els.favoritesGrid.style.display = "none";
      els.favoritesEmpty.style.display = "block";
      updateFavBadge();
      return;
    }

    els.favoritesGrid.style.display = "grid";
    els.favoritesEmpty.style.display = "none";

    els.favoritesGrid.innerHTML = "";

    favInstruments.forEach((inst) => {
      const card = document.createElement("a");
      card.className = "favorite-card";
      card.href = `instrument-detail.html?id=${inst.id}`;
      card.setAttribute("aria-label", `View details for ${inst.name}`);

      card.innerHTML = `
        <div class="favorite-visual">
          <span class="favorite-icon">${inst.imageEmoji || "🎵"}</span>
          <span class="favorite-category-badge">${escapeHtml(inst.state || inst.region)}</span>
        </div>
        <div class="favorite-info">
          <h3 class="favorite-name">${escapeHtml(inst.name)}</h3>
          <p class="favorite-region">${escapeHtml(inst.region)}</p>
          <p class="favorite-description">${escapeHtml(inst.description)}</p>
        </div>
        <div class="favorite-footer">
          <span class="favorite-category">${escapeHtml(inst.category)}</span>
          <button class="favorite-unfav" aria-label="Remove ${inst.name} from favorites" title="Remove from favorites">❤️</button>
        </div>
      `;

      const unfavBtn = card.querySelector(".favorite-unfav");
      unfavBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        toggleFavorite(inst.id, unfavBtn);
      });

      els.favoritesGrid.appendChild(card);
    });

    updateFavBadge();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
