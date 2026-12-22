import { bnToAsciiDigits, type Lang } from "./text";

type Base = 2 | 8 | 10 | 16;

const NAMES: Record<Base, { en: string; bn: string }> = {
  2: { en: "binary", bn: "বাইনারি" },
  8: { en: "octal", bn: "অক্টাল" },
  10: { en: "decimal", bn: "ডেসিমাল" },
  16: { en: "hexadecimal", bn: "হেক্সাডেসিমাল" },
};

const BASE_PATTERNS: [Base, RegExp][] = [
  [16, /hexadecimal|hexa|hex|হেক্সাডেসিমাল|হেক্সা|হেক্স|ষোড়শমিক|ষোলোভিত্তিক/gi],
  [8, /octal|অক্টাল|অষ্টমিক/gi],
  [2, /binary|বাইনারি|বাইনারী|দ্বিমিক/gi],
  [10, /decimal|ডেসিমাল|ডেসিমেল|দশমিক/gi],
];

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (n: number) => String(n).replace(/[0-9]/g, (d) => SUP[Number(d)]);
const SUB = "₀₁₂₃₄₅₆₇₈₉";
const sub = (n: number) => String(n).replace(/[0-9]/g, (d) => SUB[Number(d)]);

const DIGITS = "0123456789ABCDEF";
const valid = (s: string, base: Base) => s.split("").every((c) => c === "." || DIGITS.slice(0, base).includes(c));

function parseValue(s: string, base: Base): { int: bigint; frac: number } {
  const [i, f = ""] = s.split(".");
  let int = BigInt(0);
  for (const c of i) int = int * BigInt(base) + BigInt(DIGITS.indexOf(c));
  let frac = 0;
  for (let k = 0; k < f.length; k++) frac += DIGITS.indexOf(f[k]) / Math.pow(base, k + 1);
  return { int, frac };
}

function fracToBase(frac: number, base: Base, max = 8): string {
  let out = "";
  let f = frac;
  while (f > 1e-12 && out.length < max) {
    f *= base;
    const d = Math.floor(f + 1e-12);
    out += DIGITS[d];
    f -= d;
  }
  return out;
}

function toBase(v: { int: bigint; frac: number }, base: Base): string {
  const i = v.int.toString(base).toUpperCase();
  const f = fracToBase(v.frac, base);
  return f ? `${i}.${f}` : i;
}

function detectBases(text: string): { base: Base; index: number }[] {
  let masked = text;
  const found: { base: Base; index: number }[] = [];
  for (const [base, re] of BASE_PATTERNS) {
    const r = new RegExp(re.source, re.flags);
    let m: RegExpExecArray | null;
    while ((m = r.exec(masked))) {
      found.push({ base, index: m.index });
      masked = masked.slice(0, m.index) + " ".repeat(m[0].length) + masked.slice(m.index + m[0].length);
    }
  }
  return found.sort((a, b) => a.index - b.index);
}

function findNumber(text: string): string | null {
  const withDigit = text.match(/\b(?=[0-9a-fA-F.]*[0-9])[0-9a-fA-F]+(?:\.[0-9a-fA-F]+)?\b/);
  if (withDigit) return withDigit[0].toUpperCase();
  const upper = text.match(/\b(?=[0-9A-F]*[A-F])[0-9A-F]{2,8}\b/);
  return upper ? upper[0] : null;
}

/** Try to interpret the question as a number-system conversion. Returns markdown or null. */
export function tryConvert(question: string, lang: Lang): string | null {
  // "1011 1110" (grouped bits) -> "10111110"
  const text = bnToAsciiDigits(question).replace(/(?<![\w.])[01]{3,8}(?: [01]{3,4})+(?![\w.])/g, (m) => m.replace(/ /g, ""));
  if (/complement|addition|subtraction|bcd|gray|ascii|পরিপূরক|যোগ|বিয়োগ|বিসিডি|আসকি|গ্রে/i.test(text)) return null;

  const bases = detectBases(text);
  if (bases.length === 0) return null;
  const num = findNumber(text);
  if (!num) return null;

  let from: Base | null = null;
  let to: Base | null = null;
  if (bases.length >= 2 && bases[0].base !== bases[1].base) {
    from = bases[0].base;
    to = bases[1].base;
  } else {
    const only = bases[0].base;
    if (only === 10) {
      if (/^[01.]+$/.test(num)) {
        from = 2;
        to = 10;
      } else return null;
    } else {
      from = 10;
      to = only;
    }
  }
  // Fix an inferred source that does not fit the digits.
  if (!valid(num, from)) {
    if (bases.length < 2 && valid(num, 16) && to !== 16) from = 16;
    else if (bases.length < 2 && valid(num, 16) && to === 16) from = 10;
    else return invalidMsg(num, from, lang);
  }
  if (from === to) return null;

  return render(num, from, to, lang);
}

function invalidMsg(num: string, from: Base, lang: Lang): string {
  const n = NAMES[from];
  return lang === "bn"
    ? `**${num}** একটি বৈধ ${n.bn} সংখ্যা নয়। ${n.bn} পদ্ধতিতে শুধু এই অঙ্কগুলো ব্যবহার করা যায়: **${DIGITS.slice(0, from)}**`
    : `**${num}** is not a valid ${n.en} number. In the ${n.en} system only these digits are allowed: **${DIGITS.slice(0, from)}**`;
}

