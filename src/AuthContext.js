// src/AuthContext.js
// Frontend-only localStorage demo; there is no backend or production security.
import React, { createContext, useState } from "react";
import {
  REGISTERED_USER_KEY,
  SESSION_USER_KEY,
  createStoredRegisteredUser,
  hashPassword,
  readRegisteredUser,
  readSessionUser,
  removeStorageItem,
  validateLogin,
  validateRegistration,
  writeJsonStorage,
} from "./utils/authStorage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    readRegisteredUser(); // remove any legacy plaintext-password property
    return readSessionUser();
  });

  const login = async (email, password) => {
    const credentials = { email: email ?? "", password: password ?? "" };

    if (Object.keys(validateLogin(credentials)).length > 0) {
      return false;
    }

    let registeredUser;
    try {
      registeredUser = readRegisteredUser();
      if (!registeredUser?.passwordHash || !registeredUser?.email) {
        return false;
      }

      const passwordHash = await hashPassword(credentials.password);
      const normalizedEmail = String(credentials.email).trim();
      const registeredEmail = String(registeredUser.email).trim();

      if (
        registeredEmail !== normalizedEmail ||
        registeredUser.passwordHash !== passwordHash
      ) {
        return false;
      }
    } catch {
      return false;
    }

    const sessionUser = { email: registeredUser.email };
    setUser(sessionUser);
    writeJsonStorage(SESSION_USER_KEY, sessionUser);
    return true;
  };

  const register = async (userData) => {
    if (Object.keys(validateRegistration(userData)).length > 0) {
      return false;
    }

    try {
      const storedUser = await createStoredRegisteredUser(userData);

      // Never persist a plaintext password. Only the SHA-256 passwordHash and
      // the remaining registration fields are written in this local demo.
      const written = writeJsonStorage(REGISTERED_USER_KEY, storedUser);
      if (!written) {
        return false;
      }

      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    removeStorageItem(SESSION_USER_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { REGISTERED_USER_KEY, SESSION_USER_KEY };
