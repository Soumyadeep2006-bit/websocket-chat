import { describe, it, expect, vi } from "vitest";

describe("Mocking basics", () => {
  it("should track whether a function was called", () => {
    const mockFunction = vi.fn();

    mockFunction();

    expect(mockFunction).toHaveBeenCalled();
  });

  it("should track the number of calls", () => {
    const mockFunction = vi.fn();

    mockFunction();
    mockFunction();
    mockFunction();

    expect(mockFunction).toHaveBeenCalledTimes(3);
  });

  it("should track the arguments passed", () => {
    const mockFunction = vi.fn();

    mockFunction("Hello", 42);

    expect(mockFunction).toHaveBeenCalledWith("Hello", 42);
  });

  it("should return a controlled value", () => {
    const getUsername = vi.fn();

    getUsername.mockReturnValue("Alice");

    expect(getUsername()).toBe("Alice");
  });

  it("should throw a controlled error", () => {
    const mockFunction = vi.fn();

    mockFunction.mockImplementation(() => {
      throw new Error("Connection failed");
    });

    expect(() => mockFunction()).toThrow("Connection failed");
  });

  it("should return a resolved promise", async () => {
  const getUser = vi.fn();

  getUser.mockResolvedValue("Alice");

  const result = await getUser();

  expect(result).toBe("Alice");
});

it("should simulate an asynchronous failure", async () => {
  const getUser = vi.fn();

  getUser.mockRejectedValue(
    new Error("Database unavailable")
  );

  await expect(getUser()).rejects.toThrow(
    "Database unavailable"
  );
});
});