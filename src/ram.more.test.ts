import { describe, expect, it } from "vitest";
import { estimateRow, headroom } from "./ram";

describe("a zero-byte value still costs the name", () => {
  it("two empty values are 16 bytes, not 0", () => {
    const fields = [
      { name: "owner", valueBytes: 0 },
      { name: "id", valueBytes: 0 },
    ];
    expect(estimateRow(fields, 16)).toEqual({ ok: true, bytes: 16, shortfall: 0 });
    expect(estimateRow(fields, 0)).toEqual({ ok: true, bytes: 16, shortfall: 16 });
    expect(headroom(fields, 16)).toEqual({ ok: true, spare: 0, bytes: 16 });
  });

  it("one byte under the sample row is a shortfall of 1 and spare of 0", () => {
    const fields = [
      { name: "owner", valueBytes: 8 },
      { name: "id", valueBytes: 8 },
    ];
    expect(estimateRow(fields, 31)).toEqual({ ok: true, bytes: 32, shortfall: 1 });
    expect(headroom(fields, 31)).toEqual({ ok: true, spare: 0, bytes: 32 });
  });
});
