import { ENTRIES } from "@/data";
import type { Entry } from "@/data";
import { contentTokens, isBnToken, normalize, stemmedPhrase } from "./text";

type KeywordIdx = { parts: { stem: string; bn: boolean }[]; tokens: number; len: number; weight: number };

/** Very generic single words: still useful, but they must not outweigh specific topics. */
const GENERIC = new Set(
  [
    "data", "information", "network", "computer", "form", "table", "key", "input", "output", "internet", "bit", "code", "style", "list",
    "report", "query", "index", "register", "counter", "switch", "gate", "program", "software", "hardware", "memory", "link", "image",
    "ডেটা", "তথ্য", "নেটওয়ার্ক", "কম্পিউটার", "ফর্ম", "টেবিল", "ইনপুট", "আউটপুট", "ইন্টারনেট", "কোড", "রিপোর্ট", "কোয়েরি", "সুইচ", "প্রোগ্রাম",
    "সফটওয়্যার", "হার্ডওয়্যার", "মেমোরি", "লিংক", "ছবি", "ফাংশন", "function", "গেট", "রেজিস্টার", "কাউন্টার", "ওয়েব", "web",
  ].map((w) => normalize(w))
);
type DocIdx = {
  entry: Entry;
  keywords: KeywordIdx[];
  primary: string[];
  body: string[];
};

function buildIndex(): { docs: DocIdx[]; idf: Map<string, number> } {
  const docs: DocIdx[] = ENTRIES.map((entry) => {
    const keywords: KeywordIdx[] = [];
    const seen = new Set<string>();
    for (const k of entry.keywords) {
      // "a&b" = both words must appear anywhere in the question
      const rawParts = k.split("&").map((p) => normalize(p)).filter((p) => p.length >= 2);
      if (rawParts.length === 0) continue;
      const parts = rawParts.map((p) => {
        const stem = stemmedPhrase(p);
        return { stem, bn: isBnToken(stem) };
      });
      const id = parts.map((p) => p.stem).join("&");
      if (seen.has(id)) continue;
      seen.add(id);
      const joined = parts.map((p) => p.stem).join(" ");
      const combo = parts.length > 1;
      keywords.push({
        parts,
        tokens: joined.split(" ").length,
        len: joined.length + (combo ? 3 : 0),
        weight: !combo && GENERIC.has(joined) ? 0.7 : 1,
      });
    }
    const primaryText = [entry.title.en, entry.title.bn, ...entry.questions, ...entry.keywords].join(" ");
    const primary = Array.from(new Set(contentTokens(normalize(primaryText))));
    const primarySet = new Set(primary);
    const body = Array.from(new Set(contentTokens(normalize(entry.en + " " + entry.bn)))).filter((t) => !primarySet.has(t));
    return { entry, keywords, primary, body };
  });

  const df = new Map<string, number>();
  for (const d of docs) {
    for (const t of new Set([...d.primary, ...d.body])) df.set(t, (df.get(t) || 0) + 1);
  }
  const idf = new Map<string, number>();
  for (const [t, c] of df) idf.set(t, Math.log(1 + docs.length / c));
  return { docs, idf };
}

const INDEX = buildIndex();

function tokenMatch(q: string, d: string): boolean {
  if (q === d) return true;
  if (isBnToken(q) && isBnToken(d) && q.length >= 3 && d.length >= 3) {
    return d.startsWith(q) || q.startsWith(d);
  }
  return false;
}

function idfOf(t: string): number {
  return INDEX.idf.get(t) ?? Math.log(1 + INDEX.docs.length);
}

export type Scored = { entry: Entry; score: number };

export function scoreQuestion(question: string): Scored[] {
  const nq = normalize(question);
  const sq = stemmedPhrase(nq);
  const padded = ` ${sq} `;
  const qTokens = Array.from(new Set(contentTokens(nq)));

  const results: Scored[] = INDEX.docs.map((doc) => {
    let phrase = 0;
    for (const k of doc.keywords) {
      const hit = k.parts.every((p) => (p.bn ? sq.includes(p.stem) : padded.includes(` ${p.stem} `)));
      if (hit) phrase += k.weight * (2.5 + 0.35 * Math.min(k.len, 14) + (k.tokens - 1));
    }
    phrase = Math.min(phrase, 14);

    let overlap = 0;
    for (const q of qTokens) {
      if (doc.primary.some((d) => tokenMatch(q, d))) overlap += idfOf(q);
      else if (doc.body.some((d) => tokenMatch(q, d))) overlap += 0.25 * idfOf(q);
    }
    return { entry: doc.entry, score: phrase + overlap };
  });

  return results.sort((a, b) => b.score - a.score);
}

export const CONFIDENT = 3.5;

export type SearchResult = {
  best: Entry | null;
  score: number;
  related: Entry[];
  maybe: Entry[];
};

export function search(question: string): SearchResult {
  const scored = scoreQuestion(question);
  const top = scored[0];
  if (!top || top.score < CONFIDENT) {
    return {
      best: null,
      score: top?.score ?? 0,
      related: [],
      maybe: scored.filter((s) => s.score >= 1.5).slice(0, 4).map((s) => s.entry),
    };
  }
  const related = scored
    .slice(1)
    .filter((s) => s.score >= Math.max(CONFIDENT, top.score * 0.65))
    .slice(0, 3)
    .map((s) => s.entry);
  return { best: top.entry, score: top.score, related, maybe: [] };
}
