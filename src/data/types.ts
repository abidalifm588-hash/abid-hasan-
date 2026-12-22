export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6;

export type Bilingual = { en: string; bn: string };

export type Entry = {
  id: string;
  chapter: ChapterId;
  title: Bilingual;
  /** Keywords in English and Bangla. Used for matching in either language. */
  keywords: string[];
  /** Sample questions (English + Bangla) that this entry answers. */
  questions: string[];
  /** Answers. Light markdown: **bold**, - bullets, 1. lists, ~~~ code ~~~, | tables |. */
  en: string;
  bn: string;
};

export const CHAPTERS: Record<ChapterId, Bilingual> = {
  1: {
    en: "ICT: Global and Bangladesh Perspective",
    bn: "তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত",
  },
  2: {
    en: "Communication Systems and Computer Networking",
    bn: "কমিউনিকেশন সিস্টেমস ও কম্পিউটার নেটওয়ার্কিং",
  },
  3: {
    en: "Number Systems and Digital Devices",
    bn: "সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস",
  },
  4: {
    en: "Web Design and HTML",
    bn: "ওয়েব ডিজাইন পরিচিতি ও HTML",
  },
  5: {
    en: "Programming Language (C)",
    bn: "প্রোগ্রামিং ভাষা (C)",
  },
  6: {
    en: "Database Management System",
    bn: "ডেটাবেজ ম্যানেজমেন্ট সিস্টেম",
  },
};
