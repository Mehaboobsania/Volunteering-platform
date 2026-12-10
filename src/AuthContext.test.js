import React, { useContext } from "react";
import { act, render } from "@testing-library/react";
import { AuthContext, AuthProvider } from "./AuthContext";
import {
  REGISTERED_USER_KEY,
  SESSION_USER_KEY,
  hashPassword,
} from "./utils/authStorage";

function AuthCapture({ onContext }) {
  const auth = useContext(AuthContext);
  onContext(auth);
  return null;
}

function renderAuth() {
  let currentAuth;
  render(
    <AuthProvider>
      <AuthCapture onContext={(auth) => { currentAuth = auth; }} />
    </AuthProvider>
  );
  return () => currentAuth;
}

const validRegistration = {
  name: "Mizba Nausheen",
  email: "mizba@example.com",
  password: "password123",
  phone: "1234567890",
  age: "21",
  address: "Hyderabad",
};

beforeEach(() => {
  localStorage.clear();
});

test("register stores SHA-256 passwordHash instead of plaintext and preserves registration fields", async () => {
  const getAuth = renderAuth();
  let result;

  await act(async () => {
    result = await getAuth().register(validRegistration);
  });

  expect(result).toBe(true);

  const rawStoredUser = localStorage.getItem(REGISTERED_USER_KEY);
  expect(rawStoredUser).toBeTruthy();
  expect(rawStoredUser).not.toContain(validRegistration.password);

  const storedUser = JSON.parse(rawStoredUser);
  expect(storedUser).toMatchObject({
    name: validRegistration.name,
    email: validRegistration.email,
    phone: validRegistration.phone,
    age: 21,
    address: validRegistration.address,
    passwordHash: await hashPassword(validRegistration.password),
  });
  expect(storedUser).not.toHaveProperty("password");
});

test("async login verifies the SHA-256 hash, writes safe session data, and logout clears it", async () => {
  const getAuth = renderAuth();

  await act(async () => {
    await getAuth().register(validRegistration);
  });

  let loginResult;
  await act(async () => {
    loginResult = await getAuth().login(
      validRegistration.email,
      validRegistration.password
    );
  });

  expect(loginResult).toBe(true);
  expect(getAuth().user).toEqual({ email: validRegistration.email });
  expect(JSON.parse(localStorage.getItem(SESSION_USER_KEY))).toEqual({
    email: validRegistration.email,
  });

  let badLoginResult;
  await act(async () => {
    badLoginResult = await getAuth().login(
      validRegistration.email,
      "wrong-password"
    );
  });
  expect(badLoginResult).toBe(false);

  act(() => getAuth().logout());
  expect(getAuth().user).toBeNull();
  expect(localStorage.getItem(SESSION_USER_KEY)).toBeNull();
});

test("register rejects invalid input without writing plaintext or malformed users", async () => {
  const getAuth = renderAuth();
  let result;

  await act(async () => {
    result = await getAuth().register({ ...validRegistration, age: "no" });
  });

  expect(result).toBe(false);
  expect(localStorage.getItem(REGISTERED_USER_KEY)).toBeNull();
});

test("malformed stored JSON and plaintext-only legacy passwords cannot crash or authenticate", async () => {
  localStorage.setItem(SESSION_USER_KEY, "{malformed session");
  localStorage.setItem(REGISTERED_USER_KEY, "{malformed registered user");

  const getAuth = renderAuth();
  expect(getAuth().user).toBeNull();

  let result;
  await act(async () => {
    result = await getAuth().login(validRegistration.email, validRegistration.password);
  });
  expect(result).toBe(false);

  await act(async () => {
    localStorage.setItem(
      REGISTERED_USER_KEY,
      JSON.stringify({
        email: validRegistration.email,
        password: validRegistration.password, // legacy plaintext, no passwordHash
      })
    );
    result = await getAuth().login(validRegistration.email, validRegistration.password);
  });
  expect(result).toBe(false);

  const sanitizedLegacyUser = JSON.parse(localStorage.getItem(REGISTERED_USER_KEY));
  expect(sanitizedLegacyUser).not.toHaveProperty("password");
  expect(sanitizedLegacyUser).not.toHaveProperty("passwordHash");
});
