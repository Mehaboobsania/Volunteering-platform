import {
  createStoredRegisteredUser,
  hashPassword,
  safeJsonParse,
  validateLogin,
  validateRegistration,
} from "./authStorage";

const sha256 = {
  password:
    "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
  password123:
    "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f",
};

describe("safeJsonParse", () => {
  test("parses valid JSON", () => {
    expect(safeJsonParse('{"email":"a@example.com","ok":true}')).toEqual({
      email: "a@example.com",
      ok: true,
    });
    expect(safeJsonParse("[1,2,3]")).toEqual([1, 2, 3]);
    expect(safeJsonParse("0")).toBe(0);
  });

  test("returns the fallback for malformed, empty, or missing JSON", () => {
    expect(safeJsonParse("{bad json", { safe: true })).toEqual({ safe: true });
    expect(safeJsonParse("", [])).toEqual([]);
    expect(safeJsonParse(null, "fallback")).toBe("fallback");
    expect(safeJsonParse(undefined, "fallback")).toBe("fallback");
  });
});

describe("hashPassword (Web Crypto SHA-256)", () => {
  test("matches known SHA-256 test vectors", async () => {
    await expect(hashPassword("password")).resolves.toBe(sha256.password);
    await expect(hashPassword("password123")).resolves.toBe(sha256.password123);
    await expect(hashPassword("")).resolves.toBe(
      "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    );
  });

  test("is deterministic, async, lowercase hexadecimal, and not plaintext", async () => {
    const first = await hashPassword("some-password");
    const second = await hashPassword("some-password");

    expect(first).toBe(second);
    expect(first).toMatch(/^[a-f0-9]{64}$/);
    expect(first).not.toContain("some-password");
  });
});

describe("createStoredRegisteredUser", () => {
  test("hashes passwords and removes plaintext while preserving registration fields", async () => {
    const registration = {
      name: "  Mizba Nausheen  ",
      email: "mizba@example.com",
      password: "password123",
      phone: "1234567890",
      age: "21",
      address: "Hyderabad",
    };

    const stored = await createStoredRegisteredUser(registration);

    expect(stored).toMatchObject({
      name: "Mizba Nausheen",
      email: registration.email,
      phone: registration.phone,
      age: 21,
      address: registration.address,
      passwordHash: sha256.password123,
    });
    expect(stored).not.toHaveProperty("password");
    expect(JSON.stringify(stored)).not.toContain(registration.password);
  });
});

describe("validation", () => {
  const validRegistration = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    password: "password123",
    phone: "1234567890",
    age: "18",
    address: "London",
  };

  test("accepts a complete registration with valid registration fields", () => {
    expect(validateRegistration(validRegistration)).toEqual({});
  });

  test("rejects missing, malformed, short, and under-age input without NaN slipping through", () => {
    expect(validateRegistration({})).toMatchObject({
      name: expect.any(String),
      email: expect.any(String),
      password: expect.any(String),
      phone: expect.any(String),
      age: expect.any(String),
      address: expect.any(String),
    });

    expect(validateRegistration({ ...validRegistration, age: "" }).age).toBeTruthy();
    expect(validateRegistration({ ...validRegistration, age: "no" }).age).toBeTruthy();
    expect(validateRegistration({ ...validRegistration, age: Number.NaN }).age).toBeTruthy();
    expect(validateRegistration({ ...validRegistration, age: "17" }).age).toBeTruthy();
    expect(validateRegistration({ ...validRegistration, age: "18.5" }).age).toBeTruthy();
    expect(validateRegistration({ ...validRegistration, age: "18" }).age).toBeUndefined();

    expect(validateRegistration({ ...validRegistration, email: "bad" }).email).toBeTruthy();
    expect(validateRegistration({ ...validRegistration, password: "short" }).password).toBeTruthy();
    expect(validateRegistration({ ...validRegistration, phone: "123" }).phone).toBeTruthy();
  });

  test("validates login shape", () => {
    expect(validateLogin({ email: "ada@example.com", password: "x" })).toEqual({});
    expect(validateLogin({ email: "bad", password: "" })).toMatchObject({
      email: expect.any(String),
      password: expect.any(String),
    });
  });
});
