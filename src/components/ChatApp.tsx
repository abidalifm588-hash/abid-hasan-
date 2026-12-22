"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Markdown } from "./Markdown";

type Lang = "en" | "bn";

export type TopicGroup = {
  id: number;
  title: { en: string; bn: string };
  topics: { id: string; title: { en: string; bn: string } }[];
};

type AskResponse = {
  lang: Lang;
  kind: "answer" | "calc" | "meta" | "fallback";
  title: string;
  answer: string;
  entryId?: string;
  chapter?: { id: number; title: string };
  related: { id: string; title: string }[];
};

type Msg =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "tutor"; res: AskResponse }
  | { id: string; role: "error"; text: string };

const STORAGE_KEY = "your-ict-tutor-chat-v1";

const EXAMPLES: { en: string[]; bn: string[] } = {
  en: [
    "What is the difference between hub and switch?",
    "Convert 25 to binary",
    "What is a full adder?",
    "Explain for loop in C with example",
    "What is a primary key?",
    "Write the HTML code to create a table",
  ],
  bn: [
    "ডেটা কমিউনিকেশন কী?",
    "২৫৫ কে হেক্সাডেসিমালে রূপান্তর করো",
    "ডি-মরগানের উপপাদ্য কী?",
    "ক্লাউড কম্পিউটিং কী?",
    "কম্পাইলার ও ইন্টারপ্রেটারের পার্থক্য কী?",
    "HTML এ ফর্ম কীভাবে তৈরি করে?",
  ],
};

const UI = {
  en: {
    tagline: "Your instant HSC ICT answer machine",
    sub: "Based on the Bangladesh HSC ICT textbook & NCTB syllabus. Ask in Bangla or English — I reply in the same language.",
    placeholder: "Ask your ICT question in English or বাংলায়…",
    send: "Ask",
    topics: "Syllabus topics",
    chapter: "Chapter",
    thinking: "Thinking…",
    related: "Related topics",
    clear: "Clear chat",
    copy: "Copy",
    copied: "Copied!",
    replyIn: "Replying in",
    trending: "Trending topics",
    tryAsking: "Try asking",
    welcomeTitle: "What would you like to learn today?",
    openTopics: "Topics",
    close: "Close",
    hint: "Enter to send · Shift+Enter for a new line",
    err: "Something went wrong. Please try again.",
  },
  bn: {
    tagline: "এইচএসসি আইসিটির সব প্রশ্নের তাৎক্ষণিক উত্তর",
    sub: "বাংলাদেশ এইচএসসি আইসিটি বই ও এনসিটিবি সিলেবাসভিত্তিক। বাংলা বা ইংরেজিতে প্রশ্ন করুন — আমি একই ভাষায় উত্তর দেব।",
    placeholder: "আপনার আইসিটি প্রশ্ন বাংলায় বা in English লিখুন…",
    send: "জিজ্ঞাসা",
    topics: "সিলেবাসের টপিক",
    chapter: "অধ্যায়",
    thinking: "ভাবছি…",
    related: "সম্পর্কিত টপিক",
    clear: "চ্যাট মুছুন",
    copy: "কপি",
    copied: "কপি হয়েছে!",
    replyIn: "উত্তরের ভাষা",
    trending: "জনপ্রিয় টপিক",
    tryAsking: "জিজ্ঞাসা করে দেখুন",
    welcomeTitle: "আজ আপনি কী শিখতে চান?",
    openTopics: "টপিক",
    close: "বন্ধ",
    hint: "পাঠাতে Enter · নতুন লাইনে Shift+Enter",
    err: "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।",
  },
} as const;

