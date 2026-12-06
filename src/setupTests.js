import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom does not implement browser scrolling or media queries.
HTMLElement.prototype.scrollTo = vi.fn();
window.scrollTo = vi.fn();
window.matchMedia = vi.fn().mockImplementation(query => ({
  matches: false, media: query, onchange: null,
  addListener: vi.fn(), removeListener: vi.fn(),
  addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
}));
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
