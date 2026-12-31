
import { describe, it, expect, vi } from "vitest";

// Function we want to test
async function canRegister(
  username: string,
  findUser: (username: string) => Promise<unknown>
) {
  const user = await findUser(username);

  return user === null;
}

describe("canRegister", () => {
  it("should allow registration when username doesn't exist", async () => {
    // Create a mock database lookup function
    const findUser = vi.fn();

    // Simulate the database finding no user
    findUser.mockResolvedValue(null);

    // Call the actual function with our mock dependency
    const result = await canRegister("Alice", findUser);

    // Verify the expected result
    expect(result).toBe(true);

    // Verify that the lookup was performed with the correct username
    expect(findUser).toHaveBeenCalledWith("Alice");
  });

  it("should reject registration when username already exists", async () => {
    const findUser = vi.fn();

    // Simulate finding an existing user
    findUser.mockResolvedValue({ username: "Alice" });

    const result = await canRegister("Alice", findUser);

    expect(result).toBe(false);
    expect(findUser).toHaveBeenCalledWith("Alice");
  });
});
