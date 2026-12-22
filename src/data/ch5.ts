import type { Entry } from "./types";

const r = String.raw;

export const ch5: Entry[] = [
  {
    id: "programming-language",
    chapter: 5,
    title: { en: "Programming Language and its Generations", bn: "প্রোগ্রামিং ভাষা ও এর প্রজন্ম" },
    keywords: ["programming language", "program", "machine language", "assembly language", "high level language", "low level language", "generation of language", "4gl", "source code", "object code", "প্রোগ্রামিং ভাষা", "প্রোগ্রাম", "মেশিন ভাষা", "অ্যাসেম্বলি ভাষা", "উচ্চস্তরের ভাষা", "নিম্নস্তরের ভাষা", "সোর্স কোড", "অবজেক্ট কোড"],
    questions: ["What is a programming language?", "What are the generations of programming languages?", "প্রোগ্রামিং ভাষা কী?", "উচ্চস্তরের ভাষা ও নিম্নস্তরের ভাষার পার্থক্য কী?"],
    en: r`A **program** is a set of instructions that tells a computer what to do. A **programming language** is the language used to write programs.

**Generations**
1. **1st generation – Machine language:** only 0s and 1s; the only language the CPU directly understands; fast but hard to write.
2. **2nd generation – Assembly language:** uses mnemonics (ADD, MOV); needs an *assembler*.
3. **3rd generation – High-level languages:** English-like, machine-independent: C, C++, Java, Python, Pascal, BASIC.
4. **4th generation (4GL):** very high-level, problem-oriented, e.g. SQL, report generators.
5. **5th generation:** AI / constraint-based, e.g. Prolog, Mercury.

**Low-level** = machine + assembly (hardware-dependent). **High-level** = easy to learn, portable, needs a translator.

**Source code** = program written by the programmer; **object code** = machine code produced by the translator.`,
    bn: r`**প্রোগ্রাম** হলো নির্দেশের সমষ্টি, যা কম্পিউটারকে কী করতে হবে তা বলে দেয়। প্রোগ্রাম লেখার ভাষাকে **প্রোগ্রামিং ভাষা** বলে।

**প্রজন্ম**
১. **প্রথম প্রজন্ম – মেশিন ভাষা:** শুধু ০ ও ১; CPU সরাসরি শুধু এই ভাষাই বোঝে; দ্রুত কিন্তু লেখা কঠিন।
২. **দ্বিতীয় প্রজন্ম – অ্যাসেম্বলি ভাষা:** নেমোনিক (ADD, MOV) ব্যবহার করে; *অ্যাসেম্বলার* লাগে।
৩. **তৃতীয় প্রজন্ম – উচ্চস্তরের ভাষা:** ইংরেজির মতো, মেশিন-নিরপেক্ষ: C, C++, Java, Python, Pascal, BASIC।
৪. **চতুর্থ প্রজন্ম (4GL):** খুব উচ্চস্তরের, সমস্যাভিত্তিক, যেমন SQL, রিপোর্ট জেনারেটর।
৫. **পঞ্চম প্রজন্ম:** AI/কনস্ট্রেইন্ট-ভিত্তিক, যেমন Prolog।

**নিম্নস্তরের** = মেশিন + অ্যাসেম্বলি (হার্ডওয়্যার-নির্ভর)। **উচ্চস্তরের** = শেখা সহজ, বহনযোগ্য, অনুবাদক লাগে।

**সোর্স কোড** = প্রোগ্রামারের লেখা প্রোগ্রাম; **অবজেক্ট কোড** = অনুবাদকের তৈরি মেশিন কোড।`,
  },
  {
    id: "translators",
    chapter: 5,
    title: { en: "Compiler, Interpreter and Assembler", bn: "কম্পাইলার, ইন্টারপ্রেটার ও অ্যাসেম্বলার" },
    keywords: ["compiler", "interpreter", "assembler", "translator", "language translator", "compile", "কম্পাইলার", "ইন্টারপ্রেটার", "অ্যাসেম্বলার", "অনুবাদক", "ট্রান্সলেটর", "অনুবাদক প্রোগ্রাম"],
    questions: ["What is a compiler?", "Difference between compiler and interpreter", "কম্পাইলার কী?", "কম্পাইলার ও ইন্টারপ্রেটারের পার্থক্য"],
    en: r`A **language translator** converts a program written in one language into machine language. Three types:

- **Assembler:** translates **assembly language** into machine code.
- **Compiler:** translates the **entire high-level program** at once into machine code, then runs it. Reports all errors after compilation. Examples: C, C++.
- **Interpreter:** translates and executes **line by line**; stops at the first error. Examples: Python, JavaScript, BASIC.

| Compiler | Interpreter |
|---|---|
| Whole program at once | One line at a time |
| Faster execution | Slower execution |
| Creates object file (.exe) | No object file |
| Shows all errors together | Shows one error at a time |
| Needs more memory | Needs less memory |`,
    bn: r`**ভাষা অনুবাদক** এক ভাষায় লেখা প্রোগ্রামকে মেশিন ভাষায় রূপান্তর করে। তিন ধরন:

- **অ্যাসেম্বলার:** **অ্যাসেম্বলি ভাষাকে** মেশিন কোডে অনুবাদ করে।
- **কম্পাইলার:** **পুরো উচ্চস্তরের প্রোগ্রামটি একসাথে** মেশিন কোডে অনুবাদ করে, তারপর চালায়। কম্পাইলের পর সব ত্রুটি দেখায়। উদাহরণ: C, C++।
- **ইন্টারপ্রেটার:** **লাইন বাই লাইন** অনুবাদ ও কার্যকর করে; প্রথম ত্রুটিতেই থামে। উদাহরণ: Python, JavaScript, BASIC।

| কম্পাইলার | ইন্টারপ্রেটার |
|---|---|
| পুরো প্রোগ্রাম একসাথে | একবারে একটি লাইন |
| কার্যকরের গতি বেশি | কার্যকরের গতি কম |
| অবজেক্ট ফাইল (.exe) তৈরি করে | অবজেক্ট ফাইল তৈরি করে না |
| সব ত্রুটি একসাথে দেখায় | একবারে একটি ত্রুটি দেখায় |
| বেশি মেমোরি লাগে | কম মেমোরি লাগে |`,
  },
  {
    id: "algorithm-flowchart",
    chapter: 5,
    title: { en: "Algorithm and Flowchart", bn: "অ্যালগরিদম ও ফ্লোচার্ট" },
    keywords: ["algorithm", "flowchart", "flow chart", "pseudocode", "pseudo code", "problem solving", "flowchart symbol", "অ্যালগরিদম", "অ্যালগরিদম", "ফ্লোচার্ট", "ফ্লো চার্ট", "সুডোকোড", "সমস্যা সমাধান"],
    questions: ["What is an algorithm?", "What is a flowchart?", "অ্যালগরিদম কী?", "ফ্লোচার্ট কী?", "flowchart symbols"],
    en: r`**Algorithm:** a finite, step-by-step set of instructions to solve a problem. Properties: input, output, definiteness, finiteness, effectiveness.

**Example – largest of two numbers**
1. Start
2. Read A, B
3. If A > B then print A, else print B
4. Stop

**Flowchart:** the graphical representation of an algorithm using symbols.

| Symbol | Meaning |
|---|---|
| Oval | Start / Stop (terminator) |
| Parallelogram | Input / Output |
| Rectangle | Process / calculation |
| Diamond | Decision (yes/no) |
| Arrow | Flow direction |
| Circle | Connector |

**Pseudocode:** an informal, English-like description of the algorithm.`,
    bn: r`**অ্যালগরিদম:** কোনো সমস্যা সমাধানের সসীম, ধাপে ধাপে নির্দেশের সমষ্টি। বৈশিষ্ট্য: ইনপুট, আউটপুট, নির্দিষ্টতা, সসীমতা, কার্যকারিতা।

**উদাহরণ – দুটি সংখ্যার মধ্যে বড়টি নির্ণয়**
১. শুরু
২. A, B ইনপুট নাও
৩. যদি A > B হয় তবে A ছাপাও, নতুবা B ছাপাও
৪. শেষ

**ফ্লোচার্ট:** চিহ্নের সাহায্যে অ্যালগরিদমের চিত্ররূপ।

| চিহ্ন | অর্থ |
|---|---|
| ডিম্বাকৃতি (Oval) | শুরু / শেষ |
| সামান্তরিক | ইনপুট / আউটপুট |
| আয়তক্ষেত্র | প্রক্রিয়া / গণনা |
| রম্বস (হীরক) | সিদ্ধান্ত (হ্যাঁ/না) |
| তীর | প্রবাহের দিক |
| বৃত্ত | সংযোগকারী |

**সুডোকোড:** অ্যালগরিদমের অনানুষ্ঠানিক, ইংরেজির মতো বিবরণ।`,
  },
  {
    id: "c-structure",
    chapter: 5,
    title: { en: "Structure of a C Program (Hello World)", bn: "C প্রোগ্রামের কাঠামো (Hello World)" },
    keywords: ["c program", "c language", "c programming", "structure of c", "hello world", "main function", "header file", "stdio.h", "#include", "comment", "সি প্রোগ্রাম", "সি ভাষা", "সি প্রোগ্রামিং", "সি প্রোগ্রামের কাঠামো", "হ্যালো ওয়ার্ল্ড", "হেডার ফাইল", "মেইন ফাংশন", "কমেন্ট"],
    questions: ["What is the structure of a C program?", "Write a Hello World program in C", "সি প্রোগ্রামের কাঠামো কী?", "C ভাষায় Hello World প্রোগ্রাম লিখো", "C language কী?"],
    en: r`**C** is a general-purpose, high-level, structured programming language developed by **Dennis Ritchie** at Bell Labs in **1972**. It is the base of C++, Java and many languages.

**Hello World program**
~~~c
#include <stdio.h>

int main()
{
    printf("Hello, World!\n");
    return 0;
}
~~~

**Parts**
- \`#include <stdio.h>\` – header file (gives printf/scanf)
- \`main()\` – the program starts executing here
- \`{ }\` – block of the function
- \`printf()\` – prints output; \`\n\` = new line
- \`return 0;\` – successful termination
- Every statement ends with a **semicolon ( ; )**
- Comments: \`// single line\` and \`/* multi line */\`

C is **case-sensitive**: \`main\` and \`Main\` are different.`,
    bn: r`**C** একটি সাধারণ উদ্দেশ্যের, উচ্চস্তরের, স্ট্রাকচার্ড প্রোগ্রামিং ভাষা, যা **ডেনিস রিচি** ১৯৭২ সালে বেল ল্যাবসে তৈরি করেন। C++, Java-সহ অনেক ভাষার ভিত্তি এটি।

**Hello World প্রোগ্রাম**
~~~c
#include <stdio.h>

int main()
{
    printf("Hello, World!\n");
    return 0;
}
~~~

**অংশসমূহ**
- \`#include <stdio.h>\` – হেডার ফাইল (printf/scanf দেয়)
- \`main()\` – প্রোগ্রাম এখান থেকে কার্যকর শুরু হয়
- \`{ }\` – ফাংশনের ব্লক
- \`printf()\` – আউটপুট ছাপায়; \`\n\` = নতুন লাইন
- \`return 0;\` – সফলভাবে শেষ
- প্রতিটি স্টেটমেন্ট **সেমিকোলন ( ; )** দিয়ে শেষ হয়
- কমেন্ট: \`// এক লাইন\` ও \`/* একাধিক লাইন */\`

C **কেস-সেনসিটিভ**: \`main\` ও \`Main\` আলাদা।`,
  },
  {
    id: "c-datatypes",
    chapter: 5,
    title: { en: "C Data Types, Variables and Constants", bn: "C-এর ডেটা টাইপ, ভেরিয়েবল ও ধ্রুবক" },
    keywords: ["data type", "data types", "int", "float", "double", "char", "variable", "constant", "identifier", "keyword", "reserved word", "declaration", "format specifier", "%d", "%f", "%c", "ডেটা টাইপ", "ভেরিয়েবল", "চলক", "ধ্রুবক", "কনস্ট্যান্ট", "আইডেন্টিফায়ার", "কিওয়ার্ড", "ফরম্যাট স্পেসিফায়ার"],
    questions: ["What are data types in C?", "What is a variable?", "Rules for naming variables in C", "C তে ডেটা টাইপ কী কী?", "ভেরিয়েবল কী?", "ভেরিয়েবলের নামকরণের নিয়ম"],
    en: r`**Variable:** a named memory location that stores a value which can change. **Constant:** a value that cannot change (e.g. 3.14, or \`const int x = 5;\`).

**Basic data types**
| Type | Meaning | Size (typical) | Format |
|---|---|---|---|
| \`int\` | integer | 4 bytes | %d |
| \`float\` | decimal (single precision) | 4 bytes | %f |
| \`double\` | decimal (double precision) | 8 bytes | %lf |
| \`char\` | single character | 1 byte | %c |

**Declaration:** \`int age = 17; float gpa = 4.5; char grade = 'A';\`

**Rules for identifiers (names)**
- Letters, digits and underscore only; **cannot start with a digit**
- No spaces or special characters; no keywords (int, for, while...) as names
- Case-sensitive

Valid: \`sum\`, \`_total\`, \`age2\`. Invalid: \`2sum\`, \`my name\`, \`int\`.`,
    bn: r`**ভেরিয়েবল (চলক):** মেমোরির একটি নামযুক্ত স্থান, যেখানে পরিবর্তনযোগ্য মান থাকে। **ধ্রুবক (Constant):** যে মান পরিবর্তন করা যায় না (যেমন 3.14, বা \`const int x = 5;\`)।

**মৌলিক ডেটা টাইপ**
| টাইপ | অর্থ | আকার (সাধারণত) | ফরম্যাট |
|---|---|---|---|
| \`int\` | পূর্ণসংখ্যা | ৪ বাইট | %d |
| \`float\` | দশমিক সংখ্যা (single) | ৪ বাইট | %f |
| \`double\` | দশমিক সংখ্যা (double) | ৮ বাইট | %lf |
| \`char\` | একটি অক্ষর | ১ বাইট | %c |

**ঘোষণা:** \`int age = 17; float gpa = 4.5; char grade = 'A';\`

**আইডেন্টিফায়ার (নাম) নিয়ম**
- শুধু অক্ষর, অঙ্ক ও আন্ডারস্কোর; **অঙ্ক দিয়ে শুরু করা যাবে না**
- ফাঁকা স্থান বা বিশেষ চিহ্ন নয়; কিওয়ার্ড (int, for, while...) নাম হিসেবে নয়
- কেস-সেনসিটিভ

বৈধ: \`sum\`, \`_total\`, \`age2\`। অবৈধ: \`2sum\`, \`my name\`, \`int\`।`,
  },
  {
    id: "c-operators",
    chapter: 5,
    title: { en: "C Operators (arithmetic, relational, logical, increment)", bn: "C-এর অপারেটর (গাণিতিক, তুলনামূলক, লজিক্যাল, ইনক্রিমেন্ট)" },
    keywords: ["operator", "operators", "arithmetic operator", "relational operator", "logical operator", "assignment operator", "increment", "decrement", "modulus", "precedence", "++", "--", "&&", "অপারেটর", "গাণিতিক অপারেটর", "রিলেশনাল অপারেটর", "লজিক্যাল অপারেটর", "ইনক্রিমেন্ট", "ডিক্রিমেন্ট", "মডুলাস", "অগ্রাধিকার"],
    questions: ["What are operators in C?", "What is the modulus operator?", "C তে অপারেটর কী কী?", "ইনক্রিমেন্ট ও ডিক্রিমেন্ট অপারেটর কী?"],
    en: r`An **operator** is a symbol that performs an operation on operands.

| Category | Operators |
|---|---|
| **Arithmetic** | + − * / **%** (modulus = remainder) |
| **Relational** | < > <= >= == != |
| **Logical** | && (AND), \|\| (OR), ! (NOT) |
| **Assignment** | = += -= *= /= %= |
| **Increment/Decrement** | ++ , -- |
| **Conditional (ternary)** | ?: |

**Notes**
- \`10 % 3\` = 1; \`10 / 3\` = 3 (integer division); \`10.0 / 3\` = 3.33
- \`==\` compares; \`=\` assigns.
- **Pre-increment** \`++a\`: increase first, then use. **Post-increment** \`a++\`: use first, then increase.
- Ternary: \`max = (a > b) ? a : b;\`
- **Precedence (high → low):** ( ) → ! ++ -- → * / % → + − → relational → && → \|\| → =`,
    bn: r`**অপারেটর** হলো এমন চিহ্ন, যা অপারেন্ডের ওপর কোনো কাজ সম্পাদন করে।

| শ্রেণি | অপারেটর |
|---|---|
| **গাণিতিক** | + − * / **%** (মডুলাস = ভাগশেষ) |
| **তুলনামূলক (রিলেশনাল)** | < > <= >= == != |
| **লজিক্যাল** | && (AND), \|\| (OR), ! (NOT) |
| **অ্যাসাইনমেন্ট** | = += -= *= /= %= |
| **ইনক্রিমেন্ট/ডিক্রিমেন্ট** | ++ , -- |
| **কন্ডিশনাল (টারনারি)** | ?: |

**লক্ষ্য করুন**
- \`10 % 3\` = ১; \`10 / 3\` = ৩ (পূর্ণসংখ্যার ভাগ); \`10.0 / 3\` = ৩.৩৩
- \`==\` তুলনা করে; \`=\` মান নির্ধারণ করে।
- **প্রি-ইনক্রিমেন্ট** \`++a\`: আগে বাড়ে, পরে ব্যবহৃত হয়। **পোস্ট-ইনক্রিমেন্ট** \`a++\`: আগে ব্যবহৃত হয়, পরে বাড়ে।
- টারনারি: \`max = (a > b) ? a : b;\`
- **অগ্রাধিকার (বেশি → কম):** ( ) → ! ++ -- → * / % → + − → রিলেশনাল → && → \|\| → =`,
  },
  {
    id: "c-io",
    chapter: 5,
    title: { en: "Input and Output in C (printf, scanf)", bn: "C-তে ইনপুট ও আউটপুট (printf, scanf)" },
    keywords: ["printf", "scanf", "input", "output", "getchar", "putchar", "gets", "puts", "escape sequence", "input output", "ইনপুট", "আউটপুট", "প্রিন্টএফ", "স্ক্যানএফ", "ইনপুট আউটপুট", "এস্কেপ সিকোয়েন্স"],
    questions: ["How to take input in C?", "What is printf and scanf?", "C তে ইনপুট কীভাবে নেয়?", "printf ও scanf কী?"],
    en: r`Both are in the header file **stdio.h**.

- **printf()** – prints formatted output.
- **scanf()** – reads input from the keyboard. It needs the **address operator &** before the variable name.

~~~c
#include <stdio.h>

int main()
{
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    printf("Sum = %d\n", a + b);
    return 0;
}
~~~

**Format specifiers:** %d int, %f float, %lf double, %c char, %s string.

**Escape sequences:** \`\n\` new line, \`\t\` tab, \`\\\` backslash, \`\"\` double quote.

Other I/O functions: \`getchar()\`, \`putchar()\`, \`gets()\`, \`puts()\`.`,
    bn: r`দুটোই **stdio.h** হেডার ফাইলে আছে।

- **printf()** – ফরম্যাট অনুযায়ী আউটপুট ছাপায়।
- **scanf()** – কীবোর্ড থেকে ইনপুট নেয়। ভেরিয়েবলের নামের আগে **ঠিকানা অপারেটর &** দিতে হয়।

~~~c
#include <stdio.h>

int main()
{
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    printf("Sum = %d\n", a + b);
    return 0;
}
~~~

**ফরম্যাট স্পেসিফায়ার:** %d int, %f float, %lf double, %c char, %s স্ট্রিং।

**এস্কেপ সিকোয়েন্স:** \`\n\` নতুন লাইন, \`\t\` ট্যাব, \`\\\` ব্যাকস্ল্যাশ, \`\"\` ডাবল কোটেশন।

অন্যান্য I/O ফাংশন: \`getchar()\`, \`putchar()\`, \`gets()\`, \`puts()\`।`,
  },
  {
    id: "c-conditions",
    chapter: 5,
    title: { en: "Conditional Statements (if, if-else, switch)", bn: "শর্তমূলক স্টেটমেন্ট (if, if-else, switch)" },
    keywords: ["if", "if else", "if-else", "else if", "switch", "case", "break", "conditional statement", "decision making", "nested if", "selection statement", "if else statement", "কন্ডিশনাল", "শর্তমূলক", "ইফ এলস", "সুইচ কেস", "সিদ্ধান্ত গ্রহণ", "নেস্টেড ইফ"],
    questions: ["What is an if-else statement?", "Explain switch case in C", "if else স্টেটমেন্ট কী?", "switch case কী?"],
    en: r`Conditional statements make decisions based on a condition.

**if-else**
~~~c
if (marks >= 80)
    printf("A+");
else if (marks >= 70)
    printf("A");
else
    printf("Below A");
~~~
Forms: **if**, **if-else**, **if-else-if ladder**, **nested if**.

**switch-case** – selects one of many options by value (int/char). \`break\` stops fall-through; \`default\` runs if no case matches.
~~~c
switch (day) {
    case 1: printf("Saturday"); break;
    case 2: printf("Sunday");   break;
    default: printf("Other");
}
~~~
Use **switch** when comparing one variable to many constant values; use **if** for ranges or complex conditions.`,
    bn: r`শর্তমূলক স্টেটমেন্ট কোনো শর্ত দেখে সিদ্ধান্ত নেয়।

**if-else**
~~~c
if (marks >= 80)
    printf("A+");
else if (marks >= 70)
    printf("A");
else
    printf("Below A");
~~~
ধরন: **if**, **if-else**, **if-else-if ladder**, **nested if**।

**switch-case** – মান (int/char) অনুযায়ী অনেক বিকল্পের একটি বেছে নেয়। \`break\` পরের কেসে যাওয়া বন্ধ করে; কোনো কেস না মিললে \`default\` চলে।
~~~c
switch (day) {
    case 1: printf("Saturday"); break;
    case 2: printf("Sunday");   break;
    default: printf("Other");
}
~~~
একটি ভেরিয়েবলকে অনেক ধ্রুব মানের সাথে তুলনায় **switch**; পরিসর বা জটিল শর্তে **if** ব্যবহার করুন।`,
  },
  {
    id: "c-loops",
    chapter: 5,
    title: { en: "Loops (for, while, do-while)", bn: "লুপ (for, while, do-while)" },
    keywords: ["loop", "loops", "for loop", "while loop", "do while", "do-while", "iteration", "nested loop", "infinite loop", "continue", "break", "লুপ", "ফর লুপ", "হোয়াইল লুপ", "ডু হোয়াইল", "পুনরাবৃত্তি", "অসীম লুপ", "নেস্টেড লুপ"],
    questions: ["What is a loop?", "Difference between while and do-while", "Explain for loop with example", "লুপ কী?", "for লুপ কী?", "while ও do-while লুপের পার্থক্য"],
    en: r`A **loop** repeats a block of statements while a condition is true.

**for loop** – used when the number of repetitions is known.
~~~c
for (int i = 1; i <= 5; i++)
    printf("%d ", i);   // 1 2 3 4 5
~~~
Syntax: \`for (initialization; condition; update)\`

**while loop** – *entry-controlled*: checks the condition first.
~~~c
int i = 1;
while (i <= 5) { printf("%d ", i); i++; }
~~~

**do-while loop** – *exit-controlled*: runs the body **at least once**, then checks the condition.
~~~c
int i = 1;
do { printf("%d ", i); i++; } while (i <= 5);
~~~

**break** exits the loop; **continue** skips to the next iteration. A loop whose condition is always true is an **infinite loop**.`,
    bn: r`**লুপ** শর্ত সত্য থাকা পর্যন্ত একটি স্টেটমেন্ট ব্লককে বারবার চালায়।

**for লুপ** – কতবার চলবে তা জানা থাকলে ব্যবহৃত হয়।
~~~c
for (int i = 1; i <= 5; i++)
    printf("%d ", i);   // 1 2 3 4 5
~~~
সিনট্যাক্স: \`for (শুরুর মান; শর্ত; পরিবর্তন)\`

**while লুপ** – *এন্ট্রি-কন্ট্রোলড*: আগে শর্ত পরীক্ষা করে।
~~~c
int i = 1;
while (i <= 5) { printf("%d ", i); i++; }
~~~

**do-while লুপ** – *এক্সিট-কন্ট্রোলড*: বডি **অন্তত একবার** চলে, তারপর শর্ত দেখে।
~~~c
int i = 1;
do { printf("%d ", i); i++; } while (i <= 5);
~~~

**break** লুপ থেকে বের করে দেয়; **continue** পরের ধাপে চলে যায়। যে লুপের শর্ত সবসময় সত্য তা **অসীম লুপ**।`,
  },
  {
    id: "c-arrays",
    chapter: 5,
    title: { en: "Arrays in C", bn: "C-তে অ্যারে" },
    keywords: ["array", "arrays", "one dimensional array", "two dimensional array", "2d array", "matrix", "index", "string", "strlen", "strcpy", "অ্যারে", "একমাত্রিক অ্যারে", "দ্বিমাত্রিক অ্যারে", "ম্যাট্রিক্স", "ইনডেক্স", "স্ট্রিং"],
    questions: ["What is an array?", "How to declare an array in C?", "অ্যারে কী?", "C তে অ্যারে কীভাবে ঘোষণা করে?"],
    en: r`An **array** is a collection of **same-type** elements stored in consecutive memory locations, accessed by an **index** that starts from **0**.

**Declaration:** \`int marks[5];\`  → elements marks[0] … marks[4]

**Initialization:** \`int a[5] = {10, 20, 30, 40, 50};\`

**Read and print using a loop**
~~~c
int a[5], i;
for (i = 0; i < 5; i++)
    scanf("%d", &a[i]);
for (i = 0; i < 5; i++)
    printf("%d ", a[i]);
~~~

**Types:** one-dimensional (list) and **two-dimensional** (table/matrix), e.g. \`int m[3][3];\`

**String:** a character array ending with the null character \`'\0'\`, e.g. \`char name[10] = "Abid";\`. Functions (string.h): strlen, strcpy, strcat, strcmp.`,
    bn: r`**অ্যারে** হলো একই ধরনের উপাদানের সমষ্টি, যা পরপর মেমোরি ঘরে সংরক্ষিত থাকে এবং **০ থেকে শুরু হওয়া ইনডেক্স** দিয়ে ব্যবহার করা হয়।

**ঘোষণা:** \`int marks[5];\`  → উপাদান marks[0] … marks[4]

**প্রাথমিক মান:** \`int a[5] = {10, 20, 30, 40, 50};\`

**লুপ দিয়ে ইনপুট ও আউটপুট**
~~~c
int a[5], i;
for (i = 0; i < 5; i++)
    scanf("%d", &a[i]);
for (i = 0; i < 5; i++)
    printf("%d ", a[i]);
~~~

**ধরন:** একমাত্রিক (তালিকা) ও **দ্বিমাত্রিক** (টেবিল/ম্যাট্রিক্স), যেমন \`int m[3][3];\`

**স্ট্রিং:** নাল ক্যারেক্টার \`'\0'\` দিয়ে শেষ হওয়া ক্যারেক্টার অ্যারে, যেমন \`char name[10] = "Abid";\`। ফাংশন (string.h): strlen, strcpy, strcat, strcmp।`,
  },
  {
    id: "c-functions",
    chapter: 5,
    title: { en: "Functions in C", bn: "C-তে ফাংশন" },
    keywords: ["function", "functions", "user defined function", "library function", "return type", "parameter", "argument", "function call", "recursion", "recursive", "call by value", "ফাংশন", "ইউজার ডিফাইন্ড ফাংশন", "লাইব্রেরি ফাংশন", "আর্গুমেন্ট", "প্যারামিটার", "রিকার্সন", "রিকার্সিভ"],
    questions: ["What is a function in C?", "What is recursion?", "C তে ফাংশন কী?", "রিকার্সন কী?"],
    en: r`A **function** is a named block of code that performs a specific task and can be reused. It makes programs modular and easier to debug.

**Types:** *library functions* (printf, scanf, sqrt, strlen) and *user-defined functions*.

~~~c
#include <stdio.h>

int add(int x, int y)      // function definition
{
    return x + y;
}

int main()
{
    int s = add(5, 3);     // function call
    printf("%d", s);       // 8
    return 0;
}
~~~

**Parts:** return type, function name, parameters, body, return statement. A function with no return value uses \`void\`.

**Recursion:** a function that calls **itself**. Needs a base case.
~~~c
int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}
~~~`,
    bn: r`**ফাংশন** হলো নামযুক্ত কোড ব্লক, যা একটি নির্দিষ্ট কাজ করে এবং বারবার ব্যবহার করা যায়। এটি প্রোগ্রামকে মডুলার ও ডিবাগ সহজ করে।

**ধরন:** *লাইব্রেরি ফাংশন* (printf, scanf, sqrt, strlen) এবং *ইউজার-ডিফাইন্ড ফাংশন*।

~~~c
#include <stdio.h>

int add(int x, int y)      // ফাংশন সংজ্ঞা
{
    return x + y;
}

int main()
{
    int s = add(5, 3);     // ফাংশন কল
    printf("%d", s);       // 8
    return 0;
}
~~~

**অংশ:** রিটার্ন টাইপ, ফাংশনের নাম, প্যারামিটার, বডি, রিটার্ন স্টেটমেন্ট। মান ফেরত না দিলে \`void\` ব্যবহৃত হয়।

**রিকার্সন:** যে ফাংশন **নিজেকেই** কল করে। বেস কেস থাকতে হয়।
~~~c
int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}
~~~`,
  },
  {
    id: "c-sample-programs",
    chapter: 5,
    title: { en: "Common C Programs (even/odd, factorial, largest, sum, prime)", bn: "সাধারণ C প্রোগ্রাম (জোড়/বিজোড়, ফ্যাক্টোরিয়াল, বৃহত্তম, যোগফল, মৌলিক)" },
    keywords: ["even odd", "odd even", "factorial", "prime number", "prime", "largest number", "sum of numbers", "fibonacci", "palindrome", "program to", "write a program", "c program to find", "জোড় বিজোড়", "ফ্যাক্টোরিয়াল", "মৌলিক সংখ্যা", "বৃহত্তম", "প্রোগ্রাম লিখ", "প্রোগ্রাম লিখো", "ফিবোনাচ্চি", "যোগফল নির্ণয়"],
    questions: ["Write a C program to check even or odd", "Write a C program for factorial", "Write a program to check prime number", "জোড় বিজোড় নির্ণয়ের প্রোগ্রাম", "ফ্যাক্টোরিয়াল নির্ণয়ের C প্রোগ্রাম"],
    en: r`**1. Even or odd**
~~~c
#include <stdio.h>
int main() {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) printf("Even");
    else printf("Odd");
    return 0;
}
~~~

**2. Factorial of n**
~~~c
#include <stdio.h>
int main() {
    int n, i;
    long f = 1;
    scanf("%d", &n);
    for (i = 1; i <= n; i++)
        f = f * i;
    printf("%ld", f);
    return 0;
}
~~~

**3. Sum of 1 to n**
~~~c
int n, i, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i++) sum += i;
printf("%d", sum);
~~~

**4. Prime number check**
~~~c
int n, i, flag = 1;
scanf("%d", &n);
if (n < 2) flag = 0;
for (i = 2; i * i <= n; i++)
    if (n % i == 0) { flag = 0; break; }
printf(flag ? "Prime" : "Not prime");
~~~

**5. Largest of three numbers**
~~~c
if (a >= b && a >= c) printf("%d", a);
else if (b >= c) printf("%d", b);
else printf("%d", c);
~~~`,
    bn: r`**১. জোড় না বিজোড়**
~~~c
#include <stdio.h>
int main() {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) printf("Even");
    else printf("Odd");
    return 0;
}
~~~

**২. n-এর ফ্যাক্টোরিয়াল**
~~~c
#include <stdio.h>
int main() {
    int n, i;
    long f = 1;
    scanf("%d", &n);
    for (i = 1; i <= n; i++)
        f = f * i;
    printf("%ld", f);
    return 0;
}
~~~

**৩. ১ থেকে n পর্যন্ত যোগফল**
~~~c
int n, i, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i++) sum += i;
printf("%d", sum);
~~~

**৪. মৌলিক সংখ্যা যাচাই**
~~~c
int n, i, flag = 1;
scanf("%d", &n);
if (n < 2) flag = 0;
for (i = 2; i * i <= n; i++)
    if (n % i == 0) { flag = 0; break; }
printf(flag ? "Prime" : "Not prime");
~~~

**৫. তিনটি সংখ্যার মধ্যে বৃহত্তম**
~~~c
if (a >= b && a >= c) printf("%d", a);
else if (b >= c) printf("%d", b);
else printf("%d", c);
~~~`,
  },
];
