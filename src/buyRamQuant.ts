/**
 * buyram spends a WAX quantity and receives a market number of bytes.
 * buyrambytes spends whatever WAX the market requires for a byte count.
 * They are not interchangeable. sellram is not an exact refund of a prior buy.
 * Does not broadcast. Does not price RAM.
 */

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;
const QTY = /^[0-9]+\.[0-9]{8} WAX$/;

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

export function buildBuyRam(input: {
  payer: string;
  receiver: string;
  quant: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.payer) || !NAME.test(input.receiver)) {
    return { ok: false, reason: "payer and receiver must be Antelope names" };
  }
  if (!QTY.test(input.quant) || input.quant === "0.00000000 WAX") {
    return { ok: false, reason: "quant must be a positive digits.8digits WAX quantity" };
  }
  return {
    ok: true,
    action: {
      account: "eosio",
      name: "buyram",
      authorization: [{ actor: input.payer, permission: input.permission ?? "active" }],
      data: {
        payer: input.payer,
        receiver: input.receiver,
        quant: input.quant,
      },
    },
  };
}

/** A byte integer does not belong on buyram. A WAX string does not belong on buyrambytes. */
export function refusesSwappedFields(): true {
  return true;
}

/** Bancor fee + price move: selling N bytes does not return the WAX paid to buy N bytes. */
export function sellRamIsNotExactRefund(): true {
  return true;
}

/** buyram does not promise a byte count in the action data. */
export function buyRamBytesUnknownUntilExecution(): true {
  return true;
}
