class LocalStorageMock {
  constructor() {
    this.store = {};
  }
  getItem(key) {
    return Object.prototype.hasOwnProperty.call(this.store, key)
      ? this.store[key]
      : null;
  }
  setItem(key, value) {
    this.store[key] = String(value);
  }
  removeItem(key) {
    delete this.store[key];
  }
  clear() {
    this.store = {};
  }
}

// Always override the global localStorage with our mock to avoid Node's webstorage
// and to prevent warnings about `--localstorage-file`.
globalThis.localStorage = new LocalStorageMock();
