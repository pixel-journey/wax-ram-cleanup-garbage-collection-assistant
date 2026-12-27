import { describe, expect, it } from "vitest";
import { planBuyShortfall, planSellWithHeadroom } from "./ramPlan";

describe("ramPlan", () => {
  it("clamps sell by headroom and buys only the shortfall gap", () => {
    const snap = { ramQuota: 10_000, ramUsage: 7_500 }; // free 2500

    const sell = planSellWithHeadroom({
      account: "alice",
      snap,
      wantSell: 2500,
      headroomBytes: 1024,
    });
    expect(sell.ok).toBe(true);
    if (sell.ok) {
      expect(sell.maxSellable).toBe(1476);
      expect(sell.sellBytes).toBe(1476);
      expect(sell.action?.name).toBe("sellram");
      expect(sell.executed).toBe(false);
    }

    const buy = planBuyShortfall({
      payer: "sponsor",
      receiver: "alice",
      snap,
      shortfall: 3000,
    });
    expect(buy.ok).toBe(true);
    if (buy.ok) {
      expect(buy.buyBytes).toBe(500);
      expect(buy.action?.name).toBe("buyrambytes");
    }

    const noBuy = planBuyShortfall({
      payer: "sponsor",
      receiver: "alice",
      snap,
      shortfall: 2000,
    });
    expect(noBuy.ok).toBe(true);
    if (noBuy.ok) {
      expect(noBuy.buyBytes).toBe(0);
      expect(noBuy.action).toBeNull();
    }
  });
});
