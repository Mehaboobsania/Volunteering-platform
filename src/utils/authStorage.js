export const REGISTERED_USER_KEY = "registeredUser";
export const SESSION_USER_KEY = "user";

// Backwards-friendly aliases for consumers that prefer explicit names.
export const REGISTERED_USER_STORAGE_KEY = REGISTERED_USER_KEY;
export const SESSION_USER_STORAGE_KEY = SESSION_USER_KEY;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9]{10}$/;
const MIN_PASSWORD_LENGTH = 8;

/**
 * Parse JSON without ever throwing on malformed localStorage content.
 */
export function safeJsonParse(rawValue, fallback = null) {
  if (rawValue === null || rawValue === undefined || rawValue === "") {
    return fallback;
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    return fallback;
  }
}

export function readStorageItem(key) {
  try {
    if (typeof localStorage === "undefined") {
      return null;
    }
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function readJsonStorage(key, fallback = null) {
  return safeJsonParse(readStorageItem(key), fallback);
}

export function writeJsonStorage(key, value) {
  try {
    if (typeof localStorage === "undefined") {
      return false;
    }
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorageItem(key) {
  try {
    if (typeof localStorage === "undefined") {
      return false;
    }
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

/**
 * Hash a password with Web Crypto SHA-256 and return lowercase hex.
 *
 * This is only a deterministic hash for this frontend-only localStorage demo.
 * It is not production password protection (no server, salt, key stretching,
 * or account recovery), and it cannot protect data readable in localStorage.
 */
export async function hashPassword(password) {
  const subtle =
    typeof window !== "undefined" ? window.crypto?.subtle : undefined;

  if (!subtle) {
    throw new Error(
      "Web Crypto SHA-256 is unavailable in this browser context."
    );
  }

  const passwordBytes = new TextEncoder().encode(String(password ?? ""));
  const digest = await subtle.digest("SHA-256", passwordBytes);

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

function trimString(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function validateLogin(form = {}) {
  const errors = {};

  if (!trimString(form.email)) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(trimString(form.email))) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateRegistration(form = {}) {
  const errors = {};
  const name = trimString(form.name);
  const email = trimString(form.email);
  const phone = trimString(form.phone);
  const address = trimString(form.address);

  if (!name) {
    errors.name = "Full name is required.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.password) {
    errors.password = "Password is required.";
  } else if (String(form.password).length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Phone number must contain exactly 10 digits.";
  }

  if (form.age === "" || form.age === null || form.age === undefined) {
    errors.age = "Age is required.";
  } else {
    const age = Number(form.age);
    if (!Number.isInteger(age) || age < 18) {
      errors.age = "You must be at least 18 years old to register.";
    }
  }

  if (!address) {
    errors.address = "Address or location is required.";
  }

  return errors;
}

/**
 * Build the object persisted by register(). Plaintext `password` is removed;
 * every other registration field is retained.
 */
export async function createStoredRegisteredUser(userData = {}) {
  const { password, ...registrationFields } = userData;
  const passwordHash = await hashPassword(password ?? "");
  const numericAge = Number(userData.age ?? "");

  return {
    ...registrationFields,
    name: trimString(userData.name),
    email: trimString(userData.email),
    phone: trimString(userData.phone),
    age: Number.isFinite(numericAge) ? numericAge : "",
    address: trimString(userData.address),
    passwordHash,
  };
}

export function readSessionUser() {
  const storedUser = readJsonStorage(SESSION_USER_KEY, null);

  if (!storedUser || typeof storedUser !== "object" || !storedUser.email) {
    return null;
  }

  // Defensive cleanup for data created by older versions or other tools.
  if (Object.prototype.hasOwnProperty.call(storedUser, "password")) {
    const safeSessionUser = { ...storedUser };
    delete safeSessionUser.password;
    writeJsonStorage(SESSION_USER_KEY, safeSessionUser);
    return safeSessionUser;
  }

  return storedUser;
}

export function readRegisteredUser() {
  const registeredUser = readJsonStorage(REGISTERED_USER_KEY, null);

  if (!registeredUser || typeof registeredUser !== "object") {
    return null;
  }

  // Never retain a legacy plaintext password property. A legacy password-only
  // account cannot be migrated to SHA-256 without the user registering again;
  // removing this property at least ensures plaintext is no longer stored.
  if (Object.prototype.hasOwnProperty.call(registeredUser, "password")) {
    const safeRegisteredUser = { ...registeredUser };
    delete safeRegisteredUser.password;
    writeJsonStorage(REGISTERED_USER_KEY, safeRegisteredUser);
    return safeRegisteredUser;
  }

  return registeredUser;
}
