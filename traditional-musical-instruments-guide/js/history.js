// Traditional Musical Instruments Guide — History Page Logic
// History page is primarily static content; this file is reserved for future interactivity.

(function () {
  const favBtn = document.getElementById("fav-btn");
  const favCount = document.getElementById("fav-count");

  function updateFavBadge() {
    const count = state.favorites.size;
    if (favCount) favCount.textContent = count;
    if (favBtn) {
      favBtn.setAttribute("aria-label", `View favorites (${count})`);
      favBtn.setAttribute("title", `View favorites (${count})`);
    }
  }

  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
  };

  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
  });
})();
