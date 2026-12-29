// Traditional Musical Instruments Guide — Admin Dashboard Logic

(function () {
  // ---------- State ----------
  const state = {
    instruments: [],
    categories: [],
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
    collections: JSON.parse(localStorage.getItem("tmi_collections") || "{}"),
    editingInstrumentId: null,
    editingCategoryId: null,
    selectedEmoji: "🎵",
    selectedCategoryEmoji: "🎵",
    itemToDelete: null, // { type: 'instrument'|'category', id: string }
    deleteType: null,
  };

  // ---------- DOM Elements ----------
  const els = {
    // Tabs
    tabBtns: document.querySelectorAll(".tab-btn"),
    tabPanels: document.querySelectorAll(".tab-panel"),

    // Stats
    statTotalInstruments: document.getElementById("stat-total-instruments"),
    statTotalCategories: document.getElementById("stat-total-categories"),
    statTotalRegions: document.getElementById("stat-total-regions"),
    statStorage: document.getElementById("stat-storage"),

    // Fav badge
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),

    // Instrument form
    instrumentForm: document.getElementById("instrument-form"),
    editInstrumentId: document.getElementById("edit-instrument-id"),
    instName: document.getElementById("inst-name"),
    instRegion: document.getElementById("inst-region"),
    instCategory: document.getElementById("inst-category"),
    instFamily: document.getElementById("inst-family"),
    instCountries: document.getElementById("inst-countries"),
    instDescription: document.getElementById("inst-description"),
    instHistory: document.getElementById("inst-history"),
    instHowPlayed: document.getElementById("inst-how-played"),
    instCulturalSignificance: document.getElementById("inst-cultural-significance"),
    emojiSelector: document.getElementById("emoji-selector"),
    instEmoji: document.getElementById("inst-emoji"),
    instAudio: document.getElementById("inst-audio"),
    instColors: document.getElementById("inst-colors"),
    btnCancelEdit: document.getElementById("btn-cancel-edit"),
    btnSaveInstrument: document.getElementById("btn-save-instrument"),
    btnDeleteInstrument: document.getElementById("btn-delete-instrument"),
    instrumentsTableBody: document.getElementById("instruments-table-body"),
    instrumentsEmpty: document.getElementById("instruments-empty"),

    // Category form
    categoryForm: document.getElementById("category-form"),
    editCategoryId: document.getElementById("edit-category-id"),
    catName: document.getElementById("cat-name"),
    catDescription: document.getElementById("cat-description"),
    catEmojiSelector: document.getElementById("cat-emoji-selector"),
    catEmoji: document.getElementById("cat-emoji"),
    btnCancelCategory: document.getElementById("btn-cancel-category"),
    btnSaveCategory: document.getElementById("btn-save-category"),
    btnDeleteCategory: document.getElementById("btn-delete-category"),
    categoriesTableBody: document.getElementById("categories-table-body"),
    categoriesEmpty: document.getElementById("categories-empty"),

    // Data management
    btnExportData: document.getElementById("btn-export-data"),
    btnImportData: document.getElementById("btn-import-data"),
    importFile: document.getElementById("import-file"),
    btnResetData: document.getElementById("btn-reset-data"),
    btnClearData: document.getElementById("btn-clear-data"),

    // Confirm modal
    confirmModal: document.getElementById("confirm-modal"),
    confirmBackdrop: document.querySelector(".confirm-backdrop"),
    confirmTitle: document.getElementById("confirm-title"),
    confirmMessage: document.getElementById("confirm-message"),
    btnCancelDelete: document.getElementById("btn-cancel-delete"),
    btnConfirmDelete: document.getElementById("btn-confirm-delete"),
  };

  // ---------- Default Data ----------
  const DEFAULT_INSTRUMENTS = [
    {
      id: "djembe",
      name: "Djembe",
      region: "West Africa",
      countries: ["Mali", "Guinea", "Senegal", "Ivory Coast"],
      category: "Percussion",
      family: "Membranophone",
      description:
        "A goblet-shaped drum covered with skin, traditionally carved from a single piece of hardwood.",
      history:
        "The djembe is associated with the Mandinka people and dates back to the Mali Empire (13th century).",
      howPlayed: "Played with bare hands using bass, tone, and slap strokes.",
      culturalSignificance:
        "Used in weddings, funerals, initiations, and agricultural celebrations.",
      audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      imageEmoji: "🥁",
      colors: ["#7c3aed", "#0ea5e9"],
    },
    {
      id: "kora",
      name: "Kora",
      region: "West Africa",
      countries: ["Gambia", "Senegal", "Mali", "Guinea-Bissau"],
      category: "String",
      family: "Harp-lute",
      description:
        "A 21-string harp-lute with a large calabash gourd resonator covered in cowhide.",
      history:
        "The kora is traditionally linked to the Mandinka people and dates back several centuries.",
      howPlayed: "Plucked with the thumb and index finger of both hands while seated.",
      culturalSignificance:
        "The kora is a vessel of oral history for griots.",
      audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      imageEmoji: "🪕",
      colors: ["#0ea5e9", "#10b981"],
    },
    {
      id: "mbira",
      name: "Mbira (Thumb Piano)",
      region: "Southern Africa",
      countries: ["Zimbabwe", "Mozambique"],
      category: "Percussion",
      family: "Lamellophone",
      description:
        "A wooden board with attached metal tines of varying lengths.",
      history:
        "The mbira has been played by the Shona people of Zimbabwe for over a thousand years.",
      howPlayed: "Held in both hands and plucked with the thumbs and right index finger.",
      culturalSignificance:
        "Traditionally used in bira ceremonies to call upon ancestral spirits.",
      audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      imageEmoji: "🎹",
      colors: ["#10b981", "#f59e0b"],
    },
    {
      id: "sitar",
      name: "Sitar",
      region: "South Asia",
      countries: ["India", "Pakistan", "Bangladesh"],
      category: "String",
      family: "Lute",
      description:
        "A long-necked plucked string instrument with sympathetic strings.",
      history:
        "Developed in medieval India and refined during the Mughal era.",
      howPlayed: "Played while seated, with the main strings plucked using a mizrab.",
      culturalSignificance:
        "Central to Indian classical ragas and spiritual practice.",
      audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
      imageEmoji: "🎸",
      colors: ["#7c3aed", "#f59e0b"],
    },
    {
      id: "didgeridoo",
      name: "Didgeridoo",
      region: "Oceania",
      countries: ["Australia"],
      category: "Wind",
      family: "Aerophone",
      description:
        "A long wooden wind instrument traditionally made from eucalyptus branches.",
      history:
        "Originating with Aboriginal peoples of northern Australia at least 1,500 years ago.",
      howPlayed: "Played by vibrating the lips into the mouthpiece using circular breathing.",
      culturalSignificance:
        "Used in ceremonies, storytelling, and songlines.",
      audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      imageEmoji: "🪘",
      colors: ["#6b7280", "#f59e0b"],
    },
  ];

  const DEFAULT_CATEGORIES = [
    { id: "percussion", name: "Percussion", description: "Instruments played by striking, shaking, or scraping.", emoji: "🥁" },
    { id: "string", name: "String", description: "Instruments with vibrating strings.", emoji: "🎸" },
    { id: "wind", name: "Wind", description: "Instruments played by blowing air through them.", emoji: "🎷" },
    { id: "keyboard", name: "Keyboard", description: "Instruments played using a keyboard interface.", emoji: "🎹" },
    { id: "brass", name: "Brass", description: "Lip-vibrated instruments made of brass or metal.", emoji: "🎺" },
  ];

  // ---------- Emoji Lists ----------
  const INSTRUMENT_EMOJIS = ["🥁", "🎸", "🎷", "🎹", "🎺", "🪕", "🎻", "🎶", "🪘", "🪘", "🪗", "🪕", "🎼", "🎤", "🎧"];
  const CATEGORY_EMOJIS = ["🥁", "🎸", "🎷", "🎹", "🎺", "🪕", "🎻", "🎶", "🪘", "🎼"];

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    loadData();
    renderEmojiSelectors();
    renderStats();
    renderInstrumentsTable();
    renderCategoriesTable();
    setupEventListeners();
  });

  // ---------- Data Loading ----------
  function loadData() {
    // Load instruments from localStorage or use defaults
    const savedInstruments = localStorage.getItem("tmi_instruments");
    if (savedInstruments) {
      try {
        state.instruments = JSON.parse(savedInstruments);
      } catch (e) {
        state.instruments = [...DEFAULT_INSTRUMENTS];
      }
    } else {
      state.instruments = [...DEFAULT_INSTRUMENTS];
      saveInstruments();
    }

    // Load categories from localStorage or use defaults
    const savedCategories = localStorage.getItem("tmi_categories");
    if (savedCategories) {
      try {
        state.categories = JSON.parse(savedCategories);
      } catch (e) {
        state.categories = [...DEFAULT_CATEGORIES];
      }
    } else {
      state.categories = [...DEFAULT_CATEGORIES];
      saveCategories();
    }
  }

  function saveInstruments() {
    localStorage.setItem("tmi_instruments", JSON.stringify(state.instruments));
  }

  function saveCategories() {
    localStorage.setItem("tmi_categories", JSON.stringify(state.categories));
  }

  // ---------- Emoji Selectors ----------
  function renderEmojiSelectors() {
    // Instrument emoji selector
    els.emojiSelector.innerHTML = "";
    INSTRUMENT_EMOJIS.forEach((emoji) => {
      const option = document.createElement("div");
      option.className = `emoji-option ${emoji === state.selectedEmoji ? "selected" : ""}`;
      option.textContent = emoji;
      option.addEventListener("click", () => {
        state.selectedEmoji = emoji;
        els.instEmoji.value = emoji;
        renderEmojiSelectors();
      });
      els.emojiSelector.appendChild(option);
    });

    // Category emoji selector
    els.catEmojiSelector.innerHTML = "";
    CATEGORY_EMOJIS.forEach((emoji) => {
      const option = document.createElement("div");
      option.className = `emoji-option ${emoji === state.selectedCategoryEmoji ? "selected" : ""}`;
      option.textContent = emoji;
      option.addEventListener("click", () => {
        state.selectedCategoryEmoji = emoji;
        els.catEmoji.value = emoji;
        renderEmojiSelectors();
      });
      els.catEmojiSelector.appendChild(option);
    });
  }

  // ---------- Stats ----------
  function renderStats() {
    if (els.statTotalInstruments) els.statTotalInstruments.textContent = state.instruments.length;
    if (els.statTotalCategories) els.statTotalCategories.textContent = state.categories.length;

    const regions = new Set(state.instruments.map((i) => i.region));
    if (els.statTotalRegions) els.statTotalRegions.textContent = regions.size;

    const storageSize = (new Blob([JSON.stringify({ instruments: state.instruments, categories: state.categories })]).size / 1024).toFixed(1);
    if (els.statStorage) els.statStorage.textContent = `${storageSize} KB`;
  }

  // ---------- Render Tables ----------
  function renderInstrumentsTable() {
    if (!els.instrumentsTableBody) return;
    els.instrumentsTableBody.innerHTML = "";

    if (state.instruments.length === 0) {
      if (els.instrumentsEmpty) els.instrumentsEmpty.style.display = "block";
      if (els.instrumentsTableBody.parentElement) els.instrumentsTableBody.parentElement.style.display = "none";
      return;
    }

    if (els.instrumentsEmpty) els.instrumentsEmpty.style.display = "none";
    if (els.instrumentsTableBody.parentElement) els.instrumentsTableBody.parentElement.style.display = "table";

    state.instruments.forEach((inst) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td class="icon-cell">${inst.imageEmoji || "🎵"}</td>
        <td><strong>${escapeHtml(inst.name)}</strong></td>
        <td><span class="region-chip">${escapeHtml(inst.region)}</span></td>
        <td><span class="category-chip primary">${escapeHtml(inst.category)}</span></td>
        <td>${escapeHtml(inst.family)}</td>
        <td>${escapeHtml(inst.countries ? inst.countries.join(", ") : "")}</td>
        <td class="actions-cell">
          <button class="btn-sm btn-edit" onclick="adminEditInstrument('${inst.id}')">Edit</button>
          <button class="btn-sm btn-delete" onclick="adminDeleteInstrument('${inst.id}')">Delete</button>
        </td>
      `;
      els.instrumentsTableBody.appendChild(row);
    });
  }

  function renderCategoriesTable() {
    if (!els.categoriesTableBody) return;
    els.categoriesTableBody.innerHTML = "";

    if (state.categories.length === 0) {
      if (els.categoriesEmpty) els.categoriesEmpty.style.display = "block";
      if (els.categoriesTableBody.parentElement) els.categoriesTableBody.parentElement.style.display = "none";
      return;
    }

    if (els.categoriesEmpty) els.categoriesEmpty.style.display = "none";
    if (els.categoriesTableBody.parentElement) els.categoriesTableBody.parentElement.style.display = "table";

    state.categories.forEach((cat) => {
      const instrumentCount = state.instruments.filter((i) => i.category === cat.name).length;
      const row = document.createElement("tr");
      row.innerHTML = `
        <td class="icon-cell">${cat.emoji || "🎵"}</td>
        <td><strong>${escapeHtml(cat.name)}</strong></td>
        <td>${escapeHtml(cat.description)}</td>
        <td>${instrumentCount}</td>
        <td class="actions-cell">
          <button class="btn-sm btn-edit" onclick="adminEditCategory('${cat.id}')">Edit</button>
          <button class="btn-sm btn-delete" onclick="adminDeleteCategory('${cat.id}')">Delete</button>
        </td>
      `;
      els.categoriesTableBody.appendChild(row);
    });
  }

  // ---------- Tab Switching ----------
  function setupTabSwitching() {
    els.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");

        // Update buttons
        els.tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        // Update panels
        els.tabPanels.forEach((p) => p.classList.remove("active"));
        const panel = document.getElementById(`tab-${tab}`);
        if (panel) panel.classList.add("active");
      });
    });
  }

  // ---------- Instrument CRUD ----------
  function resetInstrumentForm() {
    state.editingInstrumentId = null;
    els.editInstrumentId.value = "";
    els.instrumentForm.reset();
    els.instEmoji.value = "🎵";
    state.selectedEmoji = "🎵";
    renderEmojiSelectors();
    els.btnSaveInstrument.textContent = "Save Instrument";
    els.btnDeleteInstrument.style.display = "none";
    els.btnCancelEdit.style.display = "inline-block";
  }

  function editInstrument(id) {
    const inst = state.instruments.find((i) => i.id === id);
    if (!inst) return;

    state.editingInstrumentId = id;
    els.editInstrumentId.value = id;
    els.instName.value = inst.name;
    els.instRegion.value = inst.region;
    els.instCategory.value = inst.category;
    els.instFamily.value = inst.family;
    els.instCountries.value = inst.countries ? inst.countries.join(", ") : "";
    els.instDescription.value = inst.description;
    els.instHistory.value = inst.history;
    els.instHowPlayed.value = inst.howPlayed;
    els.instCulturalSignificance.value = inst.culturalSignificance;
    els.instEmoji.value = inst.imageEmoji || "🎵";
    state.selectedEmoji = inst.imageEmoji || "🎵";
    els.instAudio.value = inst.audioSample || "";
    els.instColors.value = inst.colors ? inst.colors.join(", ") : "";
    renderEmojiSelectors();

    els.btnSaveInstrument.textContent = "Update Instrument";
    els.btnDeleteInstrument.style.display = "inline-block";
    els.btnCancelEdit.style.display = "inline-block";

    // Scroll to form
    els.instrumentForm.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function saveInstrument(e) {
    e.preventDefault();

    const id = els.editInstrumentId.value || generateId();
    const countries = els.instCountries.value.split(",").map((c) => c.trim()).filter(Boolean);
    const colors = els.instColors.value.split(",").map((c) => c.trim()).filter(Boolean);

    const instrument = {
      id,
      name: els.instName.value.trim(),
      region: els.instRegion.value.trim(),
      category: els.instCategory.value.trim(),
      family: els.instFamily.value.trim(),
      countries,
      description: els.instDescription.value.trim(),
      history: els.instHistory.value.trim(),
      howPlayed: els.instHowPlayed.value.trim(),
      culturalSignificance: els.instCulturalSignificance.value.trim(),
      imageEmoji: els.instEmoji.value,
      audioSample: els.instAudio.value.trim(),
      colors,
    };

    const existingIndex = state.instruments.findIndex((i) => i.id === id);
    if (existingIndex >= 0) {
      state.instruments[existingIndex] = instrument;
    } else {
      state.instruments.push(instrument);
    }

    saveInstruments();
    renderInstrumentsTable();
    renderStats();
    resetInstrumentForm();
  }

  function deleteInstrument(id) {
    state.itemToDelete = { type: "instrument", id };
    els.confirmTitle.textContent = "Delete Instrument";
    const inst = state.instruments.find((i) => i.id === id);
    els.confirmMessage.textContent = `Are you sure you want to delete "${inst.name}"? This cannot be undone.`;
    els.confirmModal.style.display = "block";
  }

  // ---------- Category CRUD ----------
  function resetCategoryForm() {
    state.editingCategoryId = null;
    els.editCategoryId.value = "";
    els.categoryForm.reset();
    els.catEmoji.value = "🎵";
    state.selectedCategoryEmoji = "🎵";
    renderEmojiSelectors();
    els.btnSaveCategory.textContent = "Save Category";
    els.btnDeleteCategory.style.display = "none";
    els.btnCancelCategory.style.display = "inline-block";
  }

  function editCategory(id) {
    const cat = state.categories.find((c) => c.id === id);
    if (!cat) return;

    state.editingCategoryId = id;
    els.editCategoryId.value = id;
    els.catName.value = cat.name;
    els.catDescription.value = cat.description;
    els.catEmoji.value = cat.emoji || "🎵";
    state.selectedCategoryEmoji = cat.emoji || "🎵";
    renderEmojiSelectors();

    els.btnSaveCategory.textContent = "Update Category";
    els.btnDeleteCategory.style.display = "inline-block";
    els.btnCancelCategory.style.display = "inline-block";

    els.categoryForm.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function saveCategory(e) {
    e.preventDefault();

    const id = els.editCategoryId.value || generateId();

    const category = {
      id,
      name: els.catName.value.trim(),
      description: els.catDescription.value.trim(),
      emoji: els.catEmoji.value,
    };

    const existingIndex = state.categories.findIndex((c) => c.id === id);
    if (existingIndex >= 0) {
      state.categories[existingIndex] = category;
    } else {
      state.categories.push(category);
    }

    saveCategories();
    renderCategoriesTable();
    renderStats();
    resetCategoryForm();
  }

  function deleteCategory(id) {
    state.itemToDelete = { type: "category", id };
    const cat = state.categories.find((c) => c.id === id);
    els.confirmTitle.textContent = "Delete Category";
    els.confirmMessage.textContent = `Are you sure you want to delete "${cat.name}"? Instruments in this category will lose their category assignment.`;
    els.confirmModal.style.display = "block";
  }

  // ---------- Confirm Delete ----------
  function confirmDelete() {
    if (!state.itemToDelete) return;

    if (state.itemToDelete.type === "instrument") {
      state.instruments = state.instruments.filter((i) => i.id !== state.itemToDelete.id);
      saveInstruments();
      renderInstrumentsTable();
    } else if (state.itemToDelete.type === "category") {
      state.categories = state.categories.filter((c) => c.id !== state.itemToDelete.id);
      // Remove category from instruments
      state.instruments = state.instruments.map((i) => {
        if (i.category === state.itemToDelete.name) {
          return { ...i, category: "Uncategorized" };
        }
        return i;
      });
      saveCategories();
      saveInstruments();
      renderCategoriesTable();
      renderInstrumentsTable();
    }

    renderStats();
    closeConfirmModal();
  }

  function closeConfirmModal() {
    els.confirmModal.style.display = "none";
    state.itemToDelete = null;
  }

  // ---------- Data Management ----------
  function exportData() {
    const data = {
      instruments: state.instruments,
      categories: state.categories,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tmi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.instruments) {
          state.instruments = data.instruments;
          saveInstruments();
          renderInstrumentsTable();
        }
        if (data.categories) {
          state.categories = data.categories;
          saveCategories();
          renderCategoriesTable();
        }
        renderStats();
        alert("Data imported successfully!");
      } catch (err) {
        alert("Error importing data: Invalid JSON file.");
      }
    };
    reader.readAsText(file);
  }

  function resetData() {
    if (!confirm("Are you sure you want to reset all data to defaults? This will overwrite any custom instruments and categories.")) return;
    state.instruments = [...DEFAULT_INSTRUMENTS];
    state.categories = [...DEFAULT_CATEGORIES];
    saveInstruments();
    saveCategories();
    renderInstrumentsTable();
    renderCategoriesTable();
    renderStats();
    alert("Data reset to defaults.");
  }

  function clearData() {
    if (!confirm("WARNING: This will DELETE ALL instrument and category data. This cannot be undone. Are you sure?")) return;
    state.instruments = [];
    state.categories = [];
    saveInstruments();
    saveCategories();
    renderInstrumentsTable();
    renderCategoriesTable();
    renderStats();
    alert("All data cleared.");
  }

  // ---------- Utilities ----------
  function generateId() {
    return "inst_" + Date.now() + "_" + Math.random().toString(36).substr(2, 6);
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
      els.favCount.style.display = count > 0 ? "block" : "none";
    }
    if (els.favBtn) {
      els.favBtn.setAttribute("aria-label", `View favorites (${count})`);
      els.favBtn.setAttribute("title", `View favorites (${count})`);
    }
  }

  // ---------- Event Listeners ----------
  function setupEventListeners() {
    // Tab switching
    els.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        els.tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        els.tabPanels.forEach((p) => p.classList.remove("active"));
        const panel = document.getElementById(`tab-${btn.getAttribute("data-tab")}`);
        if (panel) panel.classList.add("active");
      });
    });

    // Instrument form
    els.instrumentForm.addEventListener("submit", saveInstrument);
    els.btnCancelEdit.addEventListener("click", resetInstrumentForm);

    // Category form
    els.categoryForm.addEventListener("submit", saveCategory);
    els.btnCancelCategory.addEventListener("click", resetCategoryForm);

    // Data management
    if (els.btnExportData) els.btnExportData.addEventListener("click", exportData);
    if (els.btnImportData) els.btnImportData.addEventListener("click", () => els.importFile.click());
    if (els.importFile) els.importFile.addEventListener("change", (e) => {
      if (e.target.files[0]) importData(e.target.files[0]);
      e.target.value = "";
    });
    if (els.btnResetData) els.btnResetData.addEventListener("click", resetData);
    if (els.btnClearData) els.btnClearData.addEventListener("click", clearData);

    // Confirm modal
    if (els.btnCancelDelete) els.btnCancelDelete.addEventListener("click", closeConfirmModal);
    if (els.btnConfirmDelete) els.btnConfirmDelete.addEventListener("click", confirmDelete);
    if (els.confirmBackdrop) els.confirmBackdrop.addEventListener("click", closeConfirmModal);

    // Close modal on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeConfirmModal();
    });

    updateFavBadge();
  }

  // ---------- Expose Globally ----------
  window.adminEditInstrument = editInstrument;
  window.adminDeleteInstrument = deleteInstrument;
  window.adminEditCategory = editCategory;
  window.adminDeleteCategory = deleteCategory;
})();
