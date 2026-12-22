import type { Entry } from "./types";

const r = String.raw;

export const ch3: Entry[] = [
  {
    id: "number-systems",
    chapter: 3,
    title: { en: "Number Systems (Binary, Octal, Decimal, Hexadecimal)", bn: "সংখ্যা পদ্ধতি (বাইনারি, অক্টাল, ডেসিমাল, হেক্সাডেসিমাল)" },
    keywords: ["number system", "number systems", "binary", "octal", "decimal", "hexadecimal", "base", "radix", "positional number system", "bit", "byte", "সংখ্যা পদ্ধতি", "সংখ্যাপদ্ধতি", "বাইনারি", "অক্টাল", "ডেসিমাল", "হেক্সাডেসিমাল", "দ্বিমিক", "অষ্টমিক", "দশমিক", "ষোড়শমিক", "ভিত্তি", "বেজ"],
    questions: ["What are the number systems?", "What is the binary number system?", "সংখ্যা পদ্ধতি কী?", "বাইনারি সংখ্যা পদ্ধতি কী?", "What is a bit and byte?"],
    en: r`A **number system** is a way of representing numbers using a set of symbols (digits). The number of digits is the **base (radix)**.

| System | Base | Digits |
|---|---|---|
| **Binary** | 2 | 0, 1 |
| **Octal** | 8 | 0–7 |
| **Decimal** | 10 | 0–9 |
| **Hexadecimal** | 16 | 0–9, A(10), B(11), C(12), D(13), E(14), F(15) |

Computers use **binary** because electronic circuits have two states: ON (1) and OFF (0).

**Bit** = one binary digit. **Byte** = 8 bits. **Nibble** = 4 bits. 1 KB = 1024 bytes.

**Positional value:** each digit's value = digit × (base)^position, e.g. 1011₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 11₁₀.

Ask me to *"convert 25 to binary"* and I will show the steps!`,
    bn: r`**সংখ্যা পদ্ধতি** হলো কিছু প্রতীক (অঙ্ক) ব্যবহার করে সংখ্যা প্রকাশের নিয়ম। অঙ্কের সংখ্যাকে বলে **ভিত্তি (base/radix)**।

| পদ্ধতি | ভিত্তি | অঙ্কসমূহ |
|---|---|---|
| **বাইনারি (দ্বিমিক)** | ২ | ০, ১ |
| **অক্টাল (অষ্টমিক)** | ৮ | ০–৭ |
| **ডেসিমাল (দশমিক)** | ১০ | ০–৯ |
| **হেক্সাডেসিমাল (ষোড়শমিক)** | ১৬ | ০–৯, A(১০), B(১১), C(১২), D(১৩), E(১৪), F(১৫) |

কম্পিউটার **বাইনারি** ব্যবহার করে, কারণ ইলেকট্রনিক সার্কিটের দুটি অবস্থা: ON (১) ও OFF (০)।

**বিট** = একটি বাইনারি অঙ্ক। **বাইট** = ৮ বিট। **নিবল** = ৪ বিট। ১ KB = ১০২৪ বাইট।

**স্থানীয় মান:** প্রতিটি অঙ্কের মান = অঙ্ক × (ভিত্তি)^অবস্থান, যেমন ১০১১₂ = ১×২³ + ০×২² + ১×২¹ + ১×২⁰ = ১১₁₀।

আমাকে লিখুন *"২৫ কে বাইনারিতে রূপান্তর করো"* — আমি ধাপে ধাপে দেখিয়ে দেব!`,
  },
  {
    id: "number-conversion",
    chapter: 3,
    title: { en: "Number System Conversion (methods and examples)", bn: "সংখ্যা পদ্ধতির রূপান্তর (পদ্ধতি ও উদাহরণ)" },
    keywords: ["conversion", "convert", "number conversion", "decimal to binary", "binary to decimal", "octal to binary", "hex to binary", "binary to octal", "binary to hex", "রূপান্তর", "সংখ্যা রূপান্তর", "দশমিক থেকে বাইনারি", "বাইনারি থেকে দশমিক", "বাইনারি থেকে অক্টাল", "বাইনারি থেকে হেক্সাডেসিমাল"],
    questions: ["How to convert decimal to binary?", "How to convert binary to decimal?", "How to convert binary to octal?", "দশমিক থেকে বাইনারিতে রূপান্তর করার নিয়ম কী?"],
    en: r`**Decimal → Binary (Octal, Hex):** divide repeatedly by the base and write the remainders from bottom to top.
Example: 25 ÷ 2 → remainders 1,0,0,1,1 → read upwards → **11001₂**

**Binary → Decimal:** multiply each bit by 2^position and add.
Example: 1101₂ = 8 + 4 + 0 + 1 = **13₁₀**

**Binary → Octal:** group bits in **threes** from the right.
Example: 101 110₂ = **56₈**

**Binary → Hexadecimal:** group bits in **fours** from the right.
Example: 1011 1110₂ = **BE₁₆**

**Octal/Hex → Binary:** replace each digit by its 3-bit (octal) or 4-bit (hex) binary equivalent.

**Decimal fraction → Binary:** multiply the fractional part by 2 repeatedly and take the integer parts top-down. Example: 0.625 → 0.101₂

*Tip: type "convert 255 to hexadecimal" and I'll calculate it with steps.*`,
    bn: r`**ডেসিমাল → বাইনারি (অক্টাল, হেক্স):** ভিত্তি দিয়ে বারবার ভাগ করে ভাগশেষগুলো নিচ থেকে ওপরে সাজিয়ে লিখুন।
উদাহরণ: ২৫ ÷ ২ → ভাগশেষ ১,০,০,১,১ → উল্টো দিক থেকে পড়লে **১১০০১₂**

**বাইনারি → ডেসিমাল:** প্রতিটি বিটকে ২^অবস্থান দিয়ে গুণ করে যোগ করুন।
উদাহরণ: ১১০১₂ = ৮ + ৪ + ০ + ১ = **১৩₁₀**

**বাইনারি → অক্টাল:** ডান দিক থেকে **তিন বিট করে** ভাগ করুন।
উদাহরণ: ১০১ ১১০₂ = **৫৬₈**

**বাইনারি → হেক্সাডেসিমাল:** ডান দিক থেকে **চার বিট করে** ভাগ করুন।
উদাহরণ: ১০১১ ১১১০₂ = **BE₁₆**

**অক্টাল/হেক্স → বাইনারি:** প্রতিটি অঙ্কের জায়গায় তার ৩-বিট (অক্টাল) বা ৪-বিট (হেক্স) বাইনারি মান বসান।

**দশমিক ভগ্নাংশ → বাইনারি:** ভগ্নাংশকে বারবার ২ দিয়ে গুণ করে পূর্ণসংখ্যা অংশগুলো ওপর থেকে নিচে লিখুন। উদাহরণ: ০.৬২৫ → ০.১০১₂

*টিপস: "convert 255 to hexadecimal" বা "২৫৫ কে হেক্সাডেসিমালে রূপান্তর করো" লিখলে আমি ধাপসহ হিসাব করে দেব।*`,
  },
  {
    id: "binary-arithmetic",
    chapter: 3,
    title: { en: "Binary Arithmetic and Complements (1's, 2's)", bn: "বাইনারি যোগ-বিয়োগ ও পরিপূরক (১-এর ও ২-এর)" },
    keywords: ["binary addition", "binary subtraction", "binary arithmetic", "1's complement", "2's complement", "ones complement", "twos complement", "complement", "signed number", "sign bit", "বাইনারি যোগ", "বাইনারি বিয়োগ", "বাইনারি যোগ বিয়োগ", "পরিপূরক", "১ এর পরিপূরক", "২ এর পরিপূরক", "১-এর পরিপূরক", "২-এর পরিপূরক", "সাইন বিট"],
    questions: ["What is 2's complement?", "How to do binary subtraction?", "২ এর পরিপূরক কী?", "বাইনারি যোগের নিয়ম কী?"],
    en: r`**Binary addition rules**
- 0 + 0 = 0
- 0 + 1 = 1
- 1 + 0 = 1
- 1 + 1 = 10 (sum 0, carry 1)
- 1 + 1 + 1 = 11 (sum 1, carry 1)

Example: 1011 + 0110 = **10001**

**1's complement:** invert every bit (0 → 1, 1 → 0). 1's complement of 10110 = **01001**.

**2's complement:** 1's complement + 1. 2's complement of 10110 = 01001 + 1 = **01010**.

**Subtraction using 2's complement (A − B):** take 2's complement of B and add to A. If there is a carry out of the last bit, discard it (the result is positive); if there is no carry, the result is negative and is in 2's complement form.

**Signed numbers:** the leftmost bit is the **sign bit** (0 = positive, 1 = negative).`,
    bn: r`**বাইনারি যোগের নিয়ম**
- ০ + ০ = ০
- ০ + ১ = ১
- ১ + ০ = ১
- ১ + ১ = ১০ (যোগফল ০, ক্যারি ১)
- ১ + ১ + ১ = ১১ (যোগফল ১, ক্যারি ১)

উদাহরণ: ১০১১ + ০১১০ = **১০০০১**

**১-এর পরিপূরক:** প্রতিটি বিট উল্টে দিন (০ → ১, ১ → ০)। ১০১১০ এর ১-এর পরিপূরক = **০১০০১**।

**২-এর পরিপূরক:** ১-এর পরিপূরক + ১। ১০১১০ এর ২-এর পরিপূরক = ০১০০১ + ১ = **০১০১০**।

**২-এর পরিপূরকে বিয়োগ (A − B):** B-এর ২-এর পরিপূরক নিয়ে A-এর সাথে যোগ করুন। শেষ বিট থেকে ক্যারি এলে তা বাদ দিন (ফল ধনাত্মক); ক্যারি না এলে ফল ঋণাত্মক এবং তা ২-এর পরিপূরক আকারে থাকে।

**চিহ্নযুক্ত সংখ্যা:** একদম বামের বিটটি **সাইন বিট** (০ = ধনাত্মক, ১ = ঋণাত্মক)।`,
  },
  {
    id: "codes",
    chapter: 3,
    title: { en: "Codes: BCD, ASCII, Unicode, EBCDIC, Gray code", bn: "কোড: BCD, ASCII, Unicode, EBCDIC, গ্রে কোড" },
    keywords: ["bcd", "ascii", "unicode", "ebcdic", "gray code", "grey code", "alphanumeric code", "code", "encoding", "utf-8", "বিসিডি", "আসকি", "ইউনিকোড", "ইবিসিডিআইসি", "গ্রে কোড", "কোড", "অক্ষরভিত্তিক কোড", "অ্যালফানিউমেরিক কোড"],
    questions: ["What is ASCII?", "What is Unicode?", "What is BCD code?", "আসকি কোড কী?", "ইউনিকোড কী?", "বিসিডি কোড কী?"],
    en: r`**BCD (Binary Coded Decimal):** each decimal digit is written by its own 4-bit binary. Example: 25₁₀ = **0010 0101** (BCD).

**ASCII (American Standard Code for Information Interchange):** 7-bit code (8-bit in extended), 128 characters (256 extended). Examples: 'A' = 65 (1000001), 'a' = 97, '0' = 48.

**EBCDIC:** 8-bit code (256 characters) developed by IBM for mainframes.

**Unicode:** a universal code that gives every character of every language a unique number (16/32-bit; UTF-8, UTF-16, UTF-32). It supports **Bangla** and emojis. Bangla characters live in the Unicode Bengali block (U+0980–U+09FF).

**Gray code:** a code in which only **one bit changes** between consecutive values (000, 001, 011, 010, 110, ...). It is a non-weighted, unit-distance code used in rotary encoders to reduce errors.`,
    bn: r`**BCD (বাইনারি কোডেড ডেসিমাল):** প্রতিটি দশমিক অঙ্ককে আলাদাভাবে ৪-বিট বাইনারিতে লেখা হয়। উদাহরণ: ২৫₁₀ = **০০১০ ০১০১** (BCD)।

**ASCII (আসকি):** ৭-বিটের কোড (এক্সটেন্ডেডে ৮-বিট), ১২৮টি অক্ষর (এক্সটেন্ডেডে ২৫৬)। উদাহরণ: 'A' = ৬৫ (১০০০০০১), 'a' = ৯৭, '0' = ৪৮।

**EBCDIC:** IBM-এর তৈরি ৮-বিটের কোড (২৫৬ অক্ষর), মেইনফ্রেম কম্পিউটারে ব্যবহৃত।

**ইউনিকোড (Unicode):** সার্বজনীন কোড, যা সব ভাষার প্রতিটি অক্ষরকে অনন্য সংখ্যা দেয় (১৬/৩২-বিট; UTF-8, UTF-16, UTF-32)। এটি **বাংলা** ও ইমোজি সমর্থন করে। বাংলার জন্য ইউনিকোডে নির্দিষ্ট ব্লক আছে (U+0980–U+09FF)।

**গ্রে কোড:** এমন কোড যেখানে পরপর দুটি মানের মধ্যে **কেবল একটি বিট** পরিবর্তিত হয় (০০০, ০০১, ০১১, ০১০, ১১০, ...)। এটি ওজনবিহীন ও ইউনিট-ডিসট্যান্স কোড; ত্রুটি কমাতে রোটারি এনকোডারে ব্যবহৃত।`,
  },
  {
    id: "boolean-algebra",
    chapter: 3,
    title: { en: "Boolean Algebra, Laws and De Morgan's Theorem", bn: "বুলিয়ান অ্যালজেবরা, সূত্র ও ডি-মরগানের উপপাদ্য" },
    keywords: ["boolean algebra", "boolean", "de morgan", "demorgan", "de morgan's theorem", "boolean law", "duality", "boolean expression", "বুলিয়ান অ্যালজেবরা", "বুলিয়ান", "ডি মরগান", "ডি-মরগান", "ডিমরগান", "বুলিয়ান সূত্র", "দ্বৈত"],
    questions: ["What is Boolean algebra?", "State De Morgan's theorem", "বুলিয়ান অ্যালজেবরা কী?", "ডি-মরগানের উপপাদ্য কী?"],
    en: r`**Boolean algebra** (George Boole, 1854) is the algebra of logic with variables that can only be **0 (false)** or **1 (true)**. It is the mathematical base of digital circuits.

**Basic laws**
- Identity: A + 0 = A, A · 1 = A
- Null: A + 1 = 1, A · 0 = 0
- Idempotent: A + A = A, A · A = A
- Complement: A + A' = 1, A · A' = 0
- Double negation: (A')' = A
- Commutative: A + B = B + A
- Distributive: A(B + C) = AB + AC
- Absorption: A + AB = A

**De Morgan's theorems**
1. (A · B)' = A' + B'  → NAND = bubbled OR
2. (A + B)' = A' · B'  → NOR = bubbled AND

**Principle of duality:** swapping AND ↔ OR and 0 ↔ 1 in a true identity gives another true identity.`,
    bn: r`**বুলিয়ান অ্যালজেবরা** (জর্জ বুল, ১৮৫৪) হলো যুক্তির অ্যালজেবরা, যেখানে চলক শুধু **০ (মিথ্যা)** বা **১ (সত্য)** হতে পারে। ডিজিটাল সার্কিটের গাণিতিক ভিত্তি এটি।

**মৌলিক সূত্র**
- অভেদ: A + 0 = A, A · 1 = A
- নাল: A + 1 = 1, A · 0 = 0
- আইডেমপোটেন্ট: A + A = A, A · A = A
- পরিপূরক: A + A' = 1, A · A' = 0
- দ্বিনিষেধ: (A')' = A
- বিনিময়: A + B = B + A
- বণ্টন: A(B + C) = AB + AC
- শোষণ: A + AB = A

**ডি-মরগানের উপপাদ্য**
১. (A · B)' = A' + B'  → NAND = উল্টানো OR
২. (A + B)' = A' · B'  → NOR = উল্টানো AND

**দ্বৈত নীতি:** কোনো সত্য অভেদে AND ↔ OR এবং ০ ↔ ১ বদলালে আরেকটি সত্য অভেদ পাওয়া যায়।`,
  },
  {
    id: "logic-gates",
    chapter: 3,
    title: { en: "Basic Logic Gates (AND, OR, NOT) and Truth Tables", bn: "মৌলিক লজিক গেট (AND, OR, NOT) ও truth table" },
    keywords: ["logic gate", "logic gates", "and gate", "or gate", "not gate", "inverter", "truth table", "gate", "লজিক গেট", "এন্ড গেট", "অর গেট", "নট গেট", "ট্রুথ টেবিল", "সত্যক সারণি", "গেট", "লজিক সার্কিট"],
    questions: ["What are logic gates?", "Truth table of AND gate", "What is an OR gate?", "লজিক গেট কী?", "AND গেটের ট্রুথ টেবিল"],
    en: r`A **logic gate** is a digital circuit with one or more inputs and one output that performs a basic logical operation. A **truth table** lists the output for all input combinations.

**AND gate** — output is 1 only when **all** inputs are 1. Expression: Y = A · B

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

**OR gate** — output is 1 when **any** input is 1. Y = A + B

| A | B | Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

**NOT gate (inverter)** — output is the opposite of input. Y = A'

| A | Y |
|---|---|
| 0 | 1 |
| 1 | 0 |

For *n* inputs, a truth table has **2ⁿ** rows.`,
    bn: r`**লজিক গেট** হলো এক বা একাধিক ইনপুট ও একটি আউটপুটযুক্ত ডিজিটাল সার্কিট, যা মৌলিক যৌক্তিক কাজ করে। **ট্রুথ টেবিলে** ইনপুটের সব সম্ভাব্য সমাবেশের আউটপুট দেখানো হয়।

**AND গেট** — **সব** ইনপুট ১ হলেই আউটপুট ১। Y = A · B

| A | B | Y |
|---|---|---|
| ০ | ০ | ০ |
| ০ | ১ | ০ |
| ১ | ০ | ০ |
| ১ | ১ | ১ |

**OR গেট** — **যেকোনো** একটি ইনপুট ১ হলে আউটপুট ১। Y = A + B

| A | B | Y |
|---|---|---|
| ০ | ০ | ০ |
| ০ | ১ | ১ |
| ১ | ০ | ১ |
| ১ | ১ | ১ |

**NOT গেট (ইনভার্টার)** — আউটপুট ইনপুটের বিপরীত। Y = A'

| A | Y |
|---|---|
| ০ | ১ |
| ১ | ০ |

*n* সংখ্যক ইনপুটের জন্য ট্রুথ টেবিলে **২ⁿ** সংখ্যক সারি থাকে।`,
  },
  {
    id: "universal-gates",
    chapter: 3,
    title: { en: "Universal Gates (NAND, NOR) and XOR / XNOR", bn: "ইউনিভার্সাল গেট (NAND, NOR) এবং XOR / XNOR" },
    keywords: ["nand", "nor", "xor", "xnor", "universal gate", "universal gates", "exclusive or", "exclusive-or", "ন্যান্ড", "নর", "এক্সওর", "এক্সনর", "ইউনিভার্সাল গেট", "সার্বজনীন গেট", "নর গেট", "ন্যান্ড গেট"],
    questions: ["Why NAND and NOR are universal gates?", "Truth table of XOR gate", "ইউনিভার্সাল গেট কী?", "XOR গেট কী?", "NAND গেটের ট্রুথ টেবিল"],
    en: r`**NAND** (NOT-AND): Y = (A · B)'  **NOR** (NOT-OR): Y = (A + B)'

| A | B | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |

**Universal gates:** NAND and NOR are called universal gates because **any** logic function (AND, OR, NOT, etc.) can be built using only NAND gates or only NOR gates.

**XOR (exclusive-OR):** output is 1 when the inputs are **different**. Y = A'B + AB' = A ⊕ B. Used in adders and parity checkers.

**XNOR:** output is 1 when the inputs are **same** (the complement of XOR). Y = AB + A'B'.`,
    bn: r`**NAND** (NOT-AND): Y = (A · B)'  **NOR** (NOT-OR): Y = (A + B)'

| A | B | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|
| ০ | ০ | ১ | ১ | ০ | ১ |
| ০ | ১ | ১ | ০ | ১ | ০ |
| ১ | ০ | ১ | ০ | ১ | ০ |
| ১ | ১ | ০ | ০ | ০ | ১ |

**ইউনিভার্সাল গেট:** NAND ও NOR-কে সার্বজনীন (ইউনিভার্সাল) গেট বলে, কারণ শুধু NAND বা শুধু NOR গেট দিয়েই **যেকোনো** লজিক ফাংশন (AND, OR, NOT ইত্যাদি) তৈরি করা যায়।

**XOR (এক্সক্লুসিভ-OR):** ইনপুট দুটি **ভিন্ন** হলে আউটপুট ১। Y = A'B + AB' = A ⊕ B। অ্যাডার ও প্যারিটি চেকারে ব্যবহৃত।

**XNOR:** ইনপুট দুটি **একই** হলে আউটপুট ১ (XOR-এর পরিপূরক)। Y = AB + A'B'।`,
  },
  {
    id: "adders",
    chapter: 3,
    title: { en: "Half Adder and Full Adder", bn: "হাফ অ্যাডার ও ফুল অ্যাডার" },
    keywords: ["half adder", "full adder", "adder", "binary adder", "sum and carry", "হাফ অ্যাডার", "ফুল অ্যাডার", "অ্যাডার", "যোগকারী বর্তনী", "অর্ধযোজক", "পূর্ণযোজক"],
    questions: ["What is a half adder?", "What is a full adder?", "হাফ অ্যাডার কী?", "ফুল অ্যাডার কী?", "Difference between half adder and full adder"],
    en: r`An **adder** is a combinational circuit that adds binary numbers.

**Half adder:** adds **two bits** (A, B) and gives **Sum** and **Carry**. Built with 1 XOR gate + 1 AND gate.
- Sum = A ⊕ B
- Carry = A · B

| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

**Full adder:** adds **three bits** (A, B and carry-in Cin) and gives Sum and Carry-out.
- Sum = A ⊕ B ⊕ Cin
- Cout = AB + (A ⊕ B)·Cin

A full adder can be built from **two half adders + one OR gate**.

**Difference:** a half adder cannot accept a carry from a previous stage; a full adder can.`,
    bn: r`**অ্যাডার** হলো একটি কম্বিনেশনাল সার্কিট, যা বাইনারি সংখ্যা যোগ করে।

**হাফ অ্যাডার:** **দুটি বিট** (A, B) যোগ করে **Sum** ও **Carry** দেয়। ১টি XOR ও ১টি AND গেট দিয়ে তৈরি।
- Sum = A ⊕ B
- Carry = A · B

| A | B | Sum | Carry |
|---|---|---|---|
| ০ | ০ | ০ | ০ |
| ০ | ১ | ১ | ০ |
| ১ | ০ | ১ | ০ |
| ১ | ১ | ০ | ১ |

**ফুল অ্যাডার:** **তিনটি বিট** (A, B ও আগের ধাপের ক্যারি Cin) যোগ করে Sum ও Carry-out দেয়।
- Sum = A ⊕ B ⊕ Cin
- Cout = AB + (A ⊕ B)·Cin

একটি ফুল অ্যাডার **দুটি হাফ অ্যাডার + একটি OR গেট** দিয়ে তৈরি করা যায়।

**পার্থক্য:** হাফ অ্যাডার আগের ধাপের ক্যারি নিতে পারে না; ফুল অ্যাডার পারে।`,
  },
  {
    id: "encoder-decoder",
    chapter: 3,
    title: { en: "Encoder and Decoder", bn: "এনকোডার ও ডিকোডার" },
    keywords: ["encoder", "decoder", "encoding", "decoding", "binary decoder", "octal to binary encoder", "এনকোডার", "ডিকোডার", "কোড রূপান্তর"],
    questions: ["What is an encoder?", "What is a decoder?", "এনকোডার কী?", "ডিকোডার কী?", "Difference between encoder and decoder"],
    en: r`**Encoder:** a combinational circuit that converts **2ⁿ input lines into n output lines** (a coded binary output). Only one input is active at a time.
Example: **Octal-to-binary encoder** — 8 inputs (D0–D7), 3 outputs (A, B, C).
- A = D4 + D5 + D6 + D7
- B = D2 + D3 + D6 + D7
- C = D1 + D3 + D5 + D7

**Decoder:** the reverse — converts **n input lines into up to 2ⁿ output lines**; exactly one output is active for each input code.
Example: **3-to-8 decoder**, **2-to-4 decoder** (uses AND gates and inverters). Used in memory address selection and 7-segment displays.

**Summary:** Encoder: many → few lines; Decoder: few → many lines.`,
    bn: r`**এনকোডার:** এমন কম্বিনেশনাল সার্কিট, যা **২ⁿ সংখ্যক ইনপুট লাইনকে n সংখ্যক আউটপুট লাইনে** (কোডেড বাইনারি আউটপুট) রূপান্তর করে। একসময়ে কেবল একটি ইনপুট সক্রিয় থাকে।
উদাহরণ: **অক্টাল-টু-বাইনারি এনকোডার** — ৮টি ইনপুট (D0–D7), ৩টি আউটপুট (A, B, C)।
- A = D4 + D5 + D6 + D7
- B = D2 + D3 + D6 + D7
- C = D1 + D3 + D5 + D7

**ডিকোডার:** এর বিপরীত — **n সংখ্যক ইনপুট লাইনকে সর্বোচ্চ ২ⁿ সংখ্যক আউটপুট লাইনে** রূপান্তর করে; প্রতিটি ইনপুট কোডের জন্য ঠিক একটি আউটপুট সক্রিয় হয়।
উদাহরণ: **৩-টু-৮ ডিকোডার**, **২-টু-৪ ডিকোডার** (AND গেট ও ইনভার্টার দিয়ে তৈরি)। মেমোরি অ্যাড্রেস নির্বাচন ও ৭-সেগমেন্ট ডিসপ্লেতে ব্যবহৃত।

**সারাংশ:** এনকোডার: বেশি → কম লাইন; ডিকোডার: কম → বেশি লাইন।`,
  },
  {
    id: "mux-demux",
    chapter: 3,
    title: { en: "Multiplexer and Demultiplexer", bn: "মাল্টিপ্লেক্সার ও ডিমাল্টিপ্লেক্সার" },
    keywords: ["multiplexer", "demultiplexer", "mux", "demux", "data selector", "মাল্টিপ্লেক্সার", "ডিমাল্টিপ্লেক্সার", "মাক্স", "ডিমাক্স", "মাল্টিপ্লেক্সার", "ডেটা সিলেক্টর"],
    questions: ["What is a multiplexer?", "What is a demultiplexer?", "মাল্টিপ্লেক্সার কী?", "ডিমাল্টিপ্লেক্সার কী?"],
    en: r`**Multiplexer (MUX):** a circuit that selects **one of many input lines** and sends it to a **single output line**, using select lines. It is called a **data selector** ("many to one").
- 2ⁿ inputs, n select lines, 1 output
- Example: 4-to-1 MUX has 4 inputs, 2 select lines, 1 output; 8-to-1 MUX has 3 select lines.

**Demultiplexer (DEMUX):** takes **one input** and distributes it to **one of many outputs**, selected by select lines ("one to many"). It is called a **data distributor**.
- 1 input, n select lines, 2ⁿ outputs

**Uses:** data routing, communication systems (sharing one channel by many signals), parallel-to-serial conversion.`,
    bn: r`**মাল্টিপ্লেক্সার (MUX):** এমন সার্কিট, যা সিলেক্ট লাইনের সাহায্যে **অনেকগুলো ইনপুট লাইনের একটিকে বেছে** **একটিমাত্র আউটপুট লাইনে** পাঠায়। একে **ডেটা সিলেক্টর** ("অনেক থেকে এক") বলে।
- ২ⁿ ইনপুট, n সিলেক্ট লাইন, ১ আউটপুট
- উদাহরণ: ৪-টু-১ MUX-এ ৪টি ইনপুট, ২টি সিলেক্ট লাইন, ১টি আউটপুট; ৮-টু-১ MUX-এ ৩টি সিলেক্ট লাইন।

**ডিমাল্টিপ্লেক্সার (DEMUX):** **একটি ইনপুট** নিয়ে সিলেক্ট লাইনের নির্বাচন অনুযায়ী তা **অনেক আউটপুটের একটিতে** পাঠায় ("এক থেকে অনেক")। একে **ডেটা ডিস্ট্রিবিউটর** বলে।
- ১ ইনপুট, n সিলেক্ট লাইন, ২ⁿ আউটপুট

**ব্যবহার:** ডেটা রাউটিং, যোগাযোগ ব্যবস্থায় একটি চ্যানেলে একাধিক সিগন্যাল পাঠানো, প্যারালাল-টু-সিরিয়াল রূপান্তর।`,
  },
  {
    id: "flip-flop",
    chapter: 3,
    title: { en: "Flip-flop (SR, JK, D, T)", bn: "ফ্লিপ-ফ্লপ (SR, JK, D, T)" },
    keywords: ["flip flop", "flip-flop", "flipflop", "sr flip flop", "jk flip flop", "d flip flop", "t flip flop", "latch", "sequential circuit", "memory element", "ফ্লিপ ফ্লপ", "ফ্লিপ-ফ্লপ", "ফ্লিপফ্লপ", "ল্যাচ", "সিকুয়েন্সিয়াল সার্কিট"],
    questions: ["What is a flip-flop?", "Explain SR flip-flop", "ফ্লিপ-ফ্লপ কী?", "JK ফ্লিপ-ফ্লপ কী?"],
    en: r`A **flip-flop** is a **1-bit memory element** (bistable circuit) with two stable states (0 and 1). It is the basic building block of sequential circuits, registers and counters. Its output depends on the present input **and** the previous state.

**Types**
- **SR flip-flop:** inputs Set and Reset. S=1,R=0 → Q=1; S=0,R=1 → Q=0; S=R=0 → no change; **S=R=1 is invalid**.
- **JK flip-flop:** like SR but J=K=1 **toggles** the output; no invalid state.
- **D flip-flop (data/delay):** output Q follows input D at the clock edge. Used for data storage.
- **T flip-flop (toggle):** T=1 toggles output, T=0 holds. Used in counters.

**Latch vs flip-flop:** a latch is level-triggered; a flip-flop is **clock edge-triggered**.`,
    bn: r`**ফ্লিপ-ফ্লপ** হলো **১-বিট মেমোরি উপাদান** (বাইস্টেবল সার্কিট), যার দুটি স্থিতিশীল অবস্থা (০ ও ১)। এটি সিকুয়েন্সিয়াল সার্কিট, রেজিস্টার ও কাউন্টারের মূল গাঁথুনি। এর আউটপুট বর্তমান ইনপুট **এবং** আগের অবস্থার ওপর নির্ভর করে।

**প্রকারভেদ**
- **SR ফ্লিপ-ফ্লপ:** Set ও Reset ইনপুট। S=1,R=0 → Q=1; S=0,R=1 → Q=0; S=R=0 → অপরিবর্তিত; **S=R=1 অবৈধ**।
- **JK ফ্লিপ-ফ্লপ:** SR-এর মতো, তবে J=K=1 হলে আউটপুট **টগল** করে; কোনো অবৈধ অবস্থা নেই।
- **D ফ্লিপ-ফ্লপ (ডেটা/ডিলে):** ক্লক এজে আউটপুট Q ইনপুট D-কে অনুসরণ করে। ডেটা সংরক্ষণে ব্যবহৃত।
- **T ফ্লিপ-ফ্লপ (টগল):** T=1 হলে আউটপুট টগল করে, T=0 হলে অপরিবর্তিত থাকে। কাউন্টারে ব্যবহৃত।

**ল্যাচ বনাম ফ্লিপ-ফ্লপ:** ল্যাচ লেভেল-ট্রিগারড; ফ্লিপ-ফ্লপ **ক্লক এজ-ট্রিগারড**।`,
  },
  {
    id: "register-counter",
    chapter: 3,
    title: { en: "Register and Counter", bn: "রেজিস্টার ও কাউন্টার" },
    keywords: ["register", "shift register", "counter", "ripple counter", "synchronous counter", "asynchronous counter", "up counter", "down counter", "রেজিস্টার", "শিফট রেজিস্টার", "কাউন্টার", "রিপল কাউন্টার", "সিনক্রোনাস", "অ্যাসিনক্রোনাস"],
    questions: ["What is a register?", "What is a counter?", "রেজিস্টার কী?", "কাউন্টার কী?", "Types of counter"],
    en: r`**Register:** a group of flip-flops used to **store several bits** of binary data (n flip-flops store n bits). It is a fast, temporary storage inside the CPU.
- **Shift register:** moves stored bits left or right with each clock pulse. Types by data flow: SISO, SIPO, PISO, PIPO.

**Counter:** a sequential circuit made of flip-flops that **counts clock pulses** and goes through a fixed sequence of states.
- **Asynchronous (ripple) counter:** flip-flops are triggered one after another — simple but slower.
- **Synchronous counter:** all flip-flops share the same clock — faster.
- An n-bit counter counts up to **2ⁿ states** (modulus 2ⁿ). Also classified as up, down and up-down counters.

**Uses:** digital clocks, frequency measurement, timers, address generation.`,
    bn: r`**রেজিস্টার:** একগুচ্ছ ফ্লিপ-ফ্লপ, যা **কয়েক বিট বাইনারি ডেটা সংরক্ষণ** করে (n টি ফ্লিপ-ফ্লপ n বিট রাখে)। এটি CPU-র ভেতরের দ্রুতগতির অস্থায়ী স্টোরেজ।
- **শিফট রেজিস্টার:** প্রতিটি ক্লক পালসে সংরক্ষিত বিটগুলোকে বামে বা ডানে সরায়। ডেটা প্রবাহ অনুযায়ী প্রকার: SISO, SIPO, PISO, PIPO।

**কাউন্টার:** ফ্লিপ-ফ্লপ দিয়ে তৈরি সিকুয়েন্সিয়াল সার্কিট, যা **ক্লক পালস গণনা করে** এবং নির্দিষ্ট ক্রমে অবস্থা পরিবর্তন করে।
- **অ্যাসিনক্রোনাস (রিপল) কাউন্টার:** ফ্লিপ-ফ্লপগুলো একটির পর একটি ট্রিগার হয় — সহজ কিন্তু ধীর।
- **সিনক্রোনাস কাউন্টার:** সব ফ্লিপ-ফ্লপ একই ক্লক পায় — দ্রুততর।
- n-বিট কাউন্টার সর্বোচ্চ **২ⁿ টি অবস্থা** গণনা করে। আপ, ডাউন ও আপ-ডাউন কাউন্টারেও ভাগ করা যায়।

**ব্যবহার:** ডিজিটাল ঘড়ি, ফ্রিকোয়েন্সি পরিমাপ, টাইমার, অ্যাড্রেস জেনারেশন।`,
  },
];
