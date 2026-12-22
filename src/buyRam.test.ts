import { describe, expect, it } from "vitest";
import {
  buildBuyRamBytes,
  buildSellRam,
  cleanupIsNotGlobalScan,
  freeBytes,
  needsBuy,
} from "./buyRam";

describe("buy and sell RAM", () => {
  it("computes free bytes and refuses oversell", () => {
    const snap = { ramQuota: 10_000, ramUsage: 7_500 };
    expect(freeBytes(snap)).toEqual({ ok: true, free: 2_500 });
    expect(needsBuy(snap, 2_000)).toBe(false);
    expect(needsBuy(snap, 3_000)).toBe(true);

    const buy = buildBuyRamBytes({ payer: "alice", receiver: "alice", bytes: 4096 });
    expect(buy.ok).toBe(true);
    if (buy.ok) expect(buy.action.name).toBe("buyrambytes");

    expect(buildSellRam({ account: "alice", bytes: 2_500, snap }).ok).toBe(true);
    expect(buildSellRam({ account: "alice", bytes: 2_501, snap }).ok).toBe(false);
    expect(cleanupIsNotGlobalScan()).toBe(true);
  });
});
