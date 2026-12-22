import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import { ch5 } from "./ch5";
import { ch6 } from "./ch6";
import { general } from "./general";
import type { Entry } from "./types";

export { CHAPTERS } from "./types";
export type { Entry, ChapterId } from "./types";

// String.raw keeps "\`" as-is, so unescape it here.
const clean = (s: string) => s.replaceAll("\\`", "`");

export const ENTRIES: Entry[] = [...ch1, ...ch2, ...ch3, ...ch4, ...ch5, ...ch6, ...general].map((e) => ({
  ...e,
  en: clean(e.en),
  bn: clean(e.bn),
}));

export const ENTRY_BY_ID: Record<string, Entry> = Object.fromEntries(ENTRIES.map((e) => [e.id, e]));
