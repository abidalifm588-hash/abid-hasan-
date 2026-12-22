import type { Entry } from "./types";

const r = String.raw;

export const ch6: Entry[] = [
  {
    id: "database-basics",
    chapter: 6,
    title: { en: "Data, Information, Database and DBMS", bn: "ডেটা, তথ্য, ডেটাবেজ ও DBMS" },
    keywords: ["database", "dbms", "data", "information", "data vs information", "database management system", "ডেটাবেজ", "ডেটাবেস", "উপাত্ত", "তথ্য", "ডেটা", "ডিবিএমএস", "ডেটাবেজ ম্যানেজমেন্ট সিস্টেম", "ডাটাবেজ", "ডাটাবেস"],
    questions: ["What is a database?", "What is DBMS?", "Difference between data and information", "ডেটাবেজ কী?", "DBMS কী?", "ডেটা ও তথ্যের পার্থক্য কী?"],
    en: r`**Data:** raw, unprocessed facts and figures (e.g. 85, "Rahim", 17). **Information:** processed, meaningful data (e.g. "Rahim scored 85 and passed").

**Database:** an organised collection of related data stored electronically so that it can be easily accessed, managed and updated.

**DBMS (Database Management System):** software used to create, store, manage, retrieve and secure databases. Examples: **MS Access, MySQL, Oracle, PostgreSQL, SQL Server**.

**Functions of DBMS:** data definition, storage, retrieval, update, security, backup/recovery, multi-user access control.

**Examples of databases:** a student result database, a bank's customer records, a library catalogue.`,
    bn: r`**ডেটা (উপাত্ত):** অপ্রক্রিয়াজাত কাঁচা তথ্য-উপাত্ত (যেমন ৮৫, "রহিম", ১৭)। **তথ্য:** প্রক্রিয়াজাত অর্থপূর্ণ ডেটা (যেমন "রহিম ৮৫ পেয়ে পাস করেছে")।

**ডেটাবেজ:** সম্পর্কিত ডেটার সুসংগঠিত সংগ্রহ, যা ইলেকট্রনিকভাবে সংরক্ষিত থাকে যাতে সহজে ব্যবহার, ব্যবস্থাপনা ও হালনাগাদ করা যায়।

**DBMS (ডেটাবেজ ম্যানেজমেন্ট সিস্টেম):** ডেটাবেজ তৈরি, সংরক্ষণ, ব্যবস্থাপনা, উদ্ধার ও নিরাপত্তার সফটওয়্যার। উদাহরণ: **MS Access, MySQL, Oracle, PostgreSQL, SQL Server**।

**DBMS-এর কাজ:** ডেটা সংজ্ঞায়ন, সংরক্ষণ, উদ্ধার, হালনাগাদ, নিরাপত্তা, ব্যাকআপ/পুনরুদ্ধার, বহু-ব্যবহারকারীর অ্যাক্সেস নিয়ন্ত্রণ।

**ডেটাবেজের উদাহরণ:** শিক্ষার্থীদের ফলাফল ডেটাবেজ, ব্যাংকের গ্রাহক রেকর্ড, লাইব্রেরি ক্যাটালগ।`,
  },
  {
    id: "file-vs-dbms",
    chapter: 6,
    title: { en: "Advantages of DBMS over File System", bn: "ফাইল সিস্টেমের তুলনায় DBMS-এর সুবিধা" },
    keywords: ["file system", "file processing", "advantages of dbms", "data redundancy", "data integrity", "data consistency", "data security", "ফাইল সিস্টেম", "ডেটা রিডানড্যান্সি", "ডেটা ইন্টিগ্রিটি", "ডেটা নিরাপত্তা", "ডেটার পুনরাবৃত্তি", "dbms এর সুবিধা", "ডিবিএমএসের সুবিধা", "ডেটা অখণ্ডতা"],
    questions: ["Advantages of DBMS", "Difference between file system and DBMS", "DBMS এর সুবিধা কী?", "ফাইল সিস্টেম ও DBMS এর পার্থক্য"],
    en: r`**Problems of the file system:** data redundancy (duplicate data), inconsistency, difficult access, no security, no concurrent access, poor integrity.

**Advantages of DBMS**
- **Reduced redundancy:** same data not stored again and again
- **Data consistency and integrity:** accurate, valid data
- **Data security:** passwords, user permissions
- **Data sharing:** many users can use data at once
- **Easy access:** quick queries using SQL
- **Backup and recovery**
- **Data independence:** programs are not affected by structural changes

**Disadvantages:** expensive software/hardware, needs trained staff (DBA), complex, a failure can affect everything.`,
    bn: r`**ফাইল সিস্টেমের সমস্যা:** ডেটার পুনরাবৃত্তি (redundancy), অসংগতি, তথ্য খুঁজে পাওয়া কঠিন, নিরাপত্তাহীনতা, একসাথে একাধিক ব্যবহারকারীর অ্যাক্সেস নেই, দুর্বল অখণ্ডতা।

**DBMS-এর সুবিধা**
- **কম রিডানড্যান্সি:** একই ডেটা বারবার জমা রাখতে হয় না
- **ডেটার সংগতি ও অখণ্ডতা:** নির্ভুল ও বৈধ ডেটা
- **ডেটা নিরাপত্তা:** পাসওয়ার্ড, ব্যবহারকারীর অনুমতি
- **ডেটা শেয়ারিং:** অনেক ব্যবহারকারী একসাথে ডেটা ব্যবহার করতে পারে
- **সহজ অ্যাক্সেস:** SQL দিয়ে দ্রুত কোয়েরি
- **ব্যাকআপ ও পুনরুদ্ধার**
- **ডেটা স্বাধীনতা:** কাঠামো বদলালেও প্রোগ্রাম অক্ষত থাকে

**অসুবিধা:** ব্যয়বহুল সফটওয়্যার/হার্ডওয়্যার, প্রশিক্ষিত জনবল (DBA) দরকার, জটিল, ব্যর্থ হলে সবকিছুতে প্রভাব পড়তে পারে।`,
  },
  {
    id: "db-components",
    chapter: 6,
    title: { en: "Table, Record, Field, Data Types", bn: "টেবিল, রেকর্ড, ফিল্ড, ডেটা টাইপ" },
    keywords: ["table", "what is a table", "what is table", "টেবিল কী", "record", "field", "tuple", "attribute", "entity", "row", "column", "data type", "text", "number", "date/time", "currency", "ole object", "autonumber", "টেবিল", "রেকর্ড", "ফিল্ড", "টাপল", "অ্যাট্রিবিউট", "এনটিটি", "সারি", "কলাম", "ডেটা টাইপ", "ডেটাবেজ টেবিল"],
    questions: ["What are table, record and field?", "What are the data types in MS Access?", "ডেটাবেজে ফিল্ড ও রেকর্ড কী?", "ডেটাবেজ টেবিল কী?"],
    en: r`In a relational database, data is organised in **tables** (also called relations).

| Term | Meaning |
|---|---|
| **Table (Relation)** | Collection of related data in rows and columns |
| **Record (Row / Tuple)** | One complete set of data about one item (e.g. one student) |
| **Field (Column / Attribute)** | One category of data (e.g. Name, Roll, Age) |
| **Entity** | A real-world object about which data is stored (e.g. Student) |

**Common data types (MS Access):** Short Text, Long Text (Memo), Number, Date/Time, Currency, **AutoNumber** (automatically increasing number), Yes/No (Boolean), OLE Object (picture/file), Hyperlink.

Example table STUDENT: fields = Roll, Name, Age; each student row = a record.`,
    bn: r`রিলেশনাল ডেটাবেজে ডেটা **টেবিলে** (রিলেশন) সাজানো থাকে।

| পরিভাষা | অর্থ |
|---|---|
| **টেবিল (রিলেশন)** | সারি ও কলামে সাজানো সম্পর্কিত ডেটার সমষ্টি |
| **রেকর্ড (সারি/টাপল)** | একটি বিষয় সম্পর্কে সম্পূর্ণ ডেটার সেট (যেমন একজন শিক্ষার্থী) |
| **ফিল্ড (কলাম/অ্যাট্রিবিউট)** | ডেটার একটি শ্রেণি (যেমন নাম, রোল, বয়স) |
| **এনটিটি** | বাস্তব জগতের যে বস্তু সম্পর্কে ডেটা রাখা হয় (যেমন শিক্ষার্থী) |

**সাধারণ ডেটা টাইপ (MS Access):** Short Text, Long Text (Memo), Number, Date/Time, Currency, **AutoNumber** (স্বয়ংক্রিয়ভাবে বাড়তে থাকা সংখ্যা), Yes/No (বুলিয়ান), OLE Object (ছবি/ফাইল), Hyperlink।

উদাহরণ: STUDENT টেবিলে ফিল্ড = Roll, Name, Age; প্রতিটি শিক্ষার্থীর সারি = একটি রেকর্ড।`,
  },
  {
    id: "keys",
    chapter: 6,
    title: { en: "Keys: Primary, Foreign, Candidate, Composite", bn: "কী (Key): প্রাইমারি, ফরেন, ক্যান্ডিডেট, কম্পোজিট" },
    keywords: ["primary key", "foreign key", "candidate key", "composite key", "super key", "unique key", "key", "প্রাইমারি কী", "ফরেন কী", "ক্যান্ডিডেট কী", "কম্পোজিট কী", "প্রাইমারি কি", "ফরেন কি", "alternate key"],
    questions: ["What is a primary key?", "What is a foreign key?", "প্রাইমারি কী কী?", "ফরেন কী কাকে বলে?", "Difference between primary key and foreign key"],
    en: r`A **key** is a field (or set of fields) used to identify records in a table or link tables.

- **Primary key:** uniquely identifies each record; values must be **unique and not NULL**. A table has only one primary key. Example: Roll in STUDENT.
- **Candidate key:** any field that *could* be the primary key (unique, not null). One of them is chosen as primary.
- **Composite key:** a primary key made from **two or more fields** together.
- **Foreign key:** a field in one table that refers to the **primary key of another table**; it creates the relationship between tables and may contain duplicates.
- **Alternate key:** candidate keys not chosen as primary key.

**Example:** STUDENT(**Roll**, Name, DeptID) and DEPARTMENT(**DeptID**, DeptName). Roll is the primary key of STUDENT; **DeptID in STUDENT is a foreign key**.`,
    bn: r`**কী (Key)** হলো টেবিলের এমন ফিল্ড (বা ফিল্ডের সমষ্টি), যা রেকর্ড শনাক্ত করতে বা টেবিলগুলো যুক্ত করতে ব্যবহৃত হয়।

- **প্রাইমারি কী:** প্রতিটি রেকর্ডকে অনন্যভাবে শনাক্ত করে; মান অবশ্যই **অনন্য ও NULL নয়**। একটি টেবিলে একটিই প্রাইমারি কী থাকে। উদাহরণ: STUDENT-এ Roll।
- **ক্যান্ডিডেট কী:** যেসব ফিল্ড প্রাইমারি কী হওয়ার যোগ্য (অনন্য, NULL নয়)। এর একটিকে প্রাইমারি কী বানানো হয়।
- **কম্পোজিট কী:** **দুই বা ততোধিক ফিল্ড** মিলে তৈরি প্রাইমারি কী।
- **ফরেন কী:** এক টেবিলের এমন ফিল্ড, যা **অন্য টেবিলের প্রাইমারি কী-কে** নির্দেশ করে; এটি টেবিলগুলোর মধ্যে সম্পর্ক তৈরি করে এবং এতে মান পুনরাবৃত্ত হতে পারে।
- **অল্টারনেট কী:** প্রাইমারি কী হিসেবে না নেওয়া ক্যান্ডিডেট কী।

**উদাহরণ:** STUDENT(**Roll**, Name, DeptID) এবং DEPARTMENT(**DeptID**, DeptName)। STUDENT-এর প্রাইমারি কী Roll; **STUDENT-এর DeptID একটি ফরেন কী**।`,
  },
  {
    id: "relationships",
    chapter: 6,
    title: { en: "Relationships (1:1, 1:M, M:M) and ER Diagram", bn: "সম্পর্ক (১:১, ১:অনেক, অনেক:অনেক) ও ER ডায়াগ্রাম" },
    keywords: ["relationship", "one to one", "one to many", "many to many", "er diagram", "entity relationship", "erd", "cardinality", "সম্পর্ক", "এক থেকে এক", "এক থেকে অনেক", "অনেক থেকে অনেক", "ইআর ডায়াগ্রাম", "এনটিটি রিলেশনশিপ", "রিলেশনশিপ"],
    questions: ["What are the types of relationships in a database?", "What is an ER diagram?", "ডেটাবেজ রিলেশনশিপ কয় প্রকার?", "ER ডায়াগ্রাম কী?"],
    en: r`A **relationship** shows how records of one table are connected with records of another.

- **One-to-One (1:1):** one record in A matches exactly one in B. Example: person ↔ passport.
- **One-to-Many (1:M):** one record in A matches many in B. Example: one department ↔ many students (most common).
- **Many-to-Many (M:M):** many records in A match many in B. Example: students ↔ courses. Implemented using a third **junction (linking) table**.

**ER diagram (Entity-Relationship diagram):** a diagram that shows entities (rectangles), attributes (ovals) and relationships (diamonds) of a database design.

**Referential integrity:** a rule that ensures a foreign key value always matches an existing primary key value.`,
    bn: r`**সম্পর্ক (Relationship)** দেখায় এক টেবিলের রেকর্ড অন্য টেবিলের রেকর্ডের সাথে কীভাবে যুক্ত।

- **এক-এক (১:১):** A-এর একটি রেকর্ড B-এর ঠিক একটির সাথে মিলে। উদাহরণ: ব্যক্তি ↔ পাসপোর্ট।
- **এক-অনেক (১:M):** A-এর একটি রেকর্ড B-এর অনেকগুলোর সাথে মিলে। উদাহরণ: একটি বিভাগ ↔ অনেক শিক্ষার্থী (সবচেয়ে প্রচলিত)।
- **অনেক-অনেক (M:M):** A-এর অনেক রেকর্ড B-এর অনেকগুলোর সাথে মিলে। উদাহরণ: শিক্ষার্থী ↔ কোর্স। তৃতীয় একটি **জাংশন (লিংকিং) টেবিল** দিয়ে বাস্তবায়ন করা হয়।

**ER ডায়াগ্রাম (এনটিটি-রিলেশনশিপ ডায়াগ্রাম):** ডেটাবেজ নকশায় এনটিটি (আয়তক্ষেত্র), অ্যাট্রিবিউট (ডিম্বাকৃতি) ও সম্পর্ক (রম্বস) দেখানোর চিত্র।

**রেফারেন্সিয়াল ইন্টিগ্রিটি:** এই নিয়ম নিশ্চিত করে যে ফরেন কী-এর মান সবসময় বিদ্যমান কোনো প্রাইমারি কী-এর সাথে মিলবে।`,
  },
  {
    id: "sql-basics",
    chapter: 6,
    title: { en: "SQL — Queries (SELECT, INSERT, UPDATE, DELETE, CREATE)", bn: "SQL — কোয়েরি (SELECT, INSERT, UPDATE, DELETE, CREATE)" },
    keywords: ["sql", "structured query language", "select", "insert", "update", "delete", "create table", "where clause", "order by", "query", "ddl", "dml", "dcl", "join", "aggregate function", "count", "sum", "avg", "এসকিউএল", "কোয়েরি", "সিলেক্ট", "ইনসার্ট", "আপডেট", "ডিলিট", "ডিডিএল", "ডিএমএল", "জয়েন"],
    questions: ["What is SQL?", "Write an SQL query to select data", "SQL কী?", "SQL কোয়েরি কীভাবে লেখে?", "DDL ও DML কী?"],
    en: r`**SQL (Structured Query Language)** is the standard language to create, manage and query relational databases.

**Categories**
- **DDL** (Data Definition): CREATE, ALTER, DROP
- **DML** (Data Manipulation): SELECT, INSERT, UPDATE, DELETE
- **DCL** (Data Control): GRANT, REVOKE

**Examples** (table STUDENT: Roll, Name, Marks)
~~~sql
CREATE TABLE student (roll INT PRIMARY KEY, name VARCHAR(50), marks INT);

INSERT INTO student VALUES (1, 'Rahim', 85);

SELECT name, marks FROM student WHERE marks >= 80 ORDER BY marks DESC;

UPDATE student SET marks = 90 WHERE roll = 1;

DELETE FROM student WHERE roll = 1;
~~~

**Aggregate functions:** COUNT(), SUM(), AVG(), MAX(), MIN().
**Operators in WHERE:** =, <>, >, <, AND, OR, NOT, LIKE, BETWEEN, IN.`,
    bn: r`**SQL (স্ট্রাকচার্ড কোয়েরি ল্যাঙ্গুয়েজ)** হলো রিলেশনাল ডেটাবেজ তৈরি, ব্যবস্থাপনা ও কোয়েরির আদর্শ ভাষা।

**শ্রেণিবিভাগ**
- **DDL** (ডেটা ডেফিনিশন): CREATE, ALTER, DROP
- **DML** (ডেটা ম্যানিপুলেশন): SELECT, INSERT, UPDATE, DELETE
- **DCL** (ডেটা কন্ট্রোল): GRANT, REVOKE

**উদাহরণ** (STUDENT টেবিল: Roll, Name, Marks)
~~~sql
CREATE TABLE student (roll INT PRIMARY KEY, name VARCHAR(50), marks INT);

INSERT INTO student VALUES (1, 'Rahim', 85);

SELECT name, marks FROM student WHERE marks >= 80 ORDER BY marks DESC;

UPDATE student SET marks = 90 WHERE roll = 1;

DELETE FROM student WHERE roll = 1;
~~~

**অ্যাগ্রিগেট ফাংশন:** COUNT(), SUM(), AVG(), MAX(), MIN()।
**WHERE-এ ব্যবহৃত অপারেটর:** =, <>, >, <, AND, OR, NOT, LIKE, BETWEEN, IN।`,
  },
  {
    id: "db-models",
    chapter: 6,
    title: { en: "Database Models (Hierarchical, Network, Relational)", bn: "ডেটাবেজ মডেল (হায়ারার্কিক্যাল, নেটওয়ার্ক, রিলেশনাল)" },
    keywords: ["database model", "data model", "hierarchical", "network model", "relational model", "rdbms", "object oriented database", "ডেটাবেজ মডেল", "ডেটা মডেল", "হায়ারার্কিক্যাল", "নেটওয়ার্ক মডেল", "রিলেশনাল মডেল", "আরডিবিএমএস", "রিলেশনাল ডেটাবেজ"],
    questions: ["What are the database models?", "What is a relational database?", "ডেটাবেজ মডেল কয় প্রকার?", "রিলেশনাল ডেটাবেজ কী?"],
    en: r`A **database model** defines how data is organised and related.

- **Hierarchical model:** data in a **tree** (parent–child); each child has only one parent. Fast, but inflexible. Example: file/folder structure.
- **Network model:** like hierarchical but a child can have **many parents** (graph structure). More flexible, but complex.
- **Relational model:** data in **tables (relations)** linked by keys; proposed by **E. F. Codd (1970)**. Simplest and most widely used — called **RDBMS** (MySQL, Oracle, PostgreSQL, MS Access).
- **Object-oriented model:** data stored as objects.

**Why relational is popular:** simple tables, flexible queries using SQL, easy to modify, data independence.`,
    bn: r`**ডেটাবেজ মডেল** নির্ধারণ করে ডেটা কীভাবে সাজানো ও সম্পর্কযুক্ত থাকবে।

- **হায়ারার্কিক্যাল মডেল:** ডেটা **গাছের মতো** (পিতা–সন্তান) সাজানো; প্রতিটি সন্তানের একজনই পিতা। দ্রুত কিন্তু অনমনীয়। উদাহরণ: ফাইল/ফোল্ডার কাঠামো।
- **নেটওয়ার্ক মডেল:** হায়ারার্কিক্যালের মতো, তবে সন্তানের **একাধিক পিতা** থাকতে পারে (গ্রাফ কাঠামো)। বেশি নমনীয়, কিন্তু জটিল।
- **রিলেশনাল মডেল:** ডেটা **টেবিলে (রিলেশন)** থাকে এবং কী দিয়ে যুক্ত হয়; **ই. এফ. কড** (১৯৭০) প্রস্তাব করেন। সবচেয়ে সহজ ও বহুল ব্যবহৃত — একে **RDBMS** বলে (MySQL, Oracle, PostgreSQL, MS Access)।
- **অবজেক্ট-ওরিয়েন্টেড মডেল:** ডেটা অবজেক্ট আকারে সংরক্ষিত।

**রিলেশনাল মডেল জনপ্রিয় কেন:** সহজ টেবিল, SQL দিয়ে নমনীয় কোয়েরি, পরিবর্তন সহজ, ডেটা স্বাধীনতা।`,
  },
  {
    id: "db-objects",
    chapter: 6,
    title: { en: "Query, Form, Report, Sorting, Indexing, Filtering", bn: "কোয়েরি, ফর্ম, রিপোর্ট, সর্টিং, ইনডেক্সিং, ফিল্টারিং" },
    keywords: ["form", "report", "query", "sorting", "indexing", "index", "filtering", "ms access", "access", "database object", "macro", "ফর্ম", "রিপোর্ট", "সর্টিং", "ইনডেক্সিং", "ফিল্টার", "ফিল্টারিং", "এমএস অ্যাক্সেস", "অ্যাক্সেস", "ম্যাক্রো", "অবজেক্ট"],
    questions: ["What are the objects of MS Access?", "What is indexing?", "What is a database report?", "এমএস অ্যাক্সেসের অবজেক্ট কী কী?", "রিপোর্ট কী?"],
    en: r`**MS Access database objects**
- **Table:** stores the data
- **Query:** asks questions of the data; retrieves, filters, updates data
- **Form:** user-friendly screen for data entry and viewing
- **Report:** formatted printout of data (with grouping, totals)
- **Macro / Module:** automate tasks

**Sorting:** arranging records in ascending (A→Z, 0→9) or descending order.

**Indexing:** creating a special lookup structure on a field so that searching becomes much faster (like the index of a book). Slightly slows inserts/updates.

**Filtering:** showing only the records that match a criterion (e.g. Marks > 80).

**Data security measures:** passwords, user roles, encryption, regular backup.`,
    bn: r`**MS Access-এর ডেটাবেজ অবজেক্ট**
- **টেবিল:** ডেটা সংরক্ষণ করে
- **কোয়েরি:** ডেটা সম্পর্কে প্রশ্ন করে; ডেটা উদ্ধার, ফিল্টার ও হালনাগাদ করে
- **ফর্ম:** ডেটা এন্ট্রি ও দেখার ব্যবহারবান্ধব স্ক্রিন
- **রিপোর্ট:** ডেটার সুবিন্যস্ত ছাপানো রূপ (গ্রুপ ও মোটসহ)
- **ম্যাক্রো / মডিউল:** কাজ স্বয়ংক্রিয় করে

**সর্টিং:** রেকর্ডগুলোকে ঊর্ধ্বক্রম (A→Z, ০→৯) বা নিম্নক্রমে সাজানো।

**ইনডেক্সিং:** কোনো ফিল্ডে বিশেষ অনুসন্ধান কাঠামো তৈরি, যাতে খোঁজা অনেক দ্রুত হয় (বইয়ের সূচির মতো)। ইনসার্ট/আপডেট সামান্য ধীর হয়।

**ফিল্টারিং:** শর্ত (যেমন Marks > 80) পূরণকারী রেকর্ডগুলোই শুধু দেখানো।

**ডেটা নিরাপত্তার ব্যবস্থা:** পাসওয়ার্ড, ব্যবহারকারীর ভূমিকা, এনক্রিপশন, নিয়মিত ব্যাকআপ।`,
  },
  {
    id: "normalization",
    chapter: 6,
    title: { en: "Normalization (1NF, 2NF, 3NF)", bn: "নরমালাইজেশন (1NF, 2NF, 3NF)" },
    keywords: ["normalization", "normalisation", "1nf", "2nf", "3nf", "normal form", "anomaly", "নরমালাইজেশন", "নরমালাইজ", "স্বাভাবিকীকরণ", "নরমাল ফর্ম"],
    questions: ["What is normalization?", "নরমালাইজেশন কী?", "Explain 1NF 2NF 3NF"],
    en: r`**Normalization** is the process of organising tables to **reduce data redundancy** and avoid insertion, update and deletion anomalies, by splitting large tables into smaller related ones.

- **1NF (First Normal Form):** every field holds a single (atomic) value; no repeating groups.
- **2NF (Second Normal Form):** is in 1NF and **no partial dependency** — every non-key field depends on the whole primary key.
- **3NF (Third Normal Form):** is in 2NF and **no transitive dependency** — non-key fields depend only on the primary key, not on other non-key fields.

**Example:** storing the student's department name in every student row repeats data; move department data to a separate DEPARTMENT table and use DeptID as a foreign key.`,
    bn: r`**নরমালাইজেশন** হলো টেবিল সাজানোর প্রক্রিয়া, যাতে **ডেটার পুনরাবৃত্তি কমে** এবং ইনসার্ট, আপডেট ও ডিলিট অ্যানোমালি এড়ানো যায়; এজন্য বড় টেবিলকে ছোট সম্পর্কিত টেবিলে ভাগ করা হয়।

- **1NF (প্রথম নরমাল ফর্ম):** প্রতিটি ফিল্ডে একটি মাত্র (অবিভাজ্য) মান থাকে; পুনরাবৃত্ত গ্রুপ থাকে না।
- **2NF (দ্বিতীয় নরমাল ফর্ম):** 1NF-এ আছে এবং **আংশিক নির্ভরতা নেই** — প্রতিটি নন-কী ফিল্ড সম্পূর্ণ প্রাইমারি কী-এর ওপর নির্ভরশীল।
- **3NF (তৃতীয় নরমাল ফর্ম):** 2NF-এ আছে এবং **ট্রানজিটিভ নির্ভরতা নেই** — নন-কী ফিল্ড শুধু প্রাইমারি কী-এর ওপর নির্ভর করে, অন্য নন-কী ফিল্ডের ওপর নয়।

**উদাহরণ:** প্রতিটি শিক্ষার্থীর সারিতে বিভাগের নাম রাখলে ডেটা পুনরাবৃত্ত হয়; বিভাগের তথ্য আলাদা DEPARTMENT টেবিলে রেখে DeptID ফরেন কী হিসেবে ব্যবহার করুন।`,
  },
];
