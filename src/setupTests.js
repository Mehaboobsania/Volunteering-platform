// jest-dom adds custom jest matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

// Jest's jsdom environment may not expose Node's Web Crypto. Provide it for
// SHA-256 tests; browsers provide crypto.subtle in secure contexts.
if (!globalThis.crypto?.subtle) {
  // eslint-disable-next-line no-undef
  const nodeCrypto = require('crypto');
  Object.defineProperty(globalThis, 'crypto', {
    value: nodeCrypto.webcrypto,
    configurable: true,
  });
}

if (!globalThis.TextEncoder) {
  // eslint-disable-next-line no-undef
  const { TextEncoder, TextDecoder } = require('util');
  globalThis.TextEncoder = TextEncoder;
  globalThis.TextDecoder = TextDecoder;
}
