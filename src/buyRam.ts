/**
 * Free RAM from get_account-style quota/usage, plus unsigned buy/sell shapes.
 * Does not call a node and does not broadcast.
 *
 * free = max(0, ram_quota - ram_usage)
 * Never sell more bytes than free. buyrambytes payer may differ from receiver.
 */

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

export type RamSnapshot = {
  /** bytes from get_account.ram_quota */
  ramQuota: number;
  /** bytes from get_account.ram_usage */
  ramUsage: number;
};

export function freeBytes(snap: RamSnapshot): { ok: false; reason: string } | { ok: true; free: number } {
  if (!Number.isInteger(snap.ramQuota) || snap.ramQuota < 0) {
    return { ok: false, reason: "ram_quota must be a non-negative integer" };
  }
  if (!Number.isInteger(snap.ramUsage) || snap.ramUsage < 0) {
    return { ok: false, reason: "ram_usage must be a non-negative integer" };
  }
  return { ok: true, free: Math.max(0, snap.ramQuota - snap.ramUsage) };
}

export function needsBuy(snap: RamSnapshot, shortfall: number): boolean {
  const free = freeBytes(snap);
  if (!free.ok) return true;
  if (!Number.isInteger(shortfall) || shortfall < 0) return true;
  return free.free < shortfall;
}

/** Unsigned eosio::buyrambytes. */
export function buildBuyRamBytes(input: {
  payer: string;
  receiver: string;
  bytes: number;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.payer) || !NAME.test(input.receiver)) {
    return { ok: false, reason: "payer and receiver must be Antelope names" };
  }
  if (!Number.isInteger(input.bytes) || input.bytes < 1 || input.bytes > 10_000_000) {
    return { ok: false, reason: "bytes must be an integer from 1 to 10000000" };
  }
  return {
    ok: true,
    action: {
      account: "eosio",
      name: "buyrambytes",
      authorization: [{ actor: input.payer, permission: input.permission ?? "active" }],
      data: {
        payer: input.payer,
        receiver: input.receiver,
        bytes: input.bytes,
      },
    },
  };
}

/** Unsigned eosio::sellram. Cannot sell more than free. */
export function buildSellRam(input: {
  account: string;
  bytes: number;
  snap: RamSnapshot;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.account)) return { ok: false, reason: "account must be an Antelope name" };
  if (!Number.isInteger(input.bytes) || input.bytes < 1) {
    return { ok: false, reason: "bytes must be a positive integer" };
  }
  const free = freeBytes(input.snap);
  if (!free.ok) return free;
  if (input.bytes > free.free) {
    return { ok: false, reason: `cannot sell ${input.bytes} bytes; only ${free.free} free"` };
  }
  return {
    ok: true,
    action: {
      account: "eosio",
      name: "sellram",
      authorization: [{ actor: input.account, permission: input.permission ?? "active" }],
      data: {
        account: input.account,
        bytes: input.bytes,
      },
    },
  };
}

/**
 * Contract rows the user does not own still consume the *payer's* RAM.
 * Cleaning "my RAM" is not the same as deleting every table on the chain.
 */
export function cleanupIsNotGlobalScan(): true {
  return true;
}
