import { describe, expect, it } from "vitest";
import { addDays, dateKeyFor, daysBetween, formatDateKey, isDateKey, nextResetAt, startOfGameDay } from "@/lib/date";

describe("Eastern Time day boundaries", () => {
  it("rolls over at midnight EST (UTC-5) in winter", () => {
    expect(dateKeyFor(new Date("2026-12-06T04:59:59Z"))).toBe("2026-12-05");
    expect(dateKeyFor(new Date("2026-12-06T05:00:00Z"))).toBe("2026-12-06");
  });
  it("rolls over at midnight EDT (UTC-4) in summer", () => {
    expect(dateKeyFor(new Date("2027-07-01T03:59:59Z"))).toBe("2027-06-30");
    expect(dateKeyFor(new Date("2027-07-01T04:00:00Z"))).toBe("2027-07-01");
  });
  it("finds the UTC start of a game day, across DST", () => {
    expect(startOfGameDay("2026-12-06").toISOString()).toBe("2026-12-06T05:00:00.000Z");
    expect(startOfGameDay("2027-07-01").toISOString()).toBe("2027-07-01T04:00:00.000Z");
    // DST starts 2027-03-14 at 2am; that day begins in EST, the next in EDT.
    expect(startOfGameDay("2027-03-14").toISOString()).toBe("2027-03-14T05:00:00.000Z");
    expect(startOfGameDay("2027-03-15").toISOString()).toBe("2027-03-15T04:00:00.000Z");
    // DST ends 2026-11-01.
    expect(startOfGameDay("2026-11-01").toISOString()).toBe("2026-11-01T04:00:00.000Z");
    expect(startOfGameDay("2026-11-02").toISOString()).toBe("2026-11-02T05:00:00.000Z");
  });
  it("computes the next reset", () => {
    expect(nextResetAt(new Date("2026-12-05T18:00:00Z")).toISOString()).toBe("2026-12-06T05:00:00.000Z");
    expect(nextResetAt(new Date("2026-12-06T04:59:00Z")).toISOString()).toBe("2026-12-06T05:00:00.000Z");
  });
});

describe("date key helpers", () => {
  it("adds days and counts between them", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2028-03-01", -1)).toBe("2028-02-29");
    expect(daysBetween("2026-12-05", "2027-12-05")).toBe(365);
  });
  it("validates keys", () => {
    expect(isDateKey("2026-12-05")).toBe(true);
    expect(isDateKey("2026-02-30")).toBe(false);
    expect(isDateKey("12/05/2026")).toBe(false);
  });
  it("formats without time-zone drift", () => {
    expect(formatDateKey("2026-12-05")).toBe("Saturday, December 5, 2026");
  });
});
