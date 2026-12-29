// Traditional Musical Instruments Guide — Collections Page Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    collections: JSON.parse(localStorage.getItem("tmi_collections") || "{}"),
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
    activeCollectionId: null,
  };

  const els = {
    collectionsGrid: document.getElementById("collections-grid"),
    collectionsEmpty: document.getElementById("collections-empty"),
    statCollectionCount: document.getElementById("stat-collection-count"),
    statCollectionInstruments: document.getElementById("stat-collection-instruments"),
    createForm: document.getElementById("create-collection-form"),
    collectionNameInput: document.getElementById("collection-name"),
    colorPicker: document.getElementById("color-picker"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),

    // Modal
    modal: document.getElementById("collection-detail-modal"),
    modalBackdrop: document.querySelector(".collection-detail-backdrop"),
    modalClose: document.getElementById("collection-detail-close"),
    modalBody: document.getElementById("collection-detail-body"),
    modalTitle: document.getElementById("collection-detail-title"),
    modalStats: document.getElementById("collection-stats"),
    modalRenameBtn: document.getElementById("collection-detail-rename"),
    modalDeleteBtn: document.getElementById("collection-detail-delete"),
  };

  // Default colors for collections
  const COLLECTION_COLORS = [
    "#7c3aed", // purple
    "#0ea5e9", // blue
    "#10b981", // green
    "#f59e0b", // amber
    "#ef4444", // red
    "#6b7280", // gray
    "#ec4899", // pink
    "#8b5cf6", // violet
  ];

  // ---------- Helpers ----------
  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function generateId() {
    return "coll_" + Date.now() + "_" + Math.random().toString(36).substr(2, 6);
  }

  function saveCollections() {
    localStorage.setItem("tmi_collections", JSON.stringify(state.collections));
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
  }

  function updateStats() {
    const collectionCount = Object.keys(state.collections).length;
    const instrumentCount = Object.values(state.collections).reduce(
      (sum, coll) => sum + (coll.instruments ? coll.instruments.length : 0),
      0
    );
    if (els.statCollectionCount) els.statCollectionCount.textContent = collectionCount;
    if (els.statCollectionInstruments) els.statCollectionInstruments.textContent = instrumentCount;
  }

  // ---------- Color picker ----------
  function renderColorPicker() {
    if (!els.colorPicker) return;
    els.colorPicker.innerHTML = "";
    COLLECTION_COLORS.forEach((color) => {
      const option = document.createElement("div");
      option.className = "color-option";
      option.style.backgroundColor = color;
      option.addEventListener("click", () => {
        // Remove selected from all
        els.colorPicker.querySelectorAll(".color-option").forEach((o) => o.classList.remove("selected"));
        option.classList.add("selected");
        option.dataset.selectedColor = color;
      });
      // Select first by default
      if (COLLECTION_COLORS.indexOf(color) === 0) {
        option.classList.add("selected");
        option.dataset.selectedColor = color;
      }
      els.colorPicker.appendChild(option);
    });
  }

  function getSelectedColor() {
    const selected = els.colorPicker.querySelector(".color-option.selected");
    return selected ? selected.dataset.selectedColor : COLLECTION_COLORS[0];
  }

  // ---------- Render collections ----------
  function renderCollections() {
    if (!els.collectionsGrid) return;
    const collectionIds = Object.keys(state.collections);
    els.collectionsGrid.innerHTML = "";

    if (collectionIds.length === 0) {
      els.collectionsEmpty.style.display = "block";
      els.collectionsGrid.style.display = "none";
    } else {
      els.collectionsEmpty.style.display = "none";
      els.collectionsGrid.style.display = "grid";

      collectionIds.forEach((id) => {
        const coll = state.collections[id];
        if (!coll) return;

        const card = document.createElement("article");
        card.className = "collection-card";
        card.setAttribute("aria-label", `View collection: ${escapeHtml(coll.name)}`);
        card.innerHTML = `
          <div class="collection-visual" style="background: linear-gradient(135deg, ${coll.color || COLLECTION_COLORS[0]}, ${coll.color || COLLECTION_COLORS[0]})dd;">
            <span class="collection-icon">📁</span>
          </div>
          <div class="collection-info">
            <h3 class="collection-name">${escapeHtml(coll.name)}</h3>
            <p class="collection-count">${coll.instruments ? coll.instruments.length : 0} instruments</p>
            ${coll.description ? `<p class="collection-description">${escapeHtml(coll.description)}</p>` : ""}
          </div>
          <div class="collection-actions">
            <button class="btn btn-outline" onclick="openCollection('${id}')" style="font-size:0.8rem;">Open</button>
            <button class="btn btn-outline" onclick="deleteCollection('${id}', event)" style;font-size:0.8rem; color:var(--color-danger);">Delete</button>
          </div>
        `;

        // Fix inline style issue - set color properly
        const visual = card.querySelector(".collection-visual");
        visual.style.background = `linear-gradient(135deg, ${coll.color || COLLECTION_COLORS[0]}, ${coll.color || COLLECTION_COLORS[0]})`;

        els.collectionsGrid.appendChild(card);
      });
    }

    updateStats();
  }

  // ---------- Create collection ----------
  if (els.createForm) {
    els.createForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.collectionNameInput.value.trim();
      if (!name) return;

      const id = generateId();
      state.collections[id] = {
        name,
        color: getSelectedColor(),
        instruments: [],
        createdAt: Date.now(),
      };
      saveCollections();
      els.collectionNameInput.value = "";
      renderCollections();
      // Scroll to show new collection
      setTimeout(() => {
        const newCard = els.collectionsGrid.lastElementChild;
        if (newCard) newCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
    });
  }

  // ---------- Open collection detail ----------
  window.openCollection = function (id) {
    const coll = state.collections[id];
    if (!coll) return;
    state.activeCollectionId = id;

    els.modalTitle.textContent = coll.name;
    els.modalStats.textContent = `${coll.instruments ? coll.instruments.length : 0} instruments`;
    renderCollectionDetail();
    els.modal.style.display = "block";
    els.modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.modalClose.focus();
  };

  function renderCollectionDetail() {
    if (!state.activeCollectionId) return;
    const coll = state.collections[state.activeCollectionId];
    if (!coll) return;

    els.modalBody.innerHTML = "";

    if (!coll.instruments || coll.instruments.length === 0) {
      els.modalBody.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
          <div style="font-size: 4rem; margin-bottom: 1rem;">📭</div>
          <h3 style="margin: 0 0 0.5rem; color: var(--color-text);">No instruments yet</h3>
          <p style="margin: 0;">Add instruments to this collection from the browse page.</p>
        </div>
      `;
      return;
    }

    coll.instruments.forEach((instId) => {
      const inst = INSTRUMENTS.find((i) => i.id === instId);
      if (!inst) return;

      const item = document.createElement("article");
      item.className = "detail-item-card";
      item.setAttribute("aria-label", `View ${escapeHtml(inst.name)}`);
      item.innerHTML = `
        <div class="detail-item-icon">${inst.imageEmoji || "🎵"}</div>
        <h3 class="detail-item-name">${escapeHtml(inst.name)}</h3>
        <p class="detail-item-region">${escapeHtml(inst.region)}</p>
        <div class="detail-item-actions">
          <button class="btn btn-outline" onclick="openInstrumentDetail('${inst.id}')" style;font-size:0.8rem;">Details</button>
          <button class="btn btn-outline remove" onclick="removeFromCollection('${instId}', event)" style;font-size:0.8rem;">Remove</button>
        </div>
      `;

      els.modalBody.appendChild(item);
    });
  }

  window.openInstrumentDetail = function (id) {
    // Store instrument id and navigate to detail page
    localStorage.setItem("tmi_view_instrument", id);
    window.location.href = `instrument-detail.html?id=${id}`;
  };

  // ---------- Remove from collection ----------
  window.removeFromCollection = function (instId, event) {
    if (event) event.stopPropagation();
    if (!state.activeCollectionId) return;
    const coll = state.collections[state.activeCollectionId];
    if (!coll) return;
    coll.instruments = coll.instruments.filter((id) => id !== instId);
    saveCollections();
    renderCollectionDetail();
    updateStats();
    renderCollections();
  };

  // ---------- Rename collection ----------
  if (els.modalRenameBtn) {
    els.modalRenameBtn.addEventListener("click", () => {
      if (!state.activeCollectionId) return;
      const coll = state.collections[state.activeCollectionId];
      if (!coll) return;
      const newName = prompt("Enter new collection name:", coll.name);
      if (newName && newName.trim()) {
        coll.name = newName.trim();
        saveCollections();
        els.modalTitle.textContent = coll.name;
        renderCollections();
      }
    });
  }

  // ---------- Delete collection ----------
  window.deleteCollection = function (id, event) {
    if (event) event.stopPropagation();
    if (!confirm("Are you sure you want to delete this collection? Instruments in it will not be deleted, just removed from this collection.")) return;
    delete state.collections[id];
    saveCollections();
    if (state.activeCollectionId === id) {
      state.activeCollectionId = null;
      els.modal.style.display = "none";
      els.modalBackdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    renderCollections();
  };

  if (els.modalDeleteBtn) {
    els.modalDeleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.activeCollectionId) {
        deleteCollection(state.activeCollectionId, e);
      }
    });
  }

  // ---------- Modal close ----------
  function closeCollectionModal() {
    els.modal.style.display = "none";
    els.modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.activeCollectionId = null;
  }

  els.modalClose.addEventListener("click", closeCollectionModal);
  els.modalBackdrop.addEventListener("click", closeCollectionModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCollectionModal();
  });

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    renderColorPicker();
    renderCollections();
    updateFavBadge();
  });
})();
