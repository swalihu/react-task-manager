import '@testing-library/jest-dom';

// Install a mock localStorage so tests run reliably in environments where
// jsdom does not expose window.localStorage by default (e.g. without
// --localstorage-file). The production service uses window.localStorage,
// so this mock keeps tests isolated and deterministic.
const createMockStorage = () => {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    getItem: (key: string): string | null => store.get(key) ?? null,
    setItem: (key: string, value: string): void => {
      store.set(key, value);
    },
    removeItem: (key: string): void => {
      store.delete(key);
    },
    clear: (): void => {
      store.clear();
    },
    key: (index: number): string | null => {
      const keys = Array.from(store.keys());
      return keys[index] ?? null;
    },
  };
};

const mockStorage = createMockStorage();
Object.defineProperty(window, 'localStorage', {
  value: mockStorage,
  writable: true,
  configurable: true,
});
Object.defineProperty(globalThis, 'localStorage', {
  value: mockStorage,
  writable: true,
  configurable: true,
});
