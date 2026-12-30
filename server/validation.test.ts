import { describe, it, expect } from "vitest";
import validation from "./validation.js";

const { isValidUsername } = validation;

describe("isValidUsername", () => {
  it("should reject an empty username", () => {
    expect(isValidUsername("")).toBe(false);
  });

  it("should reject a whitespace-only username", () => {
    expect(isValidUsername("   ")).toBe(false);
  });

  it("should accept a valid username", () => {
    expect(isValidUsername("Alice")).toBe(true);
  });

  it("should accept a username with exactly 30 characters", () => {
    expect(isValidUsername("a".repeat(30))).toBe(true);
  });

  it("should reject a username exceeding 30 characters", () => {
    expect(isValidUsername("a".repeat(31))).toBe(false);
  });
});