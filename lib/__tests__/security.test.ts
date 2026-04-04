import {
  sanitizeString,
  sanitizeObject,
  isPositiveNumber,
  isValidEmail,
  isValidUrl,
} from "@/lib/security";

describe("sanitizeString", () => {
  it("strips HTML tags", () => {
    expect(sanitizeString("<script>alert(1)</script>Hello")).toBe("Hello");
  });

  it("strips nested/malformed tags that could bypass a single-pass regex", () => {
    expect(sanitizeString("<<script>>alert(1)<</script>>")).toBe("alert(1)");
  });

  it("trims whitespace", () => {
    expect(sanitizeString("  hello  ")).toBe("hello");
  });

  it("returns empty string for non-string input", () => {
    expect(sanitizeString(null)).toBe("");
    expect(sanitizeString(undefined)).toBe("");
    expect(sanitizeString(42)).toBe("");
  });
});

describe("sanitizeObject", () => {
  it("sanitizes string values in an object", () => {
    const input = { name: "<b>Alice</b>", count: 5 };
    const result = sanitizeObject(input);
    expect(result.name).toBe("Alice");
    expect(result.count).toBe(5);
  });
});

describe("isPositiveNumber", () => {
  it("returns true for positive numbers", () => {
    expect(isPositiveNumber(1)).toBe(true);
    expect(isPositiveNumber("3.5")).toBe(true);
  });

  it("returns false for zero and negative numbers", () => {
    expect(isPositiveNumber(0)).toBe(false);
    expect(isPositiveNumber(-1)).toBe(false);
  });

  it("returns false for non-numeric values", () => {
    expect(isPositiveNumber("abc")).toBe(false);
    expect(isPositiveNumber(null)).toBe(false);
  });
});

describe("isValidEmail", () => {
  it("accepts valid emails", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
  });

  it("rejects invalid emails", () => {
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("@domain.com")).toBe(false);
    expect(isValidEmail(123)).toBe(false);
  });
});

describe("isValidUrl", () => {
  it("accepts http and https URLs", () => {
    expect(isValidUrl("https://example.com")).toBe(true);
    expect(isValidUrl("http://localhost:3000")).toBe(true);
  });

  it("rejects non-URL strings", () => {
    expect(isValidUrl("not a url")).toBe(false);
    expect(isValidUrl("ftp://example.com")).toBe(false);
  });
});
