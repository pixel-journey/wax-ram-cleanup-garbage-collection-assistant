/**
 * Educational planners on top of freeBytes / buy / sell shapes.
 * Does not fetch get_account. Does not broadcast.
 */

import {
  buildBuyRamBytes,
  buildSellRam,
  freeBytes,
  type ChainAction,
  type RamSnapshot,
} from "./buyRam";

/** Keep a buffer so the account can still create a small row after a sell. */
export const DEFAULT_HEADROOM_BYTES = 1024;

export function planSellWithHeadroom(input: {
  account: string;
  snap: RamSnapshot;
  /** Bytes the user wants to liquidate (before headroom clamp). */
  wantSell: number;
  headroomBytes?: number;
  permission?: string;
}):
  | { ok: false; reason: string }
  | {
      ok: true;
      free: number;
      maxSellable: number;
      sellBytes: number;
      action: ChainAction | null;
      executed: false;
    } {
  const free = freeBytes(input.snap);
  if (!free.ok) return free;
  if (!Number.isInteger(input.wantSell) || input.wantSell < 0) {
    return { ok: false, reason: "wantSell must be a non-negative integer" };
  }
  const headroom = input.headroomBytes ?? DEFAULT_HEADROOM_BYTES;
  if (!Number.isInteger(headroom) || headroom < 0) {
    return { ok: false, reason: "headroomBytes must be a non-negative integer" };
  }
  const maxSellable = Math.max(0, free.free - headroom);
  const sellBytes = Math.min(input.wantSell, maxSellable);
  if (sellBytes === 0) {
    return {
      ok: true,
      free: free.free,
      maxSellable,
      sellBytes: 0,
      action: null,
      executed: false,
    };
  }
  const built = buildSellRam({
    account: input.account,
    bytes: sellBytes,
    snap: input.snap,
    permission: input.permission,
  });
  if (!built.ok) return built;
  return {
    ok: true,
    free: free.free,
    maxSellable,
    sellBytes,
    action: built.action,
    executed: false,
  };
}

export function planBuyShortfall(input: {
  payer: string;
  receiver: string;
  snap: RamSnapshot;
  shortfall: number;
  permission?: string;
}):
  | { ok: false; reason: string }
  | {
      ok: true;
      free: number;
      buyBytes: number;
      action: ChainAction | null;
      executed: false;
    } {
  const free = freeBytes(input.snap);
  if (!free.ok) return free;
  if (!Number.isInteger(input.shortfall) || input.shortfall < 0) {
    return { ok: false, reason: "shortfall must be a non-negative integer" };
  }
  const buyBytes = Math.max(0, input.shortfall - free.free);
  if (buyBytes === 0) {
    return {
      ok: true,
      free: free.free,
      buyBytes: 0,
      action: null,
      executed: false,
    };
  }
  const built = buildBuyRamBytes({
    payer: input.payer,
    receiver: input.receiver,
    bytes: buyBytes,
    permission: input.permission,
  });
  if (!built.ok) return built;
  return {
    ok: true,
    free: free.free,
    buyBytes,
    action: built.action,
    executed: false,
  };
}

/** Selling all free bytes can strand the next contract write. */
export function headroomIsIntentional(): true {
  return true;
}
