export type Lang = "en" | "bn";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

export function bnToAsciiDigits(s: string): string {
  return s.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

export function toBnDigits(s: string): string {
  return s.replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

/** Detect whether the question is written mainly in Bangla or English. */
export function detectLang(text: string): Lang {
  const bn = (text.match(/[\u0980-\u09FF]/g) || []).length;
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  if (bn === 0) return "en";
  if (latin === 0) return "bn";
  return bn >= latin * 0.5 ? "bn" : "en";
}

/** Lowercase, NFC-normalise, convert Bangla digits, and strip punctuation. */
export function normalize(text: string): string {
  return bnToAsciiDigits(
    text
      .normalize("NFC")
      .toLowerCase()
      .replace(/[\u200c\u200d]/g, "")
      .replace(/[‘’]/g, "'")
  )
    .replace(/'s\b/g, "s")
    .replace(/[^a-z0-9\u0980-\u09ff]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const EN_STOP = new Set(
  (
    "what is are the a an of in on to for and or how why define explain difference between about tell me give write short note " +
    "uses use does do with by from can you please mean meaning called which when it its this that vs versus advantages " +
    "advantage disadvantages disadvantage types type kinds kind example examples briefly describe state list name any " +
    "i my we your our be was were has have had as at if so than then there their them these those who whom whose will would should"
  ).split(" ")
);

const BN_STOP = new Set(
  (
    "কী কি কাকে কত কয় কয়টি কয়টা কিভাবে কীভাবে কেন কোন কোনটি বলে বলা হয় হয় এর এবং ও তা তার এই এটি এটা সম্পর্কে লেখো লিখ লিখো " +
    "ব্যাখ্যা করো কর করুন পার্থক্য আলোচনা বর্ণনা দাও দেখাও ব্যবহার সুবিধা অসুবিধা প্রকার ধরন উদাহরণ সংক্ষেপে কাকে বল বলো বলুন " +
    "আমাকে আমার তুমি আপনি একটি একটা কোনো যে যা থেকে জন্য সাথে মধ্যে মাঝে কি? নাম"
  ).split(" ")
);

const BN_SUFFIXES = ["গুলোর", "গুলোকে", "গুলো", "গুলির", "গুলি", "দের", "ের", "কে", "তে", "টির", "টি", "টা", "রা", "র", "ে", "ও"];

export function stemEn(t: string): string {
  if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss") && !t.endsWith("us") && !t.endsWith("is")) return t.slice(0, -1);
  return t;
}

export function stemBn(t: string): string {
  for (const suf of BN_SUFFIXES) {
    if (t.endsWith(suf) && t.length - suf.length >= 2) return t.slice(0, -suf.length);
  }
  return t;
}

export function isBnToken(t: string): boolean {
  return /[\u0980-\u09ff]/.test(t);
}

export function stemToken(t: string): string {
  return isBnToken(t) ? stemBn(t) : stemEn(t);
}

/** Tokens with stopwords removed (for scoring). */
export function contentTokens(normalized: string): string[] {
  return normalized
    .split(" ")
    .filter((t) => t && !EN_STOP.has(t) && !BN_STOP.has(t))
    .map(stemToken)
    .filter((t) => t.length > 1 || /\d/.test(t) || t === "c");
}

/** All tokens, stemmed, joined — used for phrase matching. */
export function stemmedPhrase(normalized: string): string {
  return normalized
    .split(" ")
    .filter(Boolean)
    .map((t) => (isBnToken(t) ? t : stemEn(t)))
    .join(" ");
}
