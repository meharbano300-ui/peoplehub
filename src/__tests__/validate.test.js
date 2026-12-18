import { validatePhone } from "../utils/validate";

describe("validatePhone", () => {
  it("requires a value", () => expect(validatePhone("  ")).toMatch(/required/i));
  it("requires the +254 prefix", () => expect(validatePhone("0712345678")).toMatch(/\+254/));
  it("rejects wrong length", () => expect(validatePhone("+25471234")).toMatch(/9 digits/));
  it("accepts any valid +254 number", () => {
    expect(validatePhone("+254712345678")).toBe("");
    expect(validatePhone("+254799000111")).toBe("");
  });
});
