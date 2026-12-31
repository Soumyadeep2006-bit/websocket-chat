import { describe, it, expect } from "vitest";
import { isValidUsername } from "./validation";
import {isValidRoomName } from "./validation";
import {isValidMessageText } from "./validation";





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



describe("isValidRoomName", () => {
  it("should reject an empty room name", () => {
    expect(isValidRoomName("")).toBe(false);
  });

  it("should reject whitespace-only room names", () => {
    expect(isValidRoomName("   ")).toBe(false);
  });

  it("should accept a valid room name", () => {
    expect(isValidRoomName("developers")).toBe(true);
  });

  it("should accept exactly 50 characters", () => {
    expect(isValidRoomName("a".repeat(50))).toBe(true);
  });

  it("should reject more than 50 characters", () => {
    expect(isValidRoomName("a".repeat(51))).toBe(false);
  });
});


describe("isValidMessageText", () => {
  it("should reject an empty message", () => {
    expect(isValidMessageText("")).toBe(false);
  });

  it("should reject whitespace-only messages", () => {
    expect(isValidMessageText("   ")).toBe(false);
  });

  it("should accept a valid message", () => {
    expect(isValidMessageText("Hello everyone")).toBe(true);
  });

  it("should accept exactly 2000 characters", () => {
    expect(isValidMessageText("a".repeat(2000))).toBe(true);
  });

  it("should reject more than 2000 characters", () => {
    expect(isValidMessageText("a".repeat(2001))).toBe(false);
  });
});