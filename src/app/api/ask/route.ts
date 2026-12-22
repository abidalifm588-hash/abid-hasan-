import { db } from "@/db";
import { questionLogs } from "@/db/schema";
import { CHAPTERS, ENTRIES, ENTRY_BY_ID } from "@/data";
import type { Entry } from "@/data";
import { tryConvert } from "@/lib/convert";
import { search } from "@/lib/search";
import { detectLang, normalize, type Lang } from "@/lib/text";

export const dynamic = "force-dynamic";

type Kind = "answer" | "calc" | "meta" | "fallback";

type AskResponse = {
  lang: Lang;
  kind: Kind;
  title: string;
  answer: string;
  entryId?: string;
  chapter?: { id: number; title: string };
  related: { id: string; title: string }[];
};

const L = (e: Entry, lang: Lang) => e.title[lang];
const pick = (arr: Entry[], lang: Lang) => arr.map((e) => ({ id: e.id, title: L(e, lang) }));

const STARTERS = ["ict-definition", "transmission-modes", "logic-gates", "html-table", "c-loops", "keys"];

function metaReply(q: string, lang: Lang): { title: string; answer: string } | null {
  const n = normalize(q);
  const tokens = n.split(" ").filter(Boolean);
  const first = tokens[0] ?? "";

  const greetEn = ["hi", "hello", "hey", "hii", "hiii", "salam", "assalamualaikum", "assalamu", "good"];
  const greetBn = ["হ্যালো", "হাই", "হেলো", "আসসালামু", "আসসালামুআলাইকুম", "সালাম", "নমস্কার", "শুভ"];
  if (tokens.length <= 5 && (greetEn.includes(first) || greetBn.includes(first))) {
    return lang === "bn"
      ? {
          title: "স্বাগতম!",
          answer:
            "আসসালামু আলাইকুম! আমি **Your ICT Tutor** 👋\n\nএইচএসসি আইসিটি বই ও এনসিটিবি সিলেবাসের যেকোনো প্রশ্ন আমাকে বাংলা বা ইংরেজিতে জিজ্ঞাসা করুন। যেমন:\n- হাব ও সুইচের পার্থক্য কী?\n- ২৫ কে বাইনারিতে রূপান্তর করো\n- C ভাষায় লুপ কী?",
        }
      : {
          title: "Welcome!",
          answer:
            "Hello! I'm **Your ICT Tutor** 👋\n\nAsk me anything from the HSC ICT textbook and NCTB syllabus, in English or Bangla (বাংলা). For example:\n- What is the difference between hub and switch?\n- Convert 25 to binary\n- Explain loops in C",
        };
  }

  if (/\b(thanks|thank you|thx)\b/.test(n) || /ধন্যবাদ|শুকরিয়া/.test(n)) {
    return lang === "bn"
      ? { title: "আপনাকেও ধন্যবাদ!", answer: "আপনাকেও ধন্যবাদ! 😊 আরও কোনো প্রশ্ন থাকলে নির্দ্বিধায় জিজ্ঞাসা করুন। পরীক্ষার জন্য শুভকামনা!" }
      : { title: "You're welcome!", answer: "You're welcome! 😊 Feel free to ask more questions. Best of luck with your HSC exam!" };
  }

  if (
    /who (are|made|created|built|developed|is your)|your name|who is abid|abid hasan|what are you|what can you do/.test(n) ||
    /তুমি কে|আপনি কে|তোমার নাম|আপনার নাম|কে বানিয়েছ|কে তৈরি|আবিদ হাসান|কী কী পারো|কি কি পারো|কী করতে পারো/.test(n)
  ) {
    return lang === "bn"
      ? {
          title: "আমি Your ICT Tutor",
          answer:
            "আমি **Your ICT Tutor** — এইচএসসি আইসিটি বই ও এনসিটিবি সিলেবাসভিত্তিক একটি স্মার্ট প্রশ্ন-উত্তর সহায়ক। আমাকে তৈরি করেছেন **আবিদ হাসান**।\n\n**আমি যা পারি**\n- বাংলা ও ইংরেজি উভয় ভাষায় প্রশ্ন বুঝে একই ভাষায় উত্তর দিতে\n- ৬টি অধ্যায়ের সংজ্ঞা, পার্থক্য, উদাহরণ, ট্রুথ টেবিল ও C/HTML/SQL কোড ব্যাখ্যা করতে\n- সংখ্যা পদ্ধতির রূপান্তর ধাপে ধাপে করে দেখাতে",
        }
      : {
          title: "I'm Your ICT Tutor",
          answer:
            "I'm **Your ICT Tutor** — a smart Q&A helper based on the HSC ICT textbook and the NCTB syllabus. I was made by **Abid Hasan**.\n\n**What I can do**\n- Understand questions in Bangla or English and reply in the same language\n- Explain definitions, differences, examples, truth tables and C / HTML / SQL code from all 6 chapters\n- Convert numbers between binary, octal, decimal and hexadecimal, step by step",
        };
  }
  return null;
}