function render(num: string, from: Base, to: Base, lang: Lang): string {
  const bn = lang === "bn";
  const N = (b: Base) => (bn ? NAMES[b].bn : NAMES[b].en);
  const val = parseValue(num, from);
  const result = toBase(val, to);
  const [intPart, fracPart = ""] = num.split(".");
  const lines: string[] = [];

  lines.push(
    bn
      ? `**${num}${sub(from)} (${N(from)}) কে ${N(to)}-এ রূপান্তর**`
      : `**Convert ${num}${sub(from)} (${N(from)}) to ${N(to)}**`
  );
  lines.push("");

  const groupSize = (b: Base) => (b === 8 ? 3 : 4);

  if (from === 2 && (to === 8 || to === 16) && !fracPart) {
    const g = groupSize(to);
    const padded = intPart.padStart(Math.ceil(intPart.length / g) * g, "0");
    const groups = padded.match(new RegExp(`.{${g}}`, "g")) || [];
    lines.push(bn ? `**ধাপ ১:** ডান দিক থেকে ${g} বিট করে ভাগ করুন (দরকার হলে বামে ০ বসান):` : `**Step 1:** Group the bits in ${g}s from the right (pad with 0 on the left if needed):`);
    lines.push(`\`${groups.join(" ")}\``);
    lines.push("");
    lines.push(bn ? "**ধাপ ২:** প্রতিটি গ্রুপকে একটি অঙ্কে রূপান্তর করুন:" : "**Step 2:** Convert each group to one digit:");
    lines.push(groups.map((x) => `${x} = ${parseInt(x, 2).toString(to).toUpperCase()}`).join(",  "));
  } else if ((from === 8 || from === 16) && to === 2 && !fracPart) {
    const g = groupSize(from);
    lines.push(bn ? `**ধাপ ১:** প্রতিটি অঙ্কের ${g}-বিট বাইনারি মান লিখুন:` : `**Step 1:** Write the ${g}-bit binary value of each digit:`);
    lines.push(
      intPart
        .split("")
        .map((c) => `${c} = ${DIGITS.indexOf(c).toString(2).padStart(g, "0")}`)
        .join(",  ")
    );
    lines.push("");
    lines.push(bn ? "**ধাপ ২:** সবগুলো একসাথে জোড়া লাগান:" : "**Step 2:** Join them together:");
    lines.push(`\`${result}\``);
  } else {
    const dec = val;
    if (from !== 10) {
      lines.push(bn ? `**ধাপ ১:** ${N(from)} থেকে ডেসিমালে (প্রতিটি অঙ্ক × ${from}^অবস্থান):` : `**Step 1:** Convert to decimal (each digit × ${from}^position):`);
      const digs = intPart.split("");
      const terms = digs.map((c, i) => `${DIGITS.indexOf(c)}×${from}${sup(digs.length - 1 - i)}`);
      const fterms = fracPart.split("").filter(Boolean).map((c, i) => `${DIGITS.indexOf(c)}×${from}⁻${sup(i + 1)}`);
      const products = digs.map((c, i) => (DIGITS.indexOf(c) * Math.pow(from, digs.length - 1 - i)).toString());
      lines.push(`${[...terms, ...fterms].join(" + ")}`);
      lines.push(`= ${products.join(" + ")}${fracPart ? ` + ${val.frac}` : ""}`);
      const decStr = toBase(val, 10);
      lines.push(`= **${decStr}**`);
      lines.push("");
    }
    if (to !== 10 && !(dec.int === BigInt(0) && dec.frac > 0)) {
      const start = from !== 10 ? (bn ? "ধাপ ২" : "Step 2") : bn ? "ধাপ ১" : "Step 1";
      lines.push(
        bn
          ? `**${start}:** ${to} দিয়ে বারবার ভাগ করে ভাগশেষ লিখুন (শেষ ভাগশেষ থেকে উল্টো দিকে পড়ুন):`
          : `**${start}:** Divide repeatedly by ${to} and note the remainders (read from last to first):`
      );
      let n = dec.int;
      const steps: string[] = [];
      const B = BigInt(to);
      if (n === BigInt(0)) steps.push(`0 ÷ ${to} = 0, ${bn ? "ভাগশেষ" : "remainder"} 0`);
      let guard = 0;
      while (n > BigInt(0) && guard++ < 40) {
        const rem = Number(n % B);
        const q = n / B;
        steps.push(`${n} ÷ ${to} = ${q}, ${bn ? "ভাগশেষ" : "remainder"} ${rem}${rem > 9 ? ` (${DIGITS[rem]})` : ""}`);
        n = q;
      }
      steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
      lines.push(bn ? `নিচ থেকে ওপরে পড়লে পূর্ণ অংশ = **${dec.int.toString(to).toUpperCase()}**` : `Reading the remainders from bottom to top: integer part = **${dec.int.toString(to).toUpperCase()}**`);
    }
    if (to !== 10 && dec.frac > 0) {
      lines.push("");
      lines.push(bn ? `ভগ্নাংশ অংশ ${to} দিয়ে বারবার গুণ করে পূর্ণসংখ্যা অংশগুলো ওপর থেকে নিচে লিখুন: **${fracToBase(dec.frac, to)}**` : `Fractional part: multiply by ${to} repeatedly and take the integer parts from top to bottom: **${fracToBase(dec.frac, to)}**`);
    }
  }

  lines.push("");
  lines.push(bn ? `### উত্তর\n**${num}${sub(from)} = ${result}${sub(to)}**` : `### Answer\n**${num}${sub(from)} = ${result}${sub(to)}**`);
  lines.push("");
  lines.push(bn ? "**সব পদ্ধতিতে একসাথে:**" : "**All bases at a glance:**");
  lines.push(`| ${bn ? "পদ্ধতি" : "System"} | ${bn ? "মান" : "Value"} |`);
  lines.push("|---|---|");
  for (const b of [2, 8, 10, 16] as Base[]) {
    lines.push(`| ${N(b)} (${b}) | ${toBase(val, b)} |`);
  }
  return lines.join("\n");
}
