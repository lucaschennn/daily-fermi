import { describe, expect, it } from "vitest";
import { decadeLabel, formatFactor, formatFriendly, formatFull, formatScientific, parseEstimate } from "@/lib/format";

describe("parseEstimate", () => {
  const cases: Array<[string, number | null]> = [
    ["1234", 1234],
    ["1,234.5", 1234.5],
    [" 384 400 ", 384400],
    ["2.5k", 2500],
    ["2.5 K", 2500],
    ["3 million", 3e6],
    ["3million", 3e6],
    ["1.5bn", 1.5e9],
    ["4 trillion", 4e12],
    ["4e9", 4e9],
    ["6.02e23", 6.02e23],
    ["6.02 x 10^23", 6.02e23],
    ["6.02×10^23", 6.02e23],
    ["10^120", 1e120],
    [".5", 0.5],
    ["0", null],
    ["-5", null],
    ["", null],
    ["abc", null],
    ["5 bananas", null],
    ["1e400", null],
  ];
  it.each(cases)("parses %j", (input, expected) => {
    const v = parseEstimate(input);
    if (expected === null) expect(v).toBeNull();
    else expect(v).toBeCloseTo(expected, 6 - Math.log10(expected));
  });
});

describe("formatting", () => {
  it("friendly", () => {
    expect(formatFriendly(384400)).toBe("384,400");
    expect(formatFriendly(1392000)).toBe("1.39 million");
    expect(formatFriendly(13.8e9)).toBe("13.8 billion");
    expect(formatFriendly(2.5)).toBe("2.5");
    expect(formatFriendly(8.0658e67)).toBe("8.07 × 10⁶⁷");
    expect(formatFriendly(1e120)).toBe("10¹²⁰");
  });
  it("full", () => {
    expect(formatFull(1392000)).toBe("1,392,000");
    expect(formatFull(42.195)).toBe("42.195");
  });
  it("scientific rounds mantissa overflow", () => {
    expect(formatScientific(9.9999e20)).toBe("1 × 10²¹");
  });
  it("factor and decade labels", () => {
    expect(formatFactor(2.345)).toBe("2.3×");
    expect(formatFactor(1500)).toBe("1,500×");
    expect(decadeLabel(0)).toBe("1");
    expect(decadeLabel(6)).toBe("1M");
    expect(decadeLabel(24)).toBe("10²⁴");
    expect(decadeLabel(-3)).toBe("10⁻³");
  });
});