function fallback(lang: Lang, maybe: Entry[]): { title: string; answer: string; related: { id: string; title: string }[] } {
  const suggestions = maybe.length ? maybe : STARTERS.map((id) => ENTRY_BY_ID[id]);
  const chapterList = (Object.keys(CHAPTERS) as unknown as (keyof typeof CHAPTERS)[])
    .map((k) => (lang === "bn" ? `- অধ্যায় ${k}: ${CHAPTERS[k].bn}` : `- Chapter ${k}: ${CHAPTERS[k].en}`))
    .join("\n");
  const answer =
    lang === "bn"
      ? `দুঃখিত, এই প্রশ্নের নির্দিষ্ট উত্তর আমি এইচএসসি আইসিটি বইয়ে খুঁজে পাইনি। 😅\n\nপ্রশ্নটি অন্যভাবে লিখে দেখুন — যেমন মূল শব্দটি (টপিকের নাম) উল্লেখ করুন। আমি এই ৬টি অধ্যায় থেকে উত্তর দিতে পারি:\n${chapterList}\n\n${maybe.length ? "আপনি কি এগুলোর কোনোটি জানতে চেয়েছিলেন?" : "নিচের যেকোনো টপিক দিয়ে শুরু করতে পারেন:"}`
      : `Sorry, I couldn't find a specific answer to that in the HSC ICT textbook. 😅\n\nTry rephrasing and mention the main topic keyword. I can answer from these 6 chapters:\n${chapterList}\n\n${maybe.length ? "Did you mean one of these?" : "You can start with any of these topics:"}`;
  return {
    title: lang === "bn" ? "উত্তর পাওয়া যায়নি" : "No exact match",
    answer,
    related: pick(suggestions, lang),
  };
}

function entryResponse(entry: Entry, lang: Lang, related: Entry[]): AskResponse {
  return {
    lang,
    kind: "answer",
    title: L(entry, lang),
    answer: entry[lang],
    entryId: entry.id,
    chapter: { id: entry.chapter, title: CHAPTERS[entry.chapter][lang] },
    related: pick(related, lang),
  };
}

function log(question: string, res: AskResponse, score: number) {
  void db
    .insert(questionLogs)
    .values({
      question: question.slice(0, 500),
      lang: res.lang,
      kind: res.kind,
      entryId: res.entryId ?? null,
      score,
      answerLength: res.answer.length,
    })
    .catch(() => {});
}

export async function POST(req: Request) {
  let body: { question?: unknown; entryId?: unknown; lang?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Direct topic request (clicking a related topic / sidebar topic)
  if (typeof body.entryId === "string") {
    const entry = ENTRY_BY_ID[body.entryId];
    if (!entry) return Response.json({ error: "Unknown topic" }, { status: 404 });
    const lang: Lang = body.lang === "bn" ? "bn" : "en";
    const related = ENTRIES.filter((e) => e.chapter === entry.chapter && e.id !== entry.id).slice(0, 3);
    const res = entryResponse(entry, lang, related);
    log(`[topic] ${entry.title.en}`, res, 99);
    return Response.json(res);
  }

  const question = typeof body.question === "string" ? body.question.trim().slice(0, 500) : "";
  if (!question) return Response.json({ error: "Please type a question." }, { status: 400 });

  const lang = detectLang(question);

  // 1. Small talk / identity
  const meta = metaReply(question, lang);
  if (meta) {
    const res: AskResponse = { lang, kind: "meta", title: meta.title, answer: meta.answer, related: pick(STARTERS.map((id) => ENTRY_BY_ID[id]), lang) };
    log(question, res, 0);
    return Response.json(res);
  }

  // 2. Number system conversion calculator
  const calc = tryConvert(question, lang);
  if (calc) {
    const res: AskResponse = {
      lang,
      kind: "calc",
      title: lang === "bn" ? "সংখ্যা পদ্ধতির রূপান্তর" : "Number system conversion",
      answer: calc,
      chapter: { id: 3, title: CHAPTERS[3][lang] },
      related: pick([ENTRY_BY_ID["number-systems"], ENTRY_BY_ID["number-conversion"], ENTRY_BY_ID["binary-arithmetic"]], lang),
    };
    log(question, res, 50);
    return Response.json(res);
  }

  // 3. Knowledge-base search
  const result = search(question);
  if (result.best) {
    const res = entryResponse(result.best, lang, result.related);
    log(question, res, result.score);
    return Response.json(res);
  }

  const fb = fallback(lang, result.maybe);
  const res: AskResponse = { lang, kind: "fallback", title: fb.title, answer: fb.answer, related: fb.related };
  log(question, res, result.score);
  return Response.json(res);
}
