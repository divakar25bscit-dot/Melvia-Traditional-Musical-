// Traditional Musical Instruments Guide — Database Layer
// This module simulates a backend database with full CRUD operations.
// In production, replace the localStorage calls with fetch() API calls to your server.

const DB_NAME = "tmi_database";
const STORAGE_KEYS = {
  users: "tmi_db_users",
  instruments: "tmi_db_instruments",
  categories: "tmi_db_categories",
  favorites: "tmi_db_favorites",
  collections: "tmi_db_collections",
  sessions: "tmi_db_sessions",
};

// ---------- Database Class ----------
class Database {
  constructor() {
    this.users = this._load(STORAGE_KEYS.users, []);
    this.instruments = this._load(STORAGE_KEYS.instruments, []);
    this.categories = this._load(STORAGE_KEYS.categories, []);
    this.favorites = this._load(STORAGE_KEYS.favorites, []);
    this.collections = this._load(STORAGE_KEYS.collections, []);
    this.sessions = this._load(STORAGE_KEYS.sessions, []);
    this._seedDefaultData();
  }

  // ---------- Private Helpers ----------
  _load(key, defaultValue) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : defaultValue;
    } catch (e) {
      console.warn(`Failed to load ${key}`, e);
      return defaultValue;
    }
  }

  _save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error(`Failed to save ${key}`, e);
    }
  }

  _generateId() {
    return "id_" + Date.now().toString(36) + "_" + Math.random().toString(36).substr(2, 6);
  }

  _seedDefaultData() {
    if (this.instruments.length === 0) {
      this.instruments = [
        {
          id: "djembe",
          name: "Djembe",
          region: "West Africa",
          countries: ["Mali", "Guinea", "Senegal", "Ivory Coast"],
          category: "Percussion",
          family: "Membranophone",
          description: "A goblet-shaped drum covered with skin.",
          history: "Associated with the Mandinka people, dates back to the Mali Empire.",
          howPlayed: "Played with bare hands using bass, tone, and slap strokes.",
          culturalSignificance: "Used in weddings, funerals, and community gatherings.",
          imageEmoji: "🥁",
          colors: ["#7c3aed", "#0ea5e9"],
          audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
          createdBy: "system",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "kora",
          name: "Kora",
          region: "West Africa",
          countries: ["Gambia", "Senegal", "Mali", "Guinea-Bissau"],
          category: "String",
          family: "Harp-lute",
          description: "A 21-string harp-lute with a calabash gourd resonator.",
          history: "Traditionally linked to the Mandinka people.",
          howPlayed: "Plucked with thumb and index finger of both hands.",
          culturalSignificance: "A vessel of oral history for griots.",
          imageEmoji: "🪕",
          colors: ["#0ea5e9", "#10b981"],
          audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
          createdBy: "system",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      this._save(STORAGE_KEYS.instruments, this.instruments);
    }

    if (this.categories.length === 0) {
      this.categories = [
        { id: "percussion", name: "Percussion", description: "Struck, shaken, or scraped instruments", emoji: "🥁", createdAt: new Date().toISOString() },
        { id: "string", name: "String", description: "Vibrating string instruments", emoji: "🎸", createdAt: new Date().toISOString() },
        { id: "wind", name: "Wind", description: "Air-blown instruments", emoji: "🎷", createdAt: new Date().toISOString() },
        { id: "keyboard", name: "Keyboard", description: "Keyboard interface instruments", emoji: "🎹", createdAt: new Date().toISOString() },
      ];
      this._save(STORAGE_KEYS.categories, this.categories);
    }
  }

  // ---------- Generic CRUD ----------
  _create(collection, item) {
    const newItem = { ...item, id: this._generateId(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    this[collection].push(newItem);
    this._save(STORAGE_KEYS[collection], this[collection]);
    return { ...newItem };
  }

  _read(collection, id) {
    return this[collection].find((item) => item.id === id) || null;
  }

  _readAll(collection) {
    return [...this[collection]];
  }

  _update(collection, id, updates) {
    const index = this[collection].findIndex((item) => item.id === id);
    if (index === -1) return null;
    this[collection][index] = { ...this[collection][index], ...updates, updatedAt: new Date().toISOString() };
    this._save(STORAGE_KEYS[collection], this[collection]);
    return { ...this[collection][index] };
  }

  _delete(collection, id) {
    const index = this[collection].findIndex((item) => item.id === id);
    if (index === -1) return false;
    this[collection].splice(index, 1);
    this._save(STORAGE_KEYS[collection], this[collection]);
    return true;
  }

  // ---------- User Accounts ----------
  async register(userData) {
    const existing = this.users.find((u) => u.email === userData.email);
    if (existing) throw new Error("Email already registered");

    const user = {
      id: this._generateId(),
      name: userData.name,
      email: userData.email,
      password: userData.password, // In production, hash this!
      role: userData.role || "user",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.users.push(user);
    this._save(STORAGE_KEYS.users, this.users);
    return { ...user, password: undefined };
  }

  async login(email, password) {
    const user = this.users.find((u) => u.email === email);
    if (!user || user.password !== password) throw new Error("Invalid email or password");

    const session = {
      id: this._generateId(),
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      userRole: user.role,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };
    this.sessions.push(session);
    this._save(STORAGE_KEYS.sessions, this.sessions);

    return {
      user: { ...user, password: undefined },
      sessionId: session.id,
    };
  }

  async logout(sessionId) {
    this.sessions = this.sessions.filter((s) => s.id !== sessionId);
    this._save(STORAGE_KEYS.sessions, this.sessions);
  }

  async getCurrentUser(sessionId) {
    if (!sessionId) return null;
    const session = this.sessions.find(
      (s) => s.id === sessionId && new Date(s.expiresAt) > new Date()
    );
    if (!session) return null;
    return this.users.find((u) => u.id === session.userId);
  }

  async getUserById(userId) {
    const user = this.users.find((u) => u.id === userId);
    if (!user) return null;
    return { ...user, password: undefined };
  }

  async updateUser(userId, updates) {
    const index = this.users.findIndex((u) => u.id === userId);
    if (index === -1) return null;
    this.users[index] = { ...this.users[index], ...updates, updatedAt: new Date().toISOString() };
    this._save(STORAGE_KEYS.users, this.users);
    return { ...this.users[index], password: undefined };
  }

  async deleteUser(userId) {
    const index = this.users.findIndex((u) => u.id === userId);
    if (index === -1) return false;
    this.users.splice(index, 1);
    this._save(STORAGE_KEYS.users, this.users);
    // Also remove user's sessions, favorites, collections
    this.sessions = this.sessions.filter((s) => s.userId !== userId);
    this.favorites = this.favorites.filter((f) => f.userId !== userId);
    this.collections = this.collections.filter((c) => c.userId !== userId);
    this._save(STORAGE_KEYS.sessions, this.sessions);
    this._save(STORAGE_KEYS.favorites, this.favorites);
    this._save(STORAGE_KEYS.collections, this.collections);
    return true;
  }

  // ---------- Instruments CRUD ----------
  async getInstruments(filters = {}) {
    let instruments = [...this.instruments];
    if (filters.category) instruments = instruments.filter((i) => i.category === filters.category);
    if (filters.region) instruments = instruments.filter((i) => i.region === filters.region);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      instruments = instruments.filter(
        (i) => i.name.toLowerCase().includes(q) ||
               i.region.toLowerCase().includes(q) ||
               i.category.toLowerCase().includes(q) ||
               (i.countries || []).some((c) => c.toLowerCase().includes(q))
      );
    }
    return instruments;
  }

  async getInstrument(id) {
    return this._read("instruments", id);
  }

  async createInstrument(instrumentData, userId) {
    return this._create("instruments", { ...instrumentData, createdBy: userId });
  }

  async updateInstrument(id, updates, userId) {
    return this._update("instruments", id, { ...updates, updatedBy: userId });
  }

  async deleteInstrument(id) {
    return this._delete("instruments", id);
  }

  // ---------- Categories CRUD ----------
  async getCategories() {
    return this._readAll("categories");
  }

  async getCategory(id) {
    return this._read("categories", id);
  }

  async createCategory(categoryData) {
    return this._create("categories", categoryData);
  }

  async updateCategory(id, updates) {
    return this._update("categories", id, updates);
  }

  async deleteCategory(id) {
    return this._delete("categories", id);
  }

  // ---------- Favorites CRUD ----------
  async getFavorites(userId) {
    return this.favorites.filter((f) => f.userId === userId);
  }

  async addFavorite(userId, instrumentId) {
    const existing = this.favorites.find((f) => f.userId === userId && f.instrumentId === instrumentId);
    if (existing) return existing;
    const fav = { id: this._generateId(), userId, instrumentId, createdAt: new Date().toISOString() };
    this.favorites.push(fav);
    this._save(STORAGE_KEYS.favorites, this.favorites);
    return fav;
  }

  async removeFavorite(userId, instrumentId) {
    const index = this.favorites.findIndex((f) => f.userId === userId && f.instrumentId === instrumentId);
    if (index === -1) return false;
    this.favorites.splice(index, 1);
    this._save(STORAGE_KEYS.favorites, this.favorites);
    return true;
  }

  async isFavorited(userId, instrumentId) {
    return this.favorites.some((f) => f.userId === userId && f.instrumentId === instrumentId);
  }

  // ---------- Collections CRUD ----------
  async getCollections(userId) {
    return this.collections.filter((c) => c.userId === userId);
  }

  async getCollection(id) {
    return this._read("collections", id);
  }

  async createCollection(collectionData, userId) {
    return this._create("collections", { ...collectionData, userId, instruments: [] });
  }

  async updateCollection(id, updates, userId) {
    return this._update("collections", id, { ...updates, updatedBy: userId });
  }

  async deleteCollection(id) {
    return this._delete("collections", id);
  }

  async addInstrumentToCollection(userId, collectionId, instrumentId) {
    const collection = this.collections.find((c) => c.id === collectionId && c.userId === userId);
    if (!collection) return null;
    if (!collection.instruments) collection.instruments = [];
    if (!collection.instruments.includes(instrumentId)) {
      collection.instruments.push(instrumentId);
      this._update("collections", id, collection);
    }
    return collection;
  }

  async removeInstrumentFromCollection(userId, collectionId, instrumentId) {
    const collection = this.collections.find((c) => c.id === collectionId && c.userId === userId);
    if (!collection) return null;
    collection.instruments = (collection.instruments || []).filter((id) => id !== instrumentId);
    this._update("collections", id, collection);
    return collection;
  }
}

// ---------- Export Singleton ----------
const db = new Database();
window.db = db;
window.Database = Database;
