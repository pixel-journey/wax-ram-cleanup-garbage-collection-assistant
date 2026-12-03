import { describe, expect, it } from "vitest";
import { SAMPLE_FIELDS, estimateRow, headroom } from "./ram";

describe("row bytes", () => {
  it("charges 8 bytes per name plus the value", () => {
    const row = estimateRow(SAMPLE_FIELDS, 20);
    expect(row).toEqual({ ok: true, bytes: 32, shortfall: 12 });
    expect(estimateRow(SAMPLE_FIELDS, 32)).toMatchObject({ shortfall: 0 });
  });

  it("rejects a bad field name", () => {
    expect(estimateRow([{ name: "BAD", valueBytes: 1 }], 10).ok).toBe(false);
  });

  it("headroom is 0 under a tight budget and 8 under 40", () => {
    expect(headroom(SAMPLE_FIELDS, 20)).toEqual({ ok: true, spare: 0, bytes: 32 });
    expect(headroom(SAMPLE_FIELDS, 40)).toEqual({ ok: true, spare: 8, bytes: 32 });
  });
});