function detectLang(text: string): Lang {
  const bn = (text.match(/[\u0980-\u09FF]/g) || []).length;
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  if (bn === 0) return "en";
  if (latin === 0) return "bn";
  return bn >= latin * 0.5 ? "bn" : "en";
}

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export default function ChatApp({ groups }: { groups: TopicGroup[] }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [uiLang, setUiLang] = useState<Lang>("en");
  const [openChapter, setOpenChapter] = useState<number | null>(1);
  const [drawer, setDrawer] = useState(false);
  const [trending, setTrending] = useState<{ id: string; title: { en: string; bn: string } }[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const loaded = useRef(false);

  const t = UI[uiLang];
  const inputLang = useMemo(() => (input.trim() ? detectLang(input) : uiLang), [input, uiLang]);

  // Restore chat + language preference
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { messages?: Msg[]; uiLang?: Lang };
        if (parsed.messages) setMessages(parsed.messages);
        if (parsed.uiLang) setUiLang(parsed.uiLang);
      }
    } catch {
      /* ignore */
    }
    loaded.current = true;
    fetch("/api/popular")
      .then((r) => r.json())
      .then((d) => setTrending(d.topics ?? []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ messages: messages.slice(-40), uiLang }));
    } catch {
      /* ignore */
    }
  }, [messages, uiLang]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = useCallback(
    async (payload: { question?: string; entryId?: string; lang?: Lang; label: string }) => {
      if (loading) return;
      setMessages((m) => [...m, { id: uid(), role: "user", text: payload.label }]);
      setLoading(true);
      setDrawer(false);
      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            payload.entryId ? { entryId: payload.entryId, lang: payload.lang ?? uiLang } : { question: payload.question }
          ),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "error");
        setMessages((m) => [...m, { id: uid(), role: "tutor", res: data as AskResponse }]);
      } catch {
        setMessages((m) => [...m, { id: uid(), role: "error", text: UI[uiLang].err }]);
      } finally {
        setLoading(false);
        textarea.current?.focus();
      }
    },
    [loading, uiLang]
  );

  const ask = (q: string) => {
    const question = q.trim();
    if (!question) return;
    setInput("");
    void send({ question, label: question });
  };

  const askTopic = (id: string, title: string, lang: Lang = uiLang) => void send({ entryId: id, lang, label: title });

  const clear = () => {
    setMessages([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      /* ignore */
    }
  };

  const Sidebar = (
    <nav aria-label={t.topics} className="space-y-1.5">
      {groups.map((g) => {
        const open = openChapter === g.id;
        return (
          <div key={g.id} className="overflow-hidden rounded-xl border border-emerald-100 bg-white">
            <button
              onClick={() => setOpenChapter(open ? null : g.id)}
              className="flex w-full items-start gap-3 px-3 py-2.5 text-left transition hover:bg-emerald-50"
              aria-expanded={open}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-600 text-xs font-bold text-white">
                {g.id}
              </span>
              <span className="flex-1 text-[13px] font-semibold leading-snug text-slate-800">{g.title[uiLang]}</span>
              <svg
                className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition ${open ? "rotate-180" : ""}`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
              </svg>
            </button>
            {open && (
              <ul className="border-t border-emerald-50 bg-emerald-50/40 py-1">
                {g.topics.map((tp) => (
                  <li key={tp.id}>
                    <button
                      onClick={() => askTopic(tp.id, tp.title[uiLang])}
                      disabled={loading}
                      className="w-full px-4 py-1.5 text-left text-[13px] leading-snug text-slate-600 transition hover:bg-emerald-100 hover:text-emerald-900 disabled:opacity-50"
                    >
                      {tp.title[uiLang]}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-3 pb-6 pt-4 sm:px-6 lg:flex-row">
      {/* Desktop sidebar */}
      <aside className="hidden w-80 shrink-0 lg:block">
        <div className="sticky top-4 max-h-[calc(100dvh-8rem)] overflow-y-auto pr-1">
          <h2 className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-emerald-800">{t.topics}</h2>
          {Sidebar}
        </div>
      </aside>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 w-[88%] max-w-sm overflow-y-auto bg-emerald-50 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-800">{t.topics}</h2>
              <button onClick={() => setDrawer(false)} className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-white">
                {t.close} ✕
              </button>
            </div>
            {Sidebar}
          </div>
        </div>
      )}

      {/* Chat */}
      <section className="flex h-[calc(100dvh-11.5rem)] min-h-[520px] min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-[0_20px_50px_-20px_rgba(6,95,70,0.35)]">
        {/* toolbar */}
        <div className="flex items-center gap-2 border-b border-slate-100 bg-white/80 px-3 py-2 sm:px-4">
          <button
            onClick={() => setDrawer(true)}
            className="flex items-center gap-1.5 rounded-lg border border-emerald-200 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 lg:hidden"
          >
            ☰ {t.openTopics}
          </button>
          <div className="min-w-0 flex-1 truncate text-xs text-slate-500">{t.tagline}</div>
          <div className="flex overflow-hidden rounded-lg border border-slate-200 text-xs font-semibold" role="group" aria-label="Interface language">
            {(["en", "bn"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setUiLang(l)}
                className={`px-2.5 py-1.5 transition ${uiLang === l ? "bg-emerald-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
              >
                {l === "en" ? "EN" : "বাং"}
              </button>
            ))}
          </div>
          {messages.length > 0 && (
            <button onClick={clear} className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800">
              {t.clear}
            </button>
          )}
        </div>

        {/* messages */}
        <div ref={scroller} className="flex-1 space-y-5 overflow-y-auto bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.07),transparent_60%)] px-3 py-5 sm:px-6">
          {messages.length === 0 && (
            <div className="mx-auto max-w-2xl py-4 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-3xl shadow-lg shadow-emerald-600/30">
                🎓
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{t.welcomeTitle}</h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">{t.sub}</p>

              <div className="mt-6 text-left">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-800">{t.tryAsking}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {EXAMPLES[uiLang].map((ex) => (
                    <button
                      key={ex}
                      onClick={() => ask(ex)}
                      disabled={loading}
                      className="rounded-xl border border-emerald-100 bg-white px-3.5 py-2.5 text-left text-sm text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 hover:shadow disabled:opacity-60"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>

              {trending.length > 0 && (
                <div className="mt-5 text-left">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-700">🔥 {t.trending}</p>
                  <div className="flex flex-wrap gap-2">
                    {trending.map((tp) => (
                      <button
                        key={tp.id}
                        onClick={() => askTopic(tp.id, tp.title[uiLang])}
                        disabled={loading}
                        className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 transition hover:bg-amber-100 disabled:opacity-60"
                      >
                        {tp.title[uiLang]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {messages.map((m) => {
            if (m.role === "user") {
              return (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-emerald-600 px-4 py-2.5 text-[15px] leading-relaxed text-white shadow-sm sm:max-w-[70%]">
                    {m.text}
                  </div>
                </div>
              );
            }
            if (m.role === "error") {
              return (
                <div key={m.id} className="flex justify-start">
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{m.text}</div>
                </div>
              );
            }
            const r = m.res;
            return (
              <div key={m.id} className="flex items-start gap-2.5 sm:gap-3">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-lg text-white shadow">
                  🎓
                </div>
                <div className="min-w-0 max-w-[calc(100%-3rem)] flex-1 rounded-2xl rounded-tl-md border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    {r.chapter && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        {UI[r.lang].chapter} {r.chapter.id}
                        <span className="hidden sm:inline"> · {r.chapter.title}</span>
                      </span>
                    )}
                    {r.kind === "calc" && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        🧮 {r.lang === "bn" ? "ক্যালকুলেটর" : "Calculator"}
                      </span>
                    )}
                    <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                      {r.lang === "bn" ? "বাংলা" : "English"}
                    </span>
                  </div>
                  <h3 className="mb-1 text-lg font-bold leading-snug text-slate-900">{r.title}</h3>
                  <Markdown text={r.answer} />

                  {r.related.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">{UI[r.lang].related}</p>
                      <div className="flex flex-wrap gap-2">
                        {r.related.map((rt) => (
                          <button
                            key={rt.id}
                            onClick={() => askTopic(rt.id, rt.title, r.lang)}
                            disabled={loading}
                            className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60"
                          >
                            {rt.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={() => copy(m.id, `${r.title}\n\n${r.answer}`)}
                      className="rounded-lg px-2 py-1 text-xs font-medium text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      {copiedId === m.id ? `✓ ${UI[r.lang].copied}` : `⧉ ${UI[r.lang].copy}`}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-lg text-white shadow">
                🎓
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm" aria-live="polite">
                <span className="sr-only">{t.thinking}</span>
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-emerald-500" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="border-t border-slate-100 bg-white p-3 sm:p-4"
        >
          <div className="flex items-end gap-2 rounded-2xl border border-slate-300 bg-slate-50 p-2 transition focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100">
            <textarea
              ref={textarea}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  ask(input);
                }
              }}
              rows={1}
              maxLength={500}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2.5 text-[15px] text-slate-900 outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-11 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {t.send}
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.925A1.5 1.5 0 005.135 9.25h6.115a.75.75 0 010 1.5H5.135a1.5 1.5 0 00-1.442 1.086l-1.414 4.926a.75.75 0 00.826.95 28.896 28.896 0 0015.293-7.154.75.75 0 000-1.115A28.897 28.897 0 003.105 2.289z" />
              </svg>
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between px-1 text-[11px] text-slate-400">
            <span className="hidden sm:inline">{t.hint}</span>
            <span className="ml-auto">
              {t.replyIn}: <b className="text-emerald-700">{inputLang === "bn" ? "বাংলা" : "English"}</b>
            </span>
          </div>
        </form>
      </section>
    </div>
  );
}
