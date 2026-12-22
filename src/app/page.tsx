import ChatApp, { type TopicGroup } from "@/components/ChatApp";
import { CHAPTERS, ENTRIES } from "@/data";
import type { ChapterId } from "@/data";

const groups: TopicGroup[] = (Object.keys(CHAPTERS) as unknown as string[]).map((k) => {
  const id = Number(k) as ChapterId;
  return {
    id,
    title: CHAPTERS[id],
    topics: ENTRIES.filter((e) => e.chapter === id)
      .map((e) => ({ id: e.id, title: e.title })),
  };
});

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-emerald-900/10 bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 text-white shadow-md">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-2xl ring-1 ring-white/25">🎓</div>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold leading-tight tracking-tight sm:text-2xl">Your ICT Tutor</h1>
            <p className="truncate text-xs text-emerald-100 sm:text-sm">HSC ICT · NCTB Syllabus · বাংলা &amp; English</p>
          </div>
          <div className="ml-auto hidden items-center gap-2 text-xs sm:flex">
            <span className="rounded-full bg-white/15 px-3 py-1 ring-1 ring-white/20">6 Chapters</span>
            <span className="rounded-full bg-white/15 px-3 py-1 ring-1 ring-white/20">বাংলা ⇄ English</span>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <ChatApp groups={groups} />
      </main>

      <footer className="border-t border-emerald-900/10 bg-white py-4 text-center text-sm text-slate-600">
        <p>
          Made by <span className="font-semibold text-emerald-700">Abid Hasan</span>
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">Your ICT Tutor · Bangladesh HSC ICT (NCTB)</p>
      </footer>
    </>
  );
}
