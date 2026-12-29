// Traditional Musical Instruments Guide — Favorites Page Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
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

  function updateFavBadge() {
    const count = state.favorites.size;
    if (els.favCount) {
      els.favCount.textContent = count;
      els.favCount.style.display = count > 0 ? "block" : "none";
    }
    if (els.favBtn) {
      favBtnHeart(els.favBtn, count > 0);
      els.favBtn.setAttribute("aria-label", `View favorites (${count})`);
      els.favBtn.setAttribute("title", `View favorites (${count})`);
    }
    if (els.favoritesCount) {
      els.favoritesCount.textContent = `${count} favorite${count !== 1 ? "s" : ""}`;
    }
  }

  function favBtnHeart(btn, isFav) {
    if (!btn) return;
    const heart = btn.querySelector(".fav-icon");
    if (heart) {
      heart.textContent = isFav ? "❤️" : "🤍";
    }
  }

  function isFavorite(id) {
    return state.favorites.has(id);
  }

  function toggleFavorite(id, btn) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      if (btn) {
        btn.textContent = "🤍";
        btn.classList.remove("removing");
      }
    } else {
      state.favorites.add(id);
      if (btn) {
        btn.textContent = "❤️";
        btn.classList.remove("removing");
      }
    }
    localStorage.setItem("tmi_favorites", JSON.stringify([...state.favorites]));
    updateFavBadge();
    renderFavorites();
  }

  function removeFavorite(id, btn) {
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

  function renderFavorites() {
    if (!els.favoritesGrid) return;
    const favInstruments = INSTRUMENTS.filter((i) => state.favorites.has(i.id));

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
        removeFavorite(inst.id, unfavBtn);
      });

      els.favoritesGrid.appendChild(card);
    });

    updateFavBadge();
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
    renderFavorites();
  });
})();
