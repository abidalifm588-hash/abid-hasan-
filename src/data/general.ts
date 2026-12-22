import type { Entry } from "./types";

const r = String.raw;

export const general: Entry[] = [
  {
    id: "syllabus",
    chapter: 1,
    title: { en: "HSC ICT Syllabus (NCTB) — Chapter list", bn: "এইচএসসি আইসিটি সিলেবাস (এনসিটিবি) — অধ্যায় তালিকা" },
    keywords: ["syllabus", "nctb", "chapter", "chapters", "chapter list", "hsc ict", "curriculum", "contents", "topics", "marks distribution", "সিলেবাস", "এনসিটিবি", "অধ্যায়", "অধ্যায়সমূহ", "পাঠ্যসূচি", "এইচএসসি আইসিটি", "পাঠ্যক্রম", "নম্বর বণ্টন"],
    questions: ["What is the HSC ICT syllabus?", "How many chapters are in HSC ICT?", "এইচএসসি আইসিটি সিলেবাস কী?", "আইসিটি বইয়ে কয়টি অধ্যায় আছে?", "NCTB syllabus"],
    en: r`The **NCTB HSC ICT** textbook has **6 chapters**:

1. **ICT: Global and Bangladesh Perspective** – global village, VR, AI, robotics, cryogenics, bioinformatics, genetic engineering, nanotechnology, ICT ethics
2. **Communication Systems and Computer Networking** – data communication, media, topology, network devices, wireless/mobile, cloud computing
3. **Number Systems and Digital Devices** – binary/octal/hex, conversion, codes, Boolean algebra, logic gates, adders, encoder/decoder, MUX, flip-flop, register, counter
4. **Web Design and HTML** – WWW, URL, HTML tags, table, list, form, hyperlink
5. **Programming Language** – language types, translators, algorithm, flowchart, **C programming**
6. **Database Management System** – database, DBMS, keys, relationships, SQL, normalization

**Exam pattern (generally):** Creative Questions (CQ) and MCQ, plus a practical exam. Always check the latest NCTB circular for exact marks.

Ask me about any topic, e.g. *"What is a full adder?"* or *"হাব ও সুইচের পার্থক্য কী?"*`,
    bn: r`**এনসিটিবি এইচএসসি আইসিটি** বইয়ে **৬টি অধ্যায়** আছে:

১. **তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত** – বিশ্বগ্রাম, ভার্চুয়াল রিয়েলিটি, কৃত্রিম বুদ্ধিমত্তা, রোবটিক্স, ক্রায়োজেনিক্স, বায়োইনফরমেটিক্স, জেনেটিক ইঞ্জিনিয়ারিং, ন্যানোটেকনোলজি, আইসিটি নৈতিকতা
২. **কমিউনিকেশন সিস্টেমস ও কম্পিউটার নেটওয়ার্কিং** – ডেটা কমিউনিকেশন, মাধ্যম, টপোলজি, নেটওয়ার্ক ডিভাইস, বেতার/মোবাইল, ক্লাউড কম্পিউটিং
৩. **সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস** – বাইনারি/অক্টাল/হেক্স, রূপান্তর, কোড, বুলিয়ান অ্যালজেবরা, লজিক গেট, অ্যাডার, এনকোডার/ডিকোডার, MUX, ফ্লিপ-ফ্লপ, রেজিস্টার, কাউন্টার
৪. **ওয়েব ডিজাইন পরিচিতি ও HTML** – WWW, URL, HTML ট্যাগ, টেবিল, লিস্ট, ফর্ম, হাইপারলিংক
৫. **প্রোগ্রামিং ভাষা** – ভাষার ধরন, অনুবাদক, অ্যালগরিদম, ফ্লোচার্ট, **C প্রোগ্রামিং**
৬. **ডেটাবেজ ম্যানেজমেন্ট সিস্টেম** – ডেটাবেজ, DBMS, কী, সম্পর্ক, SQL, নরমালাইজেশন

**পরীক্ষা পদ্ধতি (সাধারণত):** সৃজনশীল প্রশ্ন (CQ) ও MCQ এবং ব্যবহারিক পরীক্ষা। সঠিক নম্বর বণ্টনের জন্য সর্বশেষ এনসিটিবি বিজ্ঞপ্তি দেখে নিন।

যেকোনো টপিক জিজ্ঞাসা করুন, যেমন *"ফুল অ্যাডার কী?"* বা *"What is the difference between hub and switch?"*`,
  },
  {
    id: "abbreviations",
    chapter: 1,
    title: { en: "Common Full Forms (Abbreviations) in ICT", bn: "আইসিটির গুরুত্বপূর্ণ পূর্ণরূপ" },
    keywords: ["full form", "full forms", "abbreviation", "abbreviations", "stands for", "পূর্ণরূপ", "পূর্ণ রূপ", "সংক্ষিপ্ত রূপ", "এর পূর্ণরূপ"],
    questions: ["Full forms in ICT", "What is the full form of HTML?", "আইসিটির পূর্ণরূপ গুলো কী কী?", "HTML এর পূর্ণরূপ কী?"],
    en: r`| Short | Full form |
|---|---|
| ICT | Information and Communication Technology |
| CPU | Central Processing Unit |
| ALU | Arithmetic and Logic Unit |
| RAM / ROM | Random Access Memory / Read Only Memory |
| LAN / MAN / WAN | Local / Metropolitan / Wide Area Network |
| NIC | Network Interface Card |
| ISP | Internet Service Provider |
| IP | Internet Protocol |
| TCP | Transmission Control Protocol |
| HTTP / HTTPS | HyperText Transfer Protocol (Secure) |
| FTP | File Transfer Protocol |
| URL | Uniform Resource Locator |
| DNS | Domain Name System |
| WWW | World Wide Web |
| HTML | HyperText Markup Language |
| CSS | Cascading Style Sheets |
| BCD | Binary Coded Decimal |
| ASCII | American Standard Code for Information Interchange |
| EBCDIC | Extended Binary Coded Decimal Interchange Code |
| GSM | Global System for Mobile communication |
| CDMA | Code Division Multiple Access |
| LTE | Long Term Evolution |
| Wi-Fi | Wireless Fidelity |
| WiMAX | Worldwide Interoperability for Microwave Access |
| VR / AR | Virtual Reality / Augmented Reality |
| AI | Artificial Intelligence |
| IoT | Internet of Things |
| SQL | Structured Query Language |
| DBMS / RDBMS | (Relational) Database Management System |
| UTP / STP | Unshielded / Shielded Twisted Pair |
| MODEM | Modulator–Demodulator |
| bps | bits per second |
| SIM | Subscriber Identity Module |`,
    bn: r`| সংক্ষেপ | পূর্ণরূপ |
|---|---|
| ICT | Information and Communication Technology |
| CPU | Central Processing Unit |
| ALU | Arithmetic and Logic Unit |
| RAM / ROM | Random Access Memory / Read Only Memory |
| LAN / MAN / WAN | Local / Metropolitan / Wide Area Network |
| NIC | Network Interface Card |
| ISP | Internet Service Provider |
| IP | Internet Protocol |
| TCP | Transmission Control Protocol |
| HTTP / HTTPS | HyperText Transfer Protocol (Secure) |
| FTP | File Transfer Protocol |
| URL | Uniform Resource Locator |
| DNS | Domain Name System |
| WWW | World Wide Web |
| HTML | HyperText Markup Language |
| CSS | Cascading Style Sheets |
| BCD | Binary Coded Decimal |
| ASCII | American Standard Code for Information Interchange |
| EBCDIC | Extended Binary Coded Decimal Interchange Code |
| GSM | Global System for Mobile communication |
| CDMA | Code Division Multiple Access |
| LTE | Long Term Evolution |
| Wi-Fi | Wireless Fidelity |
| WiMAX | Worldwide Interoperability for Microwave Access |
| VR / AR | Virtual Reality / Augmented Reality |
| AI | Artificial Intelligence |
| IoT | Internet of Things |
| SQL | Structured Query Language |
| DBMS / RDBMS | (Relational) Database Management System |
| UTP / STP | Unshielded / Shielded Twisted Pair |
| MODEM | Modulator–Demodulator |
| bps | bits per second (বিট প্রতি সেকেন্ড) |
| SIM | Subscriber Identity Module |

*(পূর্ণরূপ পরীক্ষায় ইংরেজিতেই লিখতে হয়।)*`,
  },
  {
    id: "computer-basics",
    chapter: 1,
    title: { en: "Computer Hardware & Software Basics", bn: "কম্পিউটারের হার্ডওয়্যার ও সফটওয়্যারের মৌলিক ধারণা" },
    keywords: ["computer", "hardware", "software", "cpu", "ram", "rom", "memory", "input device", "output device", "operating system", "os", "ALU", "control unit", "application software", "system software", "কম্পিউটার", "হার্ডওয়্যার", "সফটওয়্যার", "সিপিইউ", "র‍্যাম", "মেমোরি", "ইনপুট ডিভাইস", "আউটপুট ডিভাইস", "অপারেটিং সিস্টেম", "সিস্টেম সফটওয়্যার", "অ্যাপ্লিকেশন সফটওয়্যার"],
    questions: ["What is hardware and software?", "What is an operating system?", "হার্ডওয়্যার ও সফটওয়্যার কী?", "অপারেটিং সিস্টেম কী?", "CPU কী?"],
    en: r`**Hardware:** the physical parts of a computer you can touch — CPU, monitor, keyboard, mouse, RAM, hard disk.
**Software:** the programs/instructions that run on hardware.

**Software types**
- **System software:** operating system (Windows, Linux, Android), device drivers, utilities, language translators
- **Application software:** word processor, spreadsheet, browser, games

**CPU (Central Processing Unit):** the "brain" of the computer, with the **ALU** (arithmetic and logic operations), **Control Unit** (directs operations) and **registers**.

**Memory:** **RAM** is volatile main memory (loses data on power-off); **ROM** is non-volatile (keeps data). Secondary storage: hard disk, SSD, pen drive.

**Operating system:** system software that manages hardware, memory, files and programs, and provides the user interface.`,
    bn: r`**হার্ডওয়্যার:** কম্পিউটারের যেসব ভৌত অংশ ছোঁয়া যায় — CPU, মনিটর, কীবোর্ড, মাউস, RAM, হার্ডডিস্ক।
**সফটওয়্যার:** হার্ডওয়্যারে চলা প্রোগ্রাম/নির্দেশ।

**সফটওয়্যারের ধরন**
- **সিস্টেম সফটওয়্যার:** অপারেটিং সিস্টেম (Windows, Linux, Android), ডিভাইস ড্রাইভার, ইউটিলিটি, ভাষা অনুবাদক
- **অ্যাপ্লিকেশন সফটওয়্যার:** ওয়ার্ড প্রসেসর, স্প্রেডশিট, ব্রাউজার, গেম

**CPU (সেন্ট্রাল প্রসেসিং ইউনিট):** কম্পিউটারের "মস্তিষ্ক"; এতে আছে **ALU** (গাণিতিক ও যৌক্তিক কাজ), **কন্ট্রোল ইউনিট** (কাজ নিয়ন্ত্রণ) ও **রেজিস্টার**।

**মেমোরি:** **RAM** অস্থায়ী (volatile) প্রধান মেমোরি (বিদ্যুৎ গেলে ডেটা হারায়); **ROM** স্থায়ী (ডেটা থেকে যায়)। সেকেন্ডারি স্টোরেজ: হার্ডডিস্ক, SSD, পেনড্রাইভ।

**অপারেটিং সিস্টেম:** সিস্টেম সফটওয়্যার, যা হার্ডওয়্যার, মেমোরি, ফাইল ও প্রোগ্রাম নিয়ন্ত্রণ করে এবং ব্যবহারকারীর ইন্টারফেস দেয়।`,
  },
];
