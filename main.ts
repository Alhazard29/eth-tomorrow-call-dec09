// ETH Tomorrow: Sharpest Price Call Wins — entry program.
// Writes the single price call (<=240 chars) to /output/entry.txt.
//
// Price basis (live, 9 Dec 2026 ~07:20 WIB, CoinGecko): ETH $1,432,
// 24h range $1,407.44-$1,464.40, -0.82% 24h; weekend low $1,247, Monday
// touched $1,500 then slipped. Fed rate decision today 9 Dec.
// Catalyst (verified, Farside/SoSoValue via Dec 8 reports): US spot ETH
// ETFs logged a 15th straight session of net outflows on Dec 7
// (-$33.6M; ~$991M bled over the streak), even as BTC ETFs took in
// $214M the same day. One-day Dec 8 inflow ($21.4M) did not offset
// the 7-day -$191M bleed. Call: the Fed-day bounce stalls, ETF
// redemptions keep feeding supply; target $1,388 (-3.1%);
// invalidation: a 4-hour close above $1,464 (the 24h high).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "ETH closes tomorrow at $1,388, down from $1,432: spot ETH ETFs just logged a 15th straight day of outflows, near $1B bled, and the Fed-day bounce stalls under the $1,464 24-hour high. Wrong on a 4-hour close above $1,464.";

// The gate requires /output/entry.txt to be 1-240 chars of UTF-8 text.
// Fail loudly here instead of shipping an entry the scorer marks invalid.
if (CALL.length < 1 || CALL.length > 240) {
  throw new Error(`call is ${CALL.length} chars, must be 1-240`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL + "\n", "utf8");
// The grader reads outputs as another user: make the file world-readable.
// (Only the file we created is chmodded — never the /output directory.)
chmodSync("/output/entry.txt", 0o644);
