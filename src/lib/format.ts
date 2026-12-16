/**
 * Parsing and formatting of big (and small) numbers.
 */

export interface Scale {
  id: string;
  label: string;
  exp: number;
}

export const SCALES: readonly Scale[] = [
  { id: "one", label: "× 1", exp: 0 },
  { id: "thousand", label: "thousand", exp: 3 },
  { id: "million", label: "million", exp: 6 },
  { id: "billion", label: "billion", exp: 9 },
  { id: "trillion", label: "trillion", exp: 12 },
  { id: "quadrillion", label: "quadrillion", exp: 15 },
  { id: "quintillion", label: "quintillion", exp: 18 },
];

const WORDS: Record<string, number> = {
  k: 3, thousand: 3, thousands: 3,
  m: 6, mn: 6, mil: 6, million: 6, millions: 6,
  b: 9, bn: 9, billion: 9, billions: 9,
  t: 12, tn: 12, trillion: 12, trillions: 12,
  quadrillion: 15, quadrillions: 15,
  quintillion: 18, quintillions: 18,
};

/**
 * Accepts "1234", "1,234.5", "2.5k", "3 million", "4e9", "6.02 x 10^23",
 * "6.02×10^23", "10^120". Returns null if not a positive finite number.
 */
export function parseEstimate(input: string): number | null {
  let s = input.trim().toLowerCase().replace(/[,_\s]+(?=\d)/g, "").replace(/,/g, "");
  if (!s) return null;
  s = s.replace(/\s+/g, " ").replace(/\*\*/g, "^");

  let value: number | null = null;
  // a × 10^b  /  10^b
  const sci = s.match(/^(?:([0-9]*\.?[0-9]+)\s*(?:x|×|\*)\s*)?10\s*\^\s*([+-]?\d+(?:\.\d+)?)$/);
  if (sci) {
    const mant = sci[1] === undefined ? 1 : Number(sci[1]);
    value = mant * Math.pow(10, Number(sci[2]));
  } else {
    const m = s.match(/^([0-9]*\.?[0-9]+(?:e[+-]?\d+)?)\s*([a-z]+)?$/);
    if (!m) return null;
    value = Number(m[1]);
    if (m[2]) {
      const exp = WORDS[m[2]];
      if (exp === undefined) return null;
      value *= Math.pow(10, exp);
    }
  }
  return Number.isFinite(value) && value > 0 ? value : null;
}

const SUPERSCRIPT: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

export function superscript(n: number | string): string {
  return String(n).split("").map((c) => SUPERSCRIPT[c] ?? c).join("");
}

function trimSig(n: number, sig = 3): string {
  return String(Number(n.toPrecision(sig)));
}

/** Scientific notation with real superscripts: "8.07 × 10⁶⁷". */
export function formatScientific(n: number, sig = 3): string {
  const exp = Math.floor(Math.log10(n));
  const mant = n / Math.pow(10, exp);
  const m = trimSig(mant, sig);
  if (m === "10") return `1 × 10${superscript(exp + 1)}`;
  return m === "1" ? `10${superscript(exp)}` : `${m} × 10${superscript(exp)}`;
}

const NAMED: Array<[number, string]> = [
  [18, "quintillion"],
  [15, "quadrillion"],
  [12, "trillion"],
  [9, "billion"],
  [6, "million"],
];

/** Friendly short form: "384,400", "1.39 million", "8.07 × 10⁶⁷", "0.025". */
export function formatFriendly(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "—";
  if (n >= 1e21 || n < 1e-3) return formatScientific(n);
  for (const [exp, word] of NAMED) {
    if (n >= Math.pow(10, exp)) return `${trimSig(n / Math.pow(10, exp))} ${word}`;
  }
  if (n >= 1000) return Math.round(n).toLocaleString("en-US");
  return Number(n.toPrecision(4)).toLocaleString("en-US", { maximumFractionDigits: 3 });
}

/** Full digits when that is reasonable ("1,392,000"), otherwise scientific. */
export function formatFull(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "—";
  if (n >= 1e21 || n < 1e-3) return formatScientific(n, 4);
  if (n >= 1000) return Math.round(n).toLocaleString("en-US");
  return n.toLocaleString("en-US", { maximumFractionDigits: 3 });
}

/** "2.3×" — compact multiplier for "how far off". */
export function formatFactor(f: number): string {
  if (f >= 1e6) return `${formatScientific(f, 2)}×`;
  if (f >= 100) return `${Math.round(f).toLocaleString("en-US")}×`;
  return `${trimSig(f, 2)}×`;
}

/** Tick label for 10^exp on the log ruler. */
export function decadeLabel(exp: number): string {
  if (exp >= -2 && exp <= 3) return Math.pow(10, exp).toLocaleString("en-US", { maximumFractionDigits: 2 });
  const words: Record<number, string> = { 6: "1M", 9: "1B", 12: "1T" };
  if (words[exp]) return words[exp];
  if (exp === 4) return "10k";
  if (exp === 5) return "100k";
  return `10${superscript(exp)}`;
}
