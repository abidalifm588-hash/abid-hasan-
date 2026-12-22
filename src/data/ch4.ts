import type { Entry } from "./types";

const r = String.raw;

export const ch4: Entry[] = [
  {
    id: "www-internet",
    chapter: 4,
    title: { en: "World Wide Web (WWW), Website and Web Page", bn: "ওয়ার্ল্ড ওয়াইড ওয়েব (WWW), ওয়েবসাইট ও ওয়েবপেজ" },
    keywords: ["www", "world wide web", "web", "website", "web page", "webpage", "homepage", "home page", "hypertext", "ওয়ার্ল্ড ওয়াইড ওয়েব", "ওয়েব", "ওয়েবসাইট", "ওয়েবপেজ", "ওয়েব পেজ", "হোমপেজ", "হাইপারটেক্সট"],
    questions: ["What is WWW?", "What is the difference between internet and web?", "ওয়েবসাইট কী?", "WWW কী?", "ওয়েবপেজ কাকে বলে?"],
    en: r`**WWW (World Wide Web)** is a system of interlinked hypertext documents (web pages) that are accessed through the internet using a web browser. It was invented by **Tim Berners-Lee** in **1989** (at CERN).

- **Web page:** a single document written in HTML.
- **Website:** a collection of related web pages under one domain name.
- **Home page:** the first/main page of a website.
- **Hypertext:** text containing links to other documents.

**Internet vs Web:** the Internet is the huge global network (hardware); the Web is a *service* that runs on the internet. Email and FTP are other internet services.`,
    bn: r`**WWW (ওয়ার্ল্ড ওয়াইড ওয়েব)** হলো পরস্পর সংযুক্ত হাইপারটেক্সট ডকুমেন্টের (ওয়েবপেজ) সমষ্টি, যা ওয়েব ব্রাউজারের মাধ্যমে ইন্টারনেটে দেখা যায়। **টিম বার্নার্স-লি** ১৯৮৯ সালে (CERN-এ) এটি উদ্ভাবন করেন।

- **ওয়েবপেজ:** HTML-এ লেখা একটি ডকুমেন্ট।
- **ওয়েবসাইট:** একটি ডোমেইন নামের অধীনে সম্পর্কিত ওয়েবপেজের সমষ্টি।
- **হোমপেজ:** ওয়েবসাইটের প্রথম/মূল পাতা।
- **হাইপারটেক্সট:** অন্য ডকুমেন্টের লিংকযুক্ত টেক্সট।

**ইন্টারনেট বনাম ওয়েব:** ইন্টারনেট হলো বিশাল বৈশ্বিক নেটওয়ার্ক (হার্ডওয়্যার); ওয়েব হলো ইন্টারনেটে চলা একটি *সেবা*। ইমেইল ও FTP ইন্টারনেটের অন্যান্য সেবা।`,
  },
  {
    id: "browser-server-search",
    chapter: 4,
    title: { en: "Web Browser, Web Server and Search Engine", bn: "ওয়েব ব্রাউজার, ওয়েব সার্ভার ও সার্চ ইঞ্জিন" },
    keywords: ["browser", "web browser", "chrome", "firefox", "web server", "search engine", "google", "crawler", "ব্রাউজার", "ওয়েব ব্রাউজার", "ওয়েব সার্ভার", "সার্চ ইঞ্জিন", "ক্রোম", "গুগল", "অনুসন্ধান"],
    questions: ["What is a web browser?", "What is a search engine?", "ওয়েব ব্রাউজার কী?", "সার্চ ইঞ্জিন কী?", "ওয়েব সার্ভার কী?"],
    en: r`**Web browser:** software used to view web pages by interpreting HTML and displaying it. Examples: Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, Opera.

**Web server:** a computer (with software like Apache, Nginx, IIS) that stores websites and sends web pages to browsers when requested using **HTTP**.

**Search engine:** a website/software that searches the web for pages matching keywords. It works by **crawling** (bots find pages), **indexing** (storing in a database) and **ranking** results. Examples: Google, Bing, DuckDuckGo.

**How a page loads:** you type a URL → DNS finds the server's IP → the browser sends an HTTP request → server replies with HTML → the browser renders it.`,
    bn: r`**ওয়েব ব্রাউজার:** HTML ব্যাখ্যা করে ওয়েবপেজ প্রদর্শনের সফটওয়্যার। উদাহরণ: Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, Opera।

**ওয়েব সার্ভার:** এমন কম্পিউটার (Apache, Nginx, IIS-এর মতো সফটওয়্যারসহ), যা ওয়েবসাইট সংরক্ষণ করে এবং **HTTP**-র মাধ্যমে অনুরোধ পেলে ব্রাউজারে ওয়েবপেজ পাঠায়।

**সার্চ ইঞ্জিন:** এমন ওয়েবসাইট/সফটওয়্যার, যা কিওয়ার্ড অনুযায়ী ওয়েবে পেজ খোঁজে। এটি **ক্রলিং** (বট পেজ খুঁজে বের করে), **ইনডেক্সিং** (ডেটাবেজে জমা রাখা) ও ফলাফল **র‍্যাঙ্কিং** করে কাজ করে। উদাহরণ: Google, Bing, DuckDuckGo।

**পেজ লোড হওয়ার ধাপ:** URL লিখলে → DNS সার্ভারের আইপি খুঁজে দেয় → ব্রাউজার HTTP অনুরোধ পাঠায় → সার্ভার HTML ফেরত দেয় → ব্রাউজার তা প্রদর্শন করে।`,
  },
  {
    id: "url-domain-hosting",
    chapter: 4,
    title: { en: "URL, Domain Name, Web Hosting and FTP", bn: "URL, ডোমেইন নাম, ওয়েব হোস্টিং ও FTP" },
    keywords: ["url", "domain", "domain name", "web hosting", "hosting", "ftp", "uniform resource locator", "dns", "tld", "ইউআরএল", "ডোমেইন", "ডোমেইন নাম", "ওয়েব হোস্টিং", "হোস্টিং", "এফটিপি"],
    questions: ["What is a URL?", "What is a domain name?", "What is web hosting?", "URL কী?", "ডোমেইন নেম কী?", "ওয়েব হোস্টিং কী?"],
    en: r`**URL (Uniform Resource Locator):** the unique address of a resource on the web. Format: protocol://domain/path
Example: \`https://www.nctb.gov.bd/books/ict.html\`
- **https** = protocol, **www.nctb.gov.bd** = domain name, **/books/ict.html** = path/file

**Domain name:** the human-readable name of a website (e.g. google.com) that DNS converts into an IP address. Top-level domains: .com, .org, .edu, .gov, **.bd** (Bangladesh).

**Web hosting:** a service that provides space on a web server to store your website files so they are available on the internet.

**FTP (File Transfer Protocol):** protocol used to upload/download files between a computer and a server — commonly used to publish a website.`,
    bn: r`**URL (ইউনিফর্ম রিসোর্স লোকেটর):** ওয়েবে কোনো রিসোর্সের অনন্য ঠিকানা। ফরম্যাট: প্রটোকল://ডোমেইন/পথ
উদাহরণ: \`https://www.nctb.gov.bd/books/ict.html\`
- **https** = প্রটোকল, **www.nctb.gov.bd** = ডোমেইন নাম, **/books/ict.html** = পথ/ফাইল

**ডোমেইন নাম:** ওয়েবসাইটের মানুষের পাঠযোগ্য নাম (যেমন google.com), যাকে DNS আইপি অ্যাড্রেসে রূপান্তর করে। টপ-লেভেল ডোমেইন: .com, .org, .edu, .gov, **.bd** (বাংলাদেশ)।

**ওয়েব হোস্টিং:** এমন সেবা, যেখানে ওয়েব সার্ভারে জায়গা ভাড়া নিয়ে ওয়েবসাইটের ফাইল রাখা হয়, যাতে তা ইন্টারনেটে পাওয়া যায়।

**FTP (ফাইল ট্রান্সফার প্রটোকল):** কম্পিউটার ও সার্ভারের মধ্যে ফাইল আপলোড/ডাউনলোডের প্রটোকল — সাধারণত ওয়েবসাইট প্রকাশে ব্যবহৃত।`,
  },
  {
    id: "static-dynamic-website",
    chapter: 4,
    title: { en: "Static vs Dynamic Website, Web Design Steps", bn: "স্ট্যাটিক ও ডাইনামিক ওয়েবসাইট, ওয়েব ডিজাইনের ধাপ" },
    keywords: ["static website", "dynamic website", "static", "dynamic", "web design", "web development", "cms", "php", "javascript", "css", "স্ট্যাটিক", "ডাইনামিক", "স্ট্যাটিক ওয়েবসাইট", "ডাইনামিক ওয়েবসাইট", "ওয়েব ডিজাইন", "ওয়েব ডেভেলপমেন্ট"],
    questions: ["Difference between static and dynamic website", "What is web design?", "স্ট্যাটিক ও ডাইনামিক ওয়েবসাইটের পার্থক্য", "ওয়েব ডিজাইন কী?"],
    en: r`| Feature | Static website | Dynamic website |
|---|---|---|
| Content | Fixed; same for every visitor | Changes by user/time/database |
| Technology | HTML, CSS | PHP, ASP, JSP, Node.js + database |
| Update | Edit the code manually | Through admin panel/CMS |
| Speed | Faster | Slower |
| Example | Personal portfolio, brochure site | Facebook, online shop, news portal |

**Web design** is the process of planning and creating the look, layout and content of a website.

**Basic steps:** 1) planning and collecting content → 2) designing layout (sketch) → 3) writing code (HTML/CSS/JS) → 4) testing → 5) publishing (domain + hosting) → 6) maintenance.

**Technologies:** HTML = structure, CSS = style, JavaScript = behaviour.`,
    bn: r`| বৈশিষ্ট্য | স্ট্যাটিক ওয়েবসাইট | ডাইনামিক ওয়েবসাইট |
|---|---|---|
| কনটেন্ট | স্থির; সব দর্শকের জন্য একই | ব্যবহারকারী/সময়/ডেটাবেজ অনুযায়ী বদলায় |
| প্রযুক্তি | HTML, CSS | PHP, ASP, JSP, Node.js + ডেটাবেজ |
| হালনাগাদ | কোড হাতে সম্পাদনা করতে হয় | অ্যাডমিন প্যানেল/CMS দিয়ে |
| গতি | দ্রুত | তুলনামূলক ধীর |
| উদাহরণ | ব্যক্তিগত পোর্টফোলিও, পরিচিতিমূলক সাইট | Facebook, অনলাইন শপ, নিউজ পোর্টাল |

**ওয়েব ডিজাইন** হলো ওয়েবসাইটের চেহারা, বিন্যাস ও কনটেন্ট পরিকল্পনা ও তৈরির প্রক্রিয়া।

**মূল ধাপ:** ১) পরিকল্পনা ও কনটেন্ট সংগ্রহ → ২) লেআউট ডিজাইন (স্কেচ) → ৩) কোড লেখা (HTML/CSS/JS) → ৪) পরীক্ষা → ৫) প্রকাশ (ডোমেইন + হোস্টিং) → ৬) রক্ষণাবেক্ষণ।

**প্রযুক্তি:** HTML = কাঠামো, CSS = সাজসজ্জা, JavaScript = আচরণ।`,
  },
  {
    id: "html-basics",
    chapter: 4,
    title: { en: "HTML — Introduction, Structure and Tags", bn: "HTML — পরিচিতি, কাঠামো ও ট্যাগ" },
    keywords: ["html", "hypertext markup language", "tag", "tags", "html tag", "html structure", "attribute", "element", "head", "body", "title", "heading", "paragraph", "html basic", "এইচটিএমএল", "এইচ টি এম এল", "ট্যাগ", "এইচটিএমএল ট্যাগ", "অ্যাট্রিবিউট", "এলিমেন্ট", "হেডিং", "প্যারাগ্রাফ", "মার্কআপ ল্যাঙ্গুয়েজ"],
    questions: ["What is HTML?", "What is the basic structure of an HTML document?", "HTML কী?", "HTML ট্যাগ কী?", "HTML এর বেসিক কাঠামো কী?"],
    en: r`**HTML (HyperText Markup Language)** is the standard markup language used to create web pages. It uses **tags** to tell the browser how to display content. It is *not* a programming language.

**Tag:** a keyword in angle brackets. Most are in pairs: opening \`<p>\` and closing \`</p>\`. Empty tags such as \`<br>\` and \`<hr>\` have no closing tag.

**Attribute:** extra information inside the opening tag, e.g. \`<a href="url">\`.

**Basic structure**
~~~html
<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is a paragraph.</p>
  </body>
</html>
~~~

**Common tags:** \`<h1>–<h6>\` headings, \`<p>\` paragraph, \`<b>\` bold, \`<i>\` italic, \`<u>\` underline, \`<br>\` line break, \`<hr>\` horizontal line, \`<font>\`, \`<img>\`, \`<a>\`, \`<div>\`.

HTML files are saved with the extension **.html** or **.htm**.`,
    bn: r`**HTML (হাইপারটেক্সট মার্কআপ ল্যাঙ্গুয়েজ)** হলো ওয়েবপেজ তৈরির আদর্শ মার্কআপ ভাষা। কনটেন্ট কীভাবে দেখাবে তা ব্রাউজারকে জানাতে এটি **ট্যাগ** ব্যবহার করে। এটি *প্রোগ্রামিং ভাষা নয়*।

**ট্যাগ:** কোণ বন্ধনীর (angle bracket) ভেতরের কিওয়ার্ড। বেশিরভাগ জোড়ায় থাকে: খোলা \`<p>\` ও বন্ধ \`</p>\`। \`<br>\` ও \`<hr>\`-এর মতো ফাঁকা ট্যাগের বন্ধ ট্যাগ নেই।

**অ্যাট্রিবিউট:** শুরুর ট্যাগের ভেতরের অতিরিক্ত তথ্য, যেমন \`<a href="url">\`।

**মৌলিক কাঠামো**
~~~html
<!DOCTYPE html>
<html>
  <head>
    <title>আমার প্রথম পেজ</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>এটি একটি অনুচ্ছেদ।</p>
  </body>
</html>
~~~

**সাধারণ ট্যাগ:** \`<h1>–<h6>\` হেডিং, \`<p>\` অনুচ্ছেদ, \`<b>\` বোল্ড, \`<i>\` ইটালিক, \`<u>\` আন্ডারলাইন, \`<br>\` লাইন ব্রেক, \`<hr>\` আনুভূমিক রেখা, \`<font>\`, \`<img>\`, \`<a>\`, \`<div>\`।

HTML ফাইল **.html** বা **.htm** এক্সটেনশনে সংরক্ষণ করতে হয়।`,
  },
  {
    id: "html-link-image",
    chapter: 4,
    title: { en: "HTML Hyperlink, Image and Multimedia Tags", bn: "HTML-এ হাইপারলিংক, ছবি ও মাল্টিমিডিয়া ট্যাগ" },
    keywords: ["hyperlink", "link", "html&link", "html&image", "html&ছবি", "html&লিংক", "html&img", "anchor", "<a>", "href", "image", "img", "src", "alt", "audio", "video", "marquee", "bgcolor", "হাইপারলিংক", "লিংক", "অ্যাংকর", "ছবি", "ইমেজ", "অডিও", "ভিডিও", "ব্যাকগ্রাউন্ড"],
    questions: ["How to add a link in HTML?", "How to insert an image in HTML?", "HTML এ লিংক কীভাবে যোগ করে?", "HTML এ ছবি কীভাবে যোগ করে?"],
    en: r`**Hyperlink (anchor tag):** creates a clickable link.
~~~html
<a href="https://www.example.com">Visit site</a>
<a href="page2.html" target="_blank">Open in new tab</a>
<a href="mailto:me@example.com">Email me</a>
~~~
- \`href\` = destination address, \`target="_blank"\` = open in a new tab.

**Image:** \`<img>\` is an empty tag.
~~~html
<img src="photo.jpg" alt="My photo" width="200" height="150">
~~~
- \`src\` = image file path, \`alt\` = alternative text (shown if the image fails to load; helps accessibility).

**Audio / Video**
~~~html
<audio controls src="song.mp3"></audio>
<video controls width="320" src="movie.mp4"></video>
~~~

**Page background:** \`<body bgcolor="yellow">\` (or CSS \`background-color\`).`,
    bn: r`**হাইপারলিংক (অ্যাংকর ট্যাগ):** ক্লিকযোগ্য লিংক তৈরি করে।
~~~html
<a href="https://www.example.com">সাইট দেখুন</a>
<a href="page2.html" target="_blank">নতুন ট্যাবে খুলুন</a>
<a href="mailto:me@example.com">ইমেইল করুন</a>
~~~
- \`href\` = গন্তব্যের ঠিকানা, \`target="_blank"\` = নতুন ট্যাবে খোলা।

**ছবি:** \`<img>\` একটি ফাঁকা ট্যাগ।
~~~html
<img src="photo.jpg" alt="আমার ছবি" width="200" height="150">
~~~
- \`src\` = ছবির ফাইলের পথ, \`alt\` = বিকল্প লেখা (ছবি লোড না হলে দেখায়; অ্যাক্সেসিবিলিটিতে সহায়ক)।

**অডিও / ভিডিও**
~~~html
<audio controls src="song.mp3"></audio>
<video controls width="320" src="movie.mp4"></video>
~~~

**পেজের ব্যাকগ্রাউন্ড:** \`<body bgcolor="yellow">\` (অথবা CSS-এর \`background-color\`)।`,
  },
  {
    id: "html-list",
    chapter: 4,
    title: { en: "HTML Lists (ordered, unordered, definition)", bn: "HTML লিস্ট (ক্রমিক, অক্রমিক, ডেফিনিশন)" },
    keywords: ["html list", "html&list", "html&লিস্ট", "ordered list", "unordered list", "ol", "ul", "li", "<ul>", "<ol>", "definition list", "dl", "html লিস্ট", "অর্ডার্ড লিস্ট", "আনঅর্ডার্ড লিস্ট", "ক্রমিক তালিকা", "লিস্ট তৈরি"],
    questions: ["How to make a list in HTML?", "Difference between ol and ul", "HTML এ লিস্ট কীভাবে তৈরি করে?", "ordered list ও unordered list এর পার্থক্য"],
    en: r`HTML has three kinds of lists:

**1. Unordered list** (\`<ul>\`) – items with bullets.
~~~html
<ul>
  <li>Bangla</li>
  <li>English</li>
</ul>
~~~

**2. Ordered list** (\`<ol>\`) – numbered items. Attribute \`type\` = 1, A, a, I, i; \`start\` sets the first number.
~~~html
<ol type="1">
  <li>First</li>
  <li>Second</li>
</ol>
~~~

**3. Definition list** (\`<dl>\`) – terms (\`<dt>\`) and descriptions (\`<dd>\`).
~~~html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>
</dl>
~~~
Each item of \`<ul>\`/\`<ol>\` is written with \`<li>\`. Lists can be nested.`,
    bn: r`HTML-এ তিন ধরনের লিস্ট আছে:

**১. অক্রমিক লিস্ট (Unordered)** (\`<ul>\`) – বুলেটযুক্ত আইটেম।
~~~html
<ul>
  <li>বাংলা</li>
  <li>ইংরেজি</li>
</ul>
~~~

**২. ক্রমিক লিস্ট (Ordered)** (\`<ol>\`) – নম্বরযুক্ত আইটেম। \`type\` অ্যাট্রিবিউটের মান 1, A, a, I, i; \`start\` দিয়ে শুরুর নম্বর ঠিক করা যায়।
~~~html
<ol type="1">
  <li>প্রথম</li>
  <li>দ্বিতীয়</li>
</ol>
~~~

**৩. ডেফিনিশন লিস্ট** (\`<dl>\`) – শব্দ (\`<dt>\`) ও তার বর্ণনা (\`<dd>\`)।
~~~html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>
</dl>
~~~
\`<ul>\`/\`<ol>\`-এর প্রতিটি আইটেম \`<li>\` দিয়ে লিখতে হয়। লিস্ট নেস্টেড (ভেতরে লিস্ট) করা যায়।`,
  },
  {
    id: "html-table",
    chapter: 4,
    title: { en: "HTML Table", bn: "HTML টেবিল" },
    keywords: ["table", "html table", "html&table", "html&টেবিল", "এইচটিএমএল&টেবিল", "table tag", "tr", "td", "th", "<table>", "colspan", "rowspan", "border", "cellpadding", "টেবিল", "এইচটিএমএল টেবিল", "সারি", "কলাম", "কলস্প্যান", "রোস্প্যান"],
    questions: ["How to create a table in HTML?", "What is colspan and rowspan?", "HTML এ টেবিল কীভাবে তৈরি করে?", "colspan ও rowspan কী?"],
    en: r`A table is made with **\`<table>\`**, rows with **\`<tr>\`**, header cells with **\`<th>\`** and data cells with **\`<td>\`**.

~~~html
<table border="1">
  <tr>
    <th>Name</th>
    <th>Marks</th>
  </tr>
  <tr>
    <td>Rahim</td>
    <td>85</td>
  </tr>
  <tr>
    <td colspan="2">End of table</td>
  </tr>
</table>
~~~

**Attributes**
- \`border\` – border thickness
- \`cellpadding\` – space inside a cell; \`cellspacing\` – space between cells
- \`colspan\` – a cell spans several **columns**
- \`rowspan\` – a cell spans several **rows**
- \`width\`, \`height\`, \`bgcolor\`, \`align\`
- \`<caption>\` gives the table a title.`,
    bn: r`টেবিল তৈরি হয় **\`<table>\`** দিয়ে, সারি **\`<tr>\`** দিয়ে, হেডার ঘর **\`<th>\`** দিয়ে এবং ডেটা ঘর **\`<td>\`** দিয়ে।

~~~html
<table border="1">
  <tr>
    <th>নাম</th>
    <th>নম্বর</th>
  </tr>
  <tr>
    <td>রহিম</td>
    <td>85</td>
  </tr>
  <tr>
    <td colspan="2">টেবিলের শেষ</td>
  </tr>
</table>
~~~

**অ্যাট্রিবিউট**
- \`border\` – বর্ডারের পুরুত্ব
- \`cellpadding\` – ঘরের ভেতরের ফাঁকা জায়গা; \`cellspacing\` – ঘরগুলোর মধ্যবর্তী ফাঁক
- \`colspan\` – একটি ঘর একাধিক **কলাম** জুড়ে থাকে
- \`rowspan\` – একটি ঘর একাধিক **সারি** জুড়ে থাকে
- \`width\`, \`height\`, \`bgcolor\`, \`align\`
- \`<caption>\` টেবিলের শিরোনাম দেয়।`,
  },
  {
    id: "html-form",
    chapter: 4,
    title: { en: "HTML Form and Input Elements", bn: "HTML ফর্ম ও ইনপুট এলিমেন্ট" },
    keywords: ["form", "html form", "html&form", "html&ফর্ম", "এইচটিএমএল&ফর্ম", "input", "textbox", "radio button", "checkbox", "submit", "select", "textarea", "action", "method", "<form>", "ফর্ম", "এইচটিএমএল ফর্ম", "ইনপুট", "রেডিও বাটন", "চেকবক্স", "সাবমিট", "টেক্সটএরিয়া"],
    questions: ["How to create a form in HTML?", "What are the input types in HTML?", "HTML এ ফর্ম কীভাবে তৈরি করে?", "ইনপুট টাইপ কী কী?"],
    en: r`A **form** collects user data and sends it to a server. It uses the \`<form>\` tag with attributes \`action\` (where to send) and \`method\` (GET or POST).

~~~html
<form action="submit.php" method="post">
  Name: <input type="text" name="name"><br>
  Password: <input type="password" name="pass"><br>
  Gender:
  <input type="radio" name="g" value="m"> Male
  <input type="radio" name="g" value="f"> Female<br>
  Hobby: <input type="checkbox" name="h" value="read"> Reading<br>
  Country:
  <select name="c">
    <option>Bangladesh</option>
    <option>India</option>
  </select><br>
  Message: <textarea name="msg" rows="3" cols="20"></textarea><br>
  <input type="submit" value="Send">
  <input type="reset" value="Clear">
</form>
~~~

**Input types:** text, password, radio, checkbox, submit, reset, button, email, number, date, file.

**GET vs POST:** GET shows data in the URL (limited, less secure); POST sends data hidden in the body (secure, no size limit).`,
    bn: r`**ফর্ম** ব্যবহারকারীর তথ্য সংগ্রহ করে সার্ভারে পাঠায়। \`<form>\` ট্যাগে \`action\` (কোথায় পাঠাবে) ও \`method\` (GET বা POST) অ্যাট্রিবিউট থাকে।

~~~html
<form action="submit.php" method="post">
  নাম: <input type="text" name="name"><br>
  পাসওয়ার্ড: <input type="password" name="pass"><br>
  লিঙ্গ:
  <input type="radio" name="g" value="m"> ছেলে
  <input type="radio" name="g" value="f"> মেয়ে<br>
  শখ: <input type="checkbox" name="h" value="read"> বই পড়া<br>
  দেশ:
  <select name="c">
    <option>বাংলাদেশ</option>
    <option>ভারত</option>
  </select><br>
  বার্তা: <textarea name="msg" rows="3" cols="20"></textarea><br>
  <input type="submit" value="পাঠান">
  <input type="reset" value="মুছুন">
</form>
~~~

**ইনপুট টাইপ:** text, password, radio, checkbox, submit, reset, button, email, number, date, file।

**GET বনাম POST:** GET ডেটা URL-এ দেখায় (সীমিত, কম নিরাপদ); POST ডেটা লুকিয়ে বডিতে পাঠায় (নিরাপদ, আকারের সীমা নেই)।`,
  },
  {
    id: "css-basics",
    chapter: 4,
    title: { en: "CSS and JavaScript basics", bn: "CSS ও JavaScript-এর প্রাথমিক ধারণা" },
    keywords: ["css", "cascading style sheet", "style", "stylesheet", "selector", "color", "font", "javascript", "js", "script", "<style>", "<script>", "সিএসএস", "স্টাইল", "স্টাইল শিট", "জাভাস্ক্রিপ্ট", "স্ক্রিপ্ট"],
    questions: ["What is CSS?", "What is JavaScript?", "সিএসএস কী?", "জাভাস্ক্রিপ্ট কী?", "Types of CSS"],
    en: r`**CSS (Cascading Style Sheets)** controls the look (colour, font, layout) of HTML elements, separating design from content.

**Syntax:** selector { property: value; }
~~~css
h1 { color: red; font-size: 24px; }
~~~

**Three ways to add CSS**
1. **Inline:** \`<p style="color:blue">\`
2. **Internal:** inside \`<style>\` in \`<head>\`
3. **External:** a separate .css file linked with \`<link rel="stylesheet" href="style.css">\`

**JavaScript** is a client-side scripting language that makes web pages interactive (validation, animation, events). Added with \`<script>\` tag:
~~~html
<script>
  alert("Welcome!");
</script>
~~~`,
    bn: r`**CSS (ক্যাসকেডিং স্টাইল শিট)** HTML এলিমেন্টের চেহারা (রং, ফন্ট, বিন্যাস) নিয়ন্ত্রণ করে এবং ডিজাইনকে কনটেন্ট থেকে আলাদা রাখে।

**সিনট্যাক্স:** সিলেক্টর { প্রপার্টি: মান; }
~~~css
h1 { color: red; font-size: 24px; }
~~~

**CSS যুক্ত করার তিন উপায়**
১. **ইনলাইন:** \`<p style="color:blue">\`
২. **ইন্টারনাল:** \`<head>\`-এর ভেতর \`<style>\` ট্যাগে
৩. **এক্সটার্নাল:** আলাদা .css ফাইল, \`<link rel="stylesheet" href="style.css">\` দিয়ে যুক্ত

**জাভাস্ক্রিপ্ট** হলো ক্লায়েন্ট-সাইড স্ক্রিপ্টিং ভাষা, যা ওয়েবপেজকে ইন্টারঅ্যাকটিভ করে (ভ্যালিডেশন, অ্যানিমেশন, ইভেন্ট)। \`<script>\` ট্যাগ দিয়ে যুক্ত করা হয়:
~~~html
<script>
  alert("স্বাগতম!");
</script>
~~~`,
  },
];
