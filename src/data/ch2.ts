import type { Entry } from "./types";

const r = String.raw;

export const ch2: Entry[] = [
  {
    id: "data-communication",
    chapter: 2,
    title: { en: "Data Communication and its Components", bn: "ডেটা কমিউনিকেশন ও এর উপাদান" },
    keywords: ["data communication", "components of data communication", "sender", "receiver", "ডেটা কমিউনিকেশন", "উপাত্ত যোগাযোগ", "ডেটা যোগাযোগ", "প্রেরক", "প্রাপক"],
    questions: ["What is data communication?", "Components of data communication", "ডেটা কমিউনিকেশন কী?", "ডেটা কমিউনিকেশনের উপাদান কী কী?"],
    en: r`**Data communication** is the exchange of data (text, audio, video, image) between two or more devices through a transmission medium such as wire or wireless.

**Five components**
1. **Sender** – the device that sends the message
2. **Receiver** – the device that receives it
3. **Message** – the data to be communicated
4. **Medium** – the path (cable, radio wave, fibre)
5. **Protocol** – the set of rules that both sides follow

**Effectiveness depends on:** delivery, accuracy, timeliness and low jitter.`,
    bn: r`**ডেটা কমিউনিকেশন** হলো তার বা বেতার মাধ্যমে দুই বা ততোধিক ডিভাইসের মধ্যে ডেটা (টেক্সট, অডিও, ভিডিও, ছবি) আদান-প্রদান।

**পাঁচটি উপাদান**
১. **প্রেরক (Sender)** – যে ডিভাইস বার্তা পাঠায়
২. **প্রাপক (Receiver)** – যে ডিভাইস বার্তা গ্রহণ করে
৩. **বার্তা (Message)** – যে ডেটা আদান-প্রদান হয়
৪. **মাধ্যম (Medium)** – যে পথে ডেটা যায় (ক্যাবল, রেডিও তরঙ্গ, ফাইবার)
৫. **প্রটোকল (Protocol)** – উভয় পক্ষের মেনে চলা নিয়মাবলি

**কার্যকারিতা নির্ভর করে:** সঠিক গন্তব্যে পৌঁছানো, নির্ভুলতা, সময়মতো পৌঁছানো ও জিটার কম থাকার ওপর।`,
  },
  {
    id: "transmission-modes",
    chapter: 2,
    title: { en: "Data Transmission Modes (Simplex, Half-duplex, Full-duplex)", bn: "ডেটা ট্রান্সমিশন মোড (সিমপ্লেক্স, হাফ-ডুপ্লেক্স, ফুল-ডুপ্লেক্স)" },
    keywords: ["simplex", "half duplex", "half-duplex", "full duplex", "full-duplex", "transmission mode", "data transmission mode", "সিমপ্লেক্স", "হাফ ডুপ্লেক্স", "হাফ-ডুপ্লেক্স", "ফুল ডুপ্লেক্স", "ফুল-ডুপ্লেক্স", "ডুপ্লেক্স", "ট্রান্সমিশন মোড", "ডেটা ট্রান্সমিশন মোড"],
    questions: ["What are the data transmission modes?", "Difference between simplex and duplex", "ডেটা ট্রান্সমিশন মোড কয় প্রকার?", "সিমপ্লেক্স ও ডুপ্লেক্সের পার্থক্য"],
    en: r`The direction of data flow between two devices is called the **transmission mode**. There are three types:

| Mode | Direction | Example |
|---|---|---|
| **Simplex** | One way only | Radio, TV broadcast, keyboard → computer |
| **Half-duplex** | Both ways, but one at a time | Walkie-talkie, CB radio |
| **Full-duplex** | Both ways at the same time | Telephone, mobile phone, video call |

**Remember:** Full-duplex gives the highest efficiency because the channel bandwidth is used in both directions at once.`,
    bn: r`দুটি ডিভাইসের মধ্যে ডেটা প্রবাহের দিককে **ট্রান্সমিশন মোড** বলে। এটি তিন প্রকার:

| মোড | দিক | উদাহরণ |
|---|---|---|
| **সিমপ্লেক্স** | শুধু একমুখী | রেডিও, টিভি সম্প্রচার, কীবোর্ড → কম্পিউটার |
| **হাফ-ডুপ্লেক্স** | দ্বিমুখী, তবে একসাথে নয় | ওয়াকি-টকি, সিবি রেডিও |
| **ফুল-ডুপ্লেক্স** | দ্বিমুখী ও একই সময়ে | টেলিফোন, মোবাইল ফোন, ভিডিও কল |

**মনে রাখুন:** ফুল-ডুপ্লেক্সে একই সময়ে উভয় দিকে ডেটা যায় বলে এটি সবচেয়ে কার্যকর।`,
  },
  {
    id: "bandwidth-speed",
    chapter: 2,
    title: { en: "Bandwidth, bps and Baud Rate", bn: "ব্যান্ডউইথ, bps ও বড রেট" },
    keywords: ["bandwidth", "bps", "baud", "baud rate", "data transfer rate", "data transmission speed", "kbps", "mbps", "ব্যান্ডউইথ", "বড রেট", "বিপিএস", "ডেটা ট্রান্সমিশন স্পিড", "ডেটা স্পিড", "গতি"],
    questions: ["What is bandwidth?", "What is baud rate?", "ব্যান্ডউইথ কী?", "বড রেট কী?", "bps কী?"],
    en: r`**Bandwidth** is the amount of data that can be transmitted through a communication channel in one second. It is measured in **bits per second (bps)**.

**Units**
- 1 Kbps = 1,000 bps
- 1 Mbps = 1,000 Kbps
- 1 Gbps = 1,000 Mbps

**Baud rate** is the number of signal changes (signal units) per second on the line. If each signal carries 1 bit, baud rate = bps; with multi-level signals, **bps = baud × bits per signal**.

**Types by bandwidth:** narrowband (low speed, up to 300 bps), voiceband (medium), broadband (high speed, e.g. fibre).`,
    bn: r`**ব্যান্ডউইথ** হলো কোনো যোগাযোগ চ্যানেল দিয়ে প্রতি সেকেন্ডে যে পরিমাণ ডেটা পাঠানো যায়। এটি **বিট প্রতি সেকেন্ড (bps)** এককে মাপা হয়।

**একক**
- ১ Kbps = ১,০০০ bps
- ১ Mbps = ১,০০০ Kbps
- ১ Gbps = ১,০০০ Mbps

**বড রেট (Baud rate)** হলো প্রতি সেকেন্ডে লাইনে সিগন্যালের পরিবর্তনের সংখ্যা। প্রতি সিগন্যালে ১ বিট থাকলে বড রেট = bps; বহুস্তর সিগন্যালে **bps = বড রেট × প্রতি সিগন্যালের বিট সংখ্যা**।

**ব্যান্ডউইথের প্রকার:** ন্যারোব্যান্ড (কম গতি, ৩০০ bps পর্যন্ত), ভয়েসব্যান্ড (মাঝারি), ব্রডব্যান্ড (উচ্চ গতি, যেমন ফাইবার)।`,
  },
  {
    id: "wired-media",
    chapter: 2,
    title: { en: "Wired Transmission Media (Twisted pair, Coaxial, Optical Fibre)", bn: "তারযুক্ত মাধ্যম (টুইস্টেড পেয়ার, কো-অ্যাক্সিয়াল, অপটিক্যাল ফাইবার)" },
    keywords: ["twisted pair", "light pulse", "light pulses", "total internal reflection", "glass fibre", "cladding", "coaxial", "optical fibre", "optical fiber", "fiber optic", "fibre optic", "utp", "stp", "wired media", "guided media", "transmission media", "communication media", "টুইস্টেড পেয়ার", "কো-অ্যাক্সিয়াল", "কোএক্সিয়াল", "অপটিক্যাল ফাইবার", "ফাইবার অপটিক", "তারযুক্ত মাধ্যম", "গাইডেড মিডিয়া", "ট্রান্সমিশন মিডিয়া", "যোগাযোগ মাধ্যম"],
    questions: ["What are the types of transmission media?", "What is optical fibre?", "Advantages of fibre optic cable", "অপটিক্যাল ফাইবার কী?", "ডেটা ট্রান্সমিশন মিডিয়া কত প্রকার?"],
    en: r`Transmission media are of two types: **wired (guided)** and **wireless (unguided)**.

**Wired media**
1. **Twisted pair cable** – two insulated copper wires twisted together. Types: **UTP** (unshielded, used in LAN, telephone) and **STP** (shielded). Cheap, but short range and noise-prone.
2. **Coaxial cable** – a central copper conductor, insulator, metal shield and outer jacket. Used for cable TV and older LAN. Higher bandwidth than twisted pair.
3. **Optical fibre** – glass/plastic thread that carries data as **light pulses** using *total internal reflection*. Parts: core, cladding, jacket.

**Advantages of optical fibre:** very high speed and bandwidth, no electromagnetic interference, low signal loss, very secure, light weight. **Disadvantage:** expensive and hard to install/repair.`,
    bn: r`ট্রান্সমিশন মাধ্যম দুই প্রকার: **তারযুক্ত (গাইডেড)** ও **তারবিহীন (আনগাইডেড)**।

**তারযুক্ত মাধ্যম**
১. **টুইস্টেড পেয়ার ক্যাবল** – দুটি অন্তরিত তামার তার পরস্পর পেঁচানো। প্রকার: **UTP** (শিল্ডবিহীন; LAN ও টেলিফোনে ব্যবহৃত) এবং **STP** (শিল্ডযুক্ত)। সস্তা, কিন্তু কম দূরত্ব ও নয়েজপ্রবণ।
২. **কো-অ্যাক্সিয়াল ক্যাবল** – মাঝে তামার পরিবাহী, অন্তরক, ধাতব শিল্ড ও বাইরের আবরণ। ক্যাবল টিভি ও পুরনো LAN-এ ব্যবহৃত। টুইস্টেড পেয়ারের চেয়ে বেশি ব্যান্ডউইথ।
৩. **অপটিক্যাল ফাইবার** – কাচ/প্লাস্টিকের সরু সুতা, যেখানে *পূর্ণ অভ্যন্তরীণ প্রতিফলনের* মাধ্যমে **আলোর পালস** হিসেবে ডেটা যায়। অংশ: কোর, ক্ল্যাডিং, জ্যাকেট।

**অপটিক্যাল ফাইবারের সুবিধা:** অত্যন্ত উচ্চ গতি ও ব্যান্ডউইথ, তড়িৎচৌম্বকীয় বাধামুক্ত, সিগন্যাল ক্ষয় কম, খুব নিরাপদ, হালকা। **অসুবিধা:** ব্যয়বহুল এবং স্থাপন/মেরামত কঠিন।`,
  },
  {
    id: "wireless-media",
    chapter: 2,
    title: { en: "Wireless Media (Radio wave, Microwave, Infrared, Satellite)", bn: "তারবিহীন মাধ্যম (রেডিও ওয়েভ, মাইক্রোওয়েভ, ইনফ্রারেড, স্যাটেলাইট)" },
    keywords: ["wireless media", "unguided media", "radio wave", "microwave", "infrared", "satellite", "satellite communication", "তারবিহীন মাধ্যম", "আনগাইডেড", "রেডিও ওয়েভ", "রেডিও তরঙ্গ", "মাইক্রোওয়েভ", "ইনফ্রারেড", "স্যাটেলাইট", "কৃত্রিম উপগ্রহ", "উপগ্রহ"],
    questions: ["What is microwave transmission?", "What is satellite communication?", "মাইক্রোওয়েভ কী?", "স্যাটেলাইট যোগাযোগ কী?"],
    en: r`**Wireless (unguided) media** send data through the air or space as electromagnetic waves.

- **Radio waves:** 3 kHz – 1 GHz, travel in all directions, pass through walls. Used in FM/AM radio, TV, cordless phones.
- **Microwaves:** 1 GHz – 300 GHz, need **line-of-sight** (towers every ~50 km). Used in mobile networks, point-to-point links.
- **Infrared:** short range, cannot pass walls. Used in TV remote, short-range device links.
- **Satellite communication:** a ground station sends a signal (*uplink*) to a satellite in orbit, which amplifies and returns it (*downlink*) to another station. Used for TV broadcast, GPS, weather and international calls. **Bangabandhu Satellite-1** (launched 2018) is Bangladesh's first geostationary communication satellite.`,
    bn: r`**তারবিহীন (আনগাইডেড) মাধ্যমে** তড়িৎচৌম্বকীয় তরঙ্গ হিসেবে বাতাস বা মহাকাশের মধ্য দিয়ে ডেটা যায়।

- **রেডিও তরঙ্গ:** ৩ kHz – ১ GHz, সব দিকে ছড়ায়, দেয়াল ভেদ করতে পারে। এফএম/এএম রেডিও, টিভি, কর্ডলেস ফোনে ব্যবহৃত।
- **মাইক্রোওয়েভ:** ১ GHz – ৩০০ GHz, **সরাসরি দৃষ্টিসীমা (line-of-sight)** দরকার (প্রায় ৫০ কিমি পরপর টাওয়ার)। মোবাইল নেটওয়ার্ক ও পয়েন্ট-টু-পয়েন্ট সংযোগে ব্যবহৃত।
- **ইনফ্রারেড:** স্বল্প দূরত্ব, দেয়াল ভেদ করে না। টিভি রিমোট ও কাছাকাছি ডিভাইসের সংযোগে ব্যবহৃত।
- **স্যাটেলাইট যোগাযোগ:** ভূ-কেন্দ্র থেকে কক্ষপথে থাকা স্যাটেলাইটে সিগন্যাল পাঠানো হয় (*আপলিংক*), স্যাটেলাইট তা বিবর্ধিত করে অন্য কেন্দ্রে ফেরত পাঠায় (*ডাউনলিংক*)। টিভি সম্প্রচার, জিপিএস, আবহাওয়া ও আন্তর্জাতিক ফোনকলে ব্যবহৃত। **বঙ্গবন্ধু স্যাটেলাইট-১** (২০১৮ সালে উৎক্ষেপিত) বাংলাদেশের প্রথম geostationary যোগাযোগ উপগ্রহ।`,
  },
  {
    id: "network-topology",
    chapter: 2,
    title: { en: "Network Topology (Bus, Star, Ring, Mesh, Tree)", bn: "নেটওয়ার্ক টপোলজি (বাস, স্টার, রিং, মেশ, ট্রি)" },
    keywords: ["topology", "network topology", "bus topology", "star topology", "ring topology", "mesh topology", "tree topology", "hybrid topology", "টপোলজি", "নেটওয়ার্ক টপোলজি", "বাস টপোলজি", "স্টার টপোলজি", "রিং টপোলজি", "মেশ টপোলজি", "ট্রি টপোলজি"],
    questions: ["What is network topology?", "Explain star topology", "Advantages of mesh topology", "টপোলজি কী?", "স্টার টপোলজি কী?"],
    en: r`**Topology** is the geometric arrangement of computers/devices (nodes) and links in a network.

| Topology | Layout | Advantage | Disadvantage |
|---|---|---|---|
| **Bus** | All nodes on one backbone cable | Cheap, easy | Backbone failure stops all; slow with traffic |
| **Star** | All nodes connected to a central hub/switch | Easy to add/remove nodes; one node failure doesn't affect others | Central device failure stops all |
| **Ring** | Nodes form a closed loop | Equal access, orderly | One break can stop the network |
| **Mesh** | Every node linked to every other (n(n-1)/2 links) | Very reliable, secure | Very costly, complex |
| **Tree** | Hierarchy of star networks | Scalable, easy to manage | Depends on root/backbone |

**Hybrid** topology combines two or more topologies. The most common topology in modern LANs is **star**.`,
    bn: r`**টপোলজি** হলো নেটওয়ার্কে কম্পিউটার/ডিভাইস (নোড) ও লিংকের জ্যামিতিক বিন্যাস।

| টপোলজি | বিন্যাস | সুবিধা | অসুবিধা |
|---|---|---|---|
| **বাস** | সব নোড একটি মূল ক্যাবলে যুক্ত | সস্তা, সহজ | মূল ক্যাবল নষ্ট হলে সব বন্ধ; ট্রাফিক বাড়লে ধীর |
| **স্টার** | সব নোড কেন্দ্রীয় হাব/সুইচে যুক্ত | নোড যোগ/বাদ সহজ; একটি নোড নষ্ট হলে অন্যরা চলে | কেন্দ্রীয় ডিভাইস নষ্ট হলে সব বন্ধ |
| **রিং** | নোডগুলো বদ্ধ বৃত্তাকার | সমান সুযোগ, সুশৃঙ্খল | একটি জায়গায় ছিঁড়লে নেটওয়ার্ক বন্ধ হতে পারে |
| **মেশ** | প্রতিটি নোড অন্য সব নোডের সাথে যুক্ত (n(n-1)/2 লিংক) | অত্যন্ত নির্ভরযোগ্য, নিরাপদ | খুব ব্যয়বহুল ও জটিল |
| **ট্রি** | স্টার নেটওয়ার্কের ক্রমস্তর | সম্প্রসারণযোগ্য, পরিচালনা সহজ | রুট/ব্যাকবোনের ওপর নির্ভরশীল |

দুই বা ততোধিক টপোলজি মিলিয়ে হয় **হাইব্রিড** টপোলজি। আধুনিক LAN-এ সবচেয়ে প্রচলিত টপোলজি **স্টার**।`,
  },
  {
    id: "network-types",
    chapter: 2,
    title: { en: "Types of Networks (LAN, MAN, WAN, PAN)", bn: "নেটওয়ার্কের প্রকারভেদ (LAN, MAN, WAN, PAN)" },
    keywords: ["lan", "man", "wan", "pan", "local area network", "metropolitan area network", "wide area network", "personal area network", "types of network", "computer network", "network", "লান", "ম্যান", "ওয়ান", "ল্যান", "নেটওয়ার্ক", "কম্পিউটার নেটওয়ার্ক", "স্থানীয় নেটওয়ার্ক", "নেটওয়ার্কের প্রকারভেদ"],
    questions: ["What is a computer network?", "Difference between LAN, MAN and WAN", "LAN কী?", "WAN কী?", "কম্পিউটার নেটওয়ার্ক কী?"],
    en: r`A **computer network** is a group of interconnected computers and devices that share data, hardware and software resources.

| Type | Full form | Area covered | Example |
|---|---|---|---|
| **PAN** | Personal Area Network | A few metres (~10 m) | Bluetooth between phone and headphone |
| **LAN** | Local Area Network | A room, building, campus (up to ~1-2 km) | School computer lab |
| **MAN** | Metropolitan Area Network | A city (up to ~50-100 km) | Cable TV network, city-wide ISP |
| **WAN** | Wide Area Network | Country / world | The Internet |

**Benefits of networking:** resource sharing (printer, files), fast communication, centralised data, lower cost, backup and security.`,
    bn: r`**কম্পিউটার নেটওয়ার্ক** হলো পরস্পর সংযুক্ত একাধিক কম্পিউটার ও ডিভাইসের সমষ্টি, যারা ডেটা, হার্ডওয়্যার ও সফটওয়্যার রিসোর্স শেয়ার করে।

| ধরন | পূর্ণরূপ | আওতা | উদাহরণ |
|---|---|---|---|
| **PAN** | পার্সোনাল এরিয়া নেটওয়ার্ক | কয়েক মিটার (~১০ মি) | ফোন ও হেডফোনের ব্লুটুথ সংযোগ |
| **LAN** | লোকাল এরিয়া নেটওয়ার্ক | কক্ষ, ভবন, ক্যাম্পাস (প্রায় ১-২ কিমি) | স্কুলের কম্পিউটার ল্যাব |
| **MAN** | মেট্রোপলিটন এরিয়া নেটওয়ার্ক | একটি শহর (প্রায় ৫০-১০০ কিমি) | ক্যাবল টিভি নেটওয়ার্ক, শহরব্যাপী ISP |
| **WAN** | ওয়াইড এরিয়া নেটওয়ার্ক | দেশ/বিশ্ব | ইন্টারনেট |

**নেটওয়ার্কিংয়ের সুবিধা:** রিসোর্স শেয়ারিং (প্রিন্টার, ফাইল), দ্রুত যোগাযোগ, কেন্দ্রীয় ডেটা, কম খরচ, ব্যাকআপ ও নিরাপত্তা।`,
  },
  {
    id: "network-devices",
    chapter: 2,
    title: { en: "Network Devices (Modem, Hub, Switch, Router, Bridge, Gateway, Repeater, NIC)", bn: "নেটওয়ার্ক ডিভাইস (মডেম, হাব, সুইচ, রাউটার, ব্রিজ, গেটওয়ে, রিপিটার, NIC)" },
    keywords: ["modem", "hub", "switch", "router", "bridge", "gateway", "repeater", "nic", "network card", "network devices", "network interface card", "মডেম", "হাব", "সুইচ", "রাউটার", "ব্রিজ", "গেটওয়ে", "রিপিটার", "নেটওয়ার্ক ডিভাইস", "নেটওয়ার্ক কার্ড", "মডুলেশন", "ডেমডুলেশন"],
    questions: ["What is a modem?", "Difference between hub and switch", "What is a router?", "মডেম কী?", "রাউটার কী?", "হাব ও সুইচের পার্থক্য কী?"],
    en: r`- **Modem (Modulator + Demodulator):** converts digital signals to analog for transmission over telephone lines (*modulation*) and back to digital (*demodulation*).
- **NIC (Network Interface Card):** hardware card that connects a computer to a network; has a unique **MAC address**.
- **Hub:** basic device that broadcasts incoming data to all connected ports. No intelligence.
- **Switch:** sends data only to the intended port using MAC addresses — faster and more secure than a hub.
- **Router:** connects different networks and finds the best path for packets using **IP addresses**. Your home Wi-Fi box is a router.
- **Bridge:** connects two LAN segments of the same type and filters traffic.
- **Repeater:** regenerates/amplifies weak signals to extend distance.
- **Gateway:** connects networks that use different protocols; translates between them.`,
    bn: r`- **মডেম (Modulator + Demodulator):** ডিজিটাল সিগন্যালকে অ্যানালগে রূপান্তর করে টেলিফোন লাইনে পাঠায় (*মডুলেশন*) এবং আবার ডিজিটালে ফেরত আনে (*ডেমডুলেশন*)।
- **NIC (নেটওয়ার্ক ইন্টারফেস কার্ড):** কম্পিউটারকে নেটওয়ার্কে যুক্ত করার হার্ডওয়্যার কার্ড; এর একটি অনন্য **MAC অ্যাড্রেস** থাকে।
- **হাব:** আসা ডেটা সংযুক্ত সব পোর্টে ছড়িয়ে (broadcast) দেয়। কোনো বুদ্ধিমত্তা নেই।
- **সুইচ:** MAC অ্যাড্রেস দেখে শুধু নির্দিষ্ট পোর্টে ডেটা পাঠায় — হাবের চেয়ে দ্রুত ও নিরাপদ।
- **রাউটার:** ভিন্ন নেটওয়ার্ক যুক্ত করে এবং **IP অ্যাড্রেস** দেখে প্যাকেটের সেরা পথ নির্ধারণ করে। ঘরের Wi-Fi বক্সটি একটি রাউটার।
- **ব্রিজ:** একই ধরনের দুটি LAN অংশ যুক্ত করে এবং ট্রাফিক ছেঁকে দেয়।
- **রিপিটার:** দুর্বল সিগন্যাল পুনরুৎপাদন/বিবর্ধন করে দূরত্ব বাড়ায়।
- **গেটওয়ে:** ভিন্ন প্রটোকলের নেটওয়ার্ক যুক্ত করে এবং তাদের মধ্যে অনুবাদ করে।`,
  },
  {
    id: "wifi-bluetooth",
    chapter: 2,
    title: { en: "Wi-Fi, Bluetooth, WiMAX, NFC", bn: "ওয়াই-ফাই, ব্লুটুথ, ওয়াইম্যাক্স, NFC" },
    keywords: ["wifi", "wi-fi", "wi fi", "bluetooth", "wimax", "wi-max", "nfc", "wireless network", "wlan", "ওয়াই-ফাই", "ওয়াইফাই", "ব্লুটুথ", "ওয়াইম্যাক্স", "ওয়াইম্যাক্স", "ওয়্যারলেস নেটওয়ার্ক"],
    questions: ["What is Wi-Fi?", "What is Bluetooth?", "What is WiMAX?", "ওয়াই-ফাই কী?", "ব্লুটুথ কী?"],
    en: r`- **Wi-Fi (Wireless Fidelity):** wireless LAN technology (IEEE 802.11) that connects devices to the internet through radio waves, usually using an access point/router. Range ≈ 30–100 m, frequency 2.4 GHz / 5 GHz.
- **Bluetooth:** short-range (≈10 m) wireless technology (IEEE 802.15) for connecting phones, headsets, keyboards, etc. Works at 2.4 GHz and forms a PAN.
- **WiMAX (Worldwide Interoperability for Microwave Access):** wireless broadband technology (IEEE 802.16) covering up to ~50 km — suitable for MAN and rural internet.
- **NFC (Near Field Communication):** very short range (≈4 cm) used for contactless payment and ID cards.

**Remember:** Wi-Fi → LAN, Bluetooth → PAN, WiMAX → MAN.`,
    bn: r`- **ওয়াই-ফাই (Wireless Fidelity):** বেতার LAN প্রযুক্তি (IEEE 802.11), যা রেডিও তরঙ্গের মাধ্যমে, সাধারণত অ্যাকসেস পয়েন্ট/রাউটার দিয়ে, ডিভাইসকে ইন্টারনেটে যুক্ত করে। পরিসর ≈ ৩০–১০০ মিটার, ফ্রিকোয়েন্সি ২.৪ GHz / ৫ GHz।
- **ব্লুটুথ:** স্বল্প দূরত্বের (≈১০ মিটার) বেতার প্রযুক্তি (IEEE 802.15), যা ফোন, হেডসেট, কীবোর্ড ইত্যাদি যুক্ত করে। ২.৪ GHz-এ কাজ করে এবং PAN গঠন করে।
- **ওয়াইম্যাক্স (Worldwide Interoperability for Microwave Access):** বেতার ব্রডব্যান্ড প্রযুক্তি (IEEE 802.16), প্রায় ৫০ কিমি পর্যন্ত আওতা — MAN ও গ্রামাঞ্চলে ইন্টারনেটের জন্য উপযোগী।
- **NFC (Near Field Communication):** অতি স্বল্প দূরত্বের (≈৪ সেমি) প্রযুক্তি; কন্টাক্টলেস পেমেন্ট ও আইডি কার্ডে ব্যবহৃত।

**মনে রাখুন:** Wi-Fi → LAN, ব্লুটুথ → PAN, ওয়াইম্যাক্স → MAN।`,
  },
  {
    id: "mobile-generations",
    chapter: 2,
    title: { en: "Mobile Communication Generations (1G to 5G), GSM, CDMA", bn: "মোবাইল যোগাযোগের প্রজন্ম (1G থেকে 5G), GSM, CDMA" },
    keywords: ["1g", "2g", "3g", "4g", "5g", "gsm", "cdma", "lte", "cellular", "mobile generation", "mobile communication", "cellular network", "mobile phone", "মোবাইল", "মোবাইল যোগাযোগ", "প্রজন্ম", "সেলুলার", "মোবাইল ফোন", "জিএসএম", "সিডিএমএ", "৫জি", "৪জি", "৩জি", "২জি", "১জি"],
    questions: ["What are the generations of mobile communication?", "Difference between 3G and 4G", "What is GSM?", "মোবাইল যোগাযোগের প্রজন্ম কয়টি?", "5G কী?"],
    en: r`| Generation | Technology | Key feature |
|---|---|---|
| **1G** | Analog (AMPS) | Voice calls only |
| **2G** | Digital (GSM, CDMA) | Voice + SMS, MMS |
| **3G** | UMTS/WCDMA | Mobile internet, video call |
| **4G** | LTE / WiMAX | High-speed broadband (up to 100 Mbps–1 Gbps), HD streaming |
| **5G** | New Radio (NR) | Very high speed (~1–10 Gbps), ultra-low latency, supports IoT |

**Cellular network:** the area is divided into **cells**, each served by a base station (BTS), so frequencies can be reused.

**GSM** (Global System for Mobile communication) uses a SIM card and TDMA/FDMA; **CDMA** (Code Division Multiple Access) separates users by unique codes.

Bangladesh launched 3G in 2013, 4G in 2018 and 5G trials in 2022.`,
    bn: r`| প্রজন্ম | প্রযুক্তি | প্রধান বৈশিষ্ট্য |
|---|---|---|
| **1G** | অ্যানালগ (AMPS) | শুধু ভয়েস কল |
| **2G** | ডিজিটাল (GSM, CDMA) | ভয়েস + এসএমএস, এমএমএস |
| **3G** | UMTS/WCDMA | মোবাইল ইন্টারনেট, ভিডিও কল |
| **4G** | LTE / WiMAX | উচ্চ গতির ব্রডব্যান্ড (১০০ Mbps–১ Gbps), এইচডি স্ট্রিমিং |
| **5G** | নিউ রেডিও (NR) | অতি উচ্চ গতি (~১–১০ Gbps), খুব কম লেটেন্সি, IoT সমর্থন |

**সেলুলার নেটওয়ার্ক:** এলাকাকে কয়েকটি **সেলে** ভাগ করা হয়, প্রতিটি সেল একটি বেস স্টেশন (BTS) দ্বারা পরিচালিত হয়, ফলে ফ্রিকোয়েন্সি পুনর্ব্যবহার করা যায়।

**GSM** (Global System for Mobile communication) সিম কার্ড ব্যবহার করে এবং TDMA/FDMA ব্যবহার করে; **CDMA** (Code Division Multiple Access) অনন্য কোড দিয়ে ব্যবহারকারী আলাদা করে।

বাংলাদেশে ৩জি চালু হয় ২০১৩, ৪জি ২০১৮ এবং ৫জি পরীক্ষামূলকভাবে ২০২২ সালে।`,
  },
  {
    id: "cloud-computing",
    chapter: 2,
    title: { en: "Cloud Computing and Clustering", bn: "ক্লাউড কম্পিউটিং ও ক্লাস্টারিং" },
    keywords: ["cloud computing", "cloud", "iaas", "paas", "saas", "clustering", "cluster", "google drive", "ক্লাউড কম্পিউটিং", "ক্লাউড", "ক্লাস্টার", "ক্লাস্টারিং", "সাস", "পাস"],
    questions: ["What is cloud computing?", "ক্লাউড কম্পিউটিং কী?", "Types of cloud services", "What is clustering?"],
    en: r`**Cloud computing** is the delivery of computing services — storage, servers, databases, software — over the internet ("the cloud") on a pay-as-you-use basis, instead of using your own computer.

**Service models**
- **SaaS** (Software as a Service): Gmail, Google Docs
- **PaaS** (Platform as a Service): app development platforms
- **IaaS** (Infrastructure as a Service): virtual servers and storage (AWS, Azure)

**Deployment models:** public, private, hybrid.

**Advantages:** low cost, access from anywhere, easy backup, scalability. **Disadvantages:** needs internet, security/privacy concerns.

**Clustering:** connecting several computers so they work together as a single powerful system for high performance and reliability (e.g. supercomputers, web server farms).`,
    bn: r`**ক্লাউড কম্পিউটিং** হলো নিজের কম্পিউটারের বদলে ইন্টারনেটের ("ক্লাউড") মাধ্যমে স্টোরেজ, সার্ভার, ডেটাবেজ, সফটওয়্যারের মতো কম্পিউটিং সেবা ব্যবহার করা, যেখানে যতটুকু ব্যবহার ততটুকুর খরচ দিতে হয়।

**সেবা মডেল**
- **SaaS** (সফটওয়্যার অ্যাজ আ সার্ভিস): Gmail, Google Docs
- **PaaS** (প্ল্যাটফর্ম অ্যাজ আ সার্ভিস): অ্যাপ তৈরির প্ল্যাটফর্ম
- **IaaS** (ইনফ্রাস্ট্রাকচার অ্যাজ আ সার্ভিস): ভার্চুয়াল সার্ভার ও স্টোরেজ (AWS, Azure)

**ডিপ্লয়মেন্ট মডেল:** পাবলিক, প্রাইভেট, হাইব্রিড।

**সুবিধা:** কম খরচ, যেকোনো জায়গা থেকে ব্যবহার, সহজ ব্যাকআপ, সম্প্রসারণযোগ্যতা। **অসুবিধা:** ইন্টারনেট প্রয়োজন, নিরাপত্তা ও গোপনীয়তার ঝুঁকি।

**ক্লাস্টারিং:** একাধিক কম্পিউটারকে যুক্ত করে একটি শক্তিশালী সিস্টেম হিসেবে কাজ করানো, যাতে কর্মক্ষমতা ও নির্ভরযোগ্যতা বাড়ে (যেমন সুপারকম্পিউটার, ওয়েব সার্ভার ফার্ম)।`,
  },
  {
    id: "switching-techniques",
    chapter: 2,
    title: { en: "Switching Techniques (Circuit, Message, Packet)", bn: "সুইচিং কৌশল (সার্কিট, মেসেজ, প্যাকেট)" },
    keywords: ["switching", "circuit switching", "packet switching", "message switching", "সুইচিং", "সার্কিট সুইচিং", "প্যাকেট সুইচিং", "মেসেজ সুইচিং", "প্যাকেট"],
    questions: ["What is packet switching?", "Difference between circuit switching and packet switching", "প্যাকেট সুইচিং কী?"],
    en: r`**Switching** is the method of moving data from a source to a destination through intermediate nodes.

- **Circuit switching:** a dedicated path is set up for the entire conversation (like a landline phone call). Constant delay, but the line is wasted during silence.
- **Message switching:** the whole message is stored at each node and then forwarded (store-and-forward). Needs large storage; slow.
- **Packet switching:** the message is split into small **packets**, each sent independently and reassembled at the destination. Efficient use of the line; used by the **Internet**.`,
    bn: r`**সুইচিং** হলো মধ্যবর্তী নোডের মধ্য দিয়ে উৎস থেকে গন্তব্যে ডেটা পাঠানোর পদ্ধতি।

- **সার্কিট সুইচিং:** পুরো আলাপের জন্য একটি নির্দিষ্ট পথ তৈরি হয় (ল্যান্ডফোনের কলের মতো)। বিলম্ব স্থির, তবে নীরব সময়ে লাইন অপচয় হয়।
- **মেসেজ সুইচিং:** পুরো বার্তা প্রতিটি নোডে জমা হয়ে পরে এগিয়ে যায় (store-and-forward)। বেশি স্টোরেজ লাগে; ধীর।
- **প্যাকেট সুইচিং:** বার্তাকে ছোট **প্যাকেটে** ভাগ করে আলাদাভাবে পাঠানো হয় এবং গন্তব্যে আবার জোড়া লাগানো হয়। লাইনের কার্যকর ব্যবহার হয়; **ইন্টারনেটে** ব্যবহৃত।`,
  },
  {
    id: "ip-protocol",
    chapter: 2,
    title: { en: "IP Address, Protocol, TCP/IP, DNS", bn: "আইপি অ্যাড্রেস, প্রটোকল, TCP/IP, DNS" },
    keywords: ["ip address", "ip", "ipv4", "ipv6", "tcp/ip", "tcp", "protocol", "mac address", "dns", "http", "https", "ftp", "আইপি অ্যাড্রেস", "আইপি", "আইপি ঠিকানা", "টিসিপি", "প্রটোকল", "ম্যাক অ্যাড্রেস", "ডিএনএস", "এইচটিটিপি"],
    questions: ["What is an IP address?", "What is a protocol?", "What is TCP/IP?", "আইপি অ্যাড্রেস কী?", "প্রটোকল কী?"],
    en: r`**Protocol:** a set of rules that devices follow to communicate. Examples: **HTTP/HTTPS** (web), **FTP** (file transfer), **SMTP/POP3/IMAP** (email), **TCP/IP** (internet).

**IP address:** a unique number identifying each device on a network.
- **IPv4:** 32-bit, written as four decimal numbers, e.g. \`192.168.1.1\` (about 4.3 billion addresses)
- **IPv6:** 128-bit, written in hexadecimal, e.g. \`2001:db8::1\`

**TCP/IP:** the main protocol suite of the internet. **TCP** splits data into packets and ensures reliable delivery; **IP** addresses and routes the packets.

**MAC address:** 48-bit hardware address burned into the NIC.

**DNS (Domain Name System):** converts domain names (e.g. google.com) into IP addresses.`,
    bn: r`**প্রটোকল:** ডিভাইসগুলো যোগাযোগের সময় যে নিয়ম মেনে চলে তার সমষ্টি। উদাহরণ: **HTTP/HTTPS** (ওয়েব), **FTP** (ফাইল ট্রান্সফার), **SMTP/POP3/IMAP** (ইমেইল), **TCP/IP** (ইন্টারনেট)।

**আইপি অ্যাড্রেস:** নেটওয়ার্কে প্রতিটি ডিভাইসকে শনাক্ত করার অনন্য নম্বর।
- **IPv4:** ৩২-বিট, চারটি দশমিক সংখ্যায় লেখা হয়, যেমন \`192.168.1.1\` (প্রায় ৪৩০ কোটি অ্যাড্রেস)
- **IPv6:** ১২৮-বিট, হেক্সাডেসিমালে লেখা হয়, যেমন \`2001:db8::1\`

**TCP/IP:** ইন্টারনেটের প্রধান প্রটোকল স্যুট। **TCP** ডেটাকে প্যাকেটে ভাগ করে ও নির্ভরযোগ্য পৌঁছানো নিশ্চিত করে; **IP** প্যাকেটের ঠিকানা দেয় ও পথ নির্ধারণ করে।

**MAC অ্যাড্রেস:** NIC-এ স্থায়ীভাবে লেখা ৪৮-বিটের হার্ডওয়্যার ঠিকানা।

**DNS (ডোমেইন নেম সিস্টেম):** ডোমেইন নাম (যেমন google.com) কে আইপি অ্যাড্রেসে রূপান্তর করে।`,
  },
  {
    id: "client-server-internet",
    chapter: 2,
    title: { en: "Client-Server, Peer-to-Peer, Internet, Intranet, Extranet", bn: "ক্লায়েন্ট-সার্ভার, পিয়ার-টু-পিয়ার, ইন্টারনেট, ইন্ট্রানেট, এক্সট্রানেট" },
    keywords: ["client server", "client-server", "peer to peer", "peer-to-peer", "p2p", "intranet", "extranet", "internet", "isp", "ক্লায়েন্ট সার্ভার", "ক্লায়েন্ট-সার্ভার", "পিয়ার টু পিয়ার", "ইন্ট্রানেট", "এক্সট্রানেট", "ইন্টারনেট", "আইএসপি"],
    questions: ["What is client-server model?", "Difference between internet and intranet", "ইন্টারনেট কী?", "ইন্ট্রানেট কী?"],
    en: r`**Internet:** the worldwide network of networks that uses TCP/IP. **ISP** (Internet Service Provider) gives access to it.

**Intranet:** a private network of an organisation (e.g. a company or university) using internet technology; only members can access it.

**Extranet:** an intranet partly opened to outside users such as customers or suppliers, with permission.

**Client-server network:** a powerful central **server** provides services/resources; **clients** request them. Good security and central control.

**Peer-to-peer (P2P):** every computer is equal and can act as both client and server. Cheap and simple, but less secure; suitable for small networks.`,
    bn: r`**ইন্টারনেট:** TCP/IP ব্যবহারকারী বিশ্বব্যাপী নেটওয়ার্কের নেটওয়ার্ক। **ISP** (ইন্টারনেট সার্ভিস প্রোভাইডার) এতে সংযোগ দেয়।

**ইন্ট্রানেট:** ইন্টারনেট প্রযুক্তি ব্যবহার করা কোনো প্রতিষ্ঠানের (কোম্পানি বা বিশ্ববিদ্যালয়) ব্যক্তিগত নেটওয়ার্ক; শুধু সদস্যরা ব্যবহার করতে পারে।

**এক্সট্রানেট:** ইন্ট্রানেটের একটি অংশ অনুমতিসাপেক্ষে বাইরের ব্যবহারকারী (গ্রাহক, সরবরাহকারী) এর জন্য উন্মুক্ত করা।

**ক্লায়েন্ট-সার্ভার নেটওয়ার্ক:** শক্তিশালী কেন্দ্রীয় **সার্ভার** সেবা/রিসোর্স দেয়; **ক্লায়েন্ট** তা অনুরোধ করে। নিরাপত্তা ভালো ও কেন্দ্রীয় নিয়ন্ত্রণ আছে।

**পিয়ার-টু-পিয়ার (P2P):** সব কম্পিউটার সমান মর্যাদার এবং ক্লায়েন্ট ও সার্ভার দুটোই হতে পারে। সস্তা ও সহজ, তবে কম নিরাপদ; ছোট নেটওয়ার্কের জন্য উপযোগী।`,
  },
];
