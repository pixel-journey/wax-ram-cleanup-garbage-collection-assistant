import { describe, expect, it } from "vitest";
import {
  buildBuyRam,
  buyRamBytesUnknownUntilExecution,
  refusesSwappedFields,
  sellRamIsNotExactRefund,
} from "./buyRamQuant";

describe("buyram quantity", () => {
  it("spends WAX and does not lock a byte count", () => {
    const ok = buildBuyRam({
      payer: "alice",
      receiver: "bob",
      quant: "1.00000000 WAX",
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.action.name).toBe("buyram");
      expect(ok.action.data.quant).toBe("1.00000000 WAX");
      expect("bytes" in ok.action.data).toBe(false);
    }
    expect(buildBuyRam({ payer: "alice", receiver: "bob", quant: "1 WAX" }).ok).toBe(false);
    expect(refusesSwappedFields()).toBe(true);
    expect(sellRamIsNotExactRefund()).toBe(true);
    expect(buyRamBytesUnknownUntilExecution()).toBe(true);
  });
});
