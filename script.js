      /* ==================== DATA ==================== */
      const EXAMS = [
        {
          id: "e1",
          date: "2027-01-04",
          day: "সোমবার",
          title: "বাংলা ১ম পত্র",
          emoji: "📖",
          cat: "bangla",
          tip: "গদ্য ও পদ্যের মূলভাব + সৃজনশীল সময় ব্যবস্থাপনা রিভিশন দাও।",
        },
        {
          id: "e2",
          date: "2027-01-05",
          day: "মঙ্গলবার",
          title: "বাংলা ২য় পত্র",
          emoji: "📖",
          cat: "bangla",
          tip: "ব্যাকরণ ও রচনাংশের ফরম্যাট (চিঠি, প্রতিবেদন) একবার দেখে নাও।",
        },
        {
          id: "e3",
          date: "2027-01-07",
          day: "বৃহস্পতিবার",
          title: "ইংরেজি ১ম পত্র",
          emoji: "🇬🇧",
          cat: "english",
          tip: "Reading Passage দ্রুত বোঝার অনুশীলন ও Flow-chart দেখো।",
        },
        {
          id: "e4",
          date: "2027-01-10",
          day: "রবিবার",
          title: "ইংরেজি ২য় পত্র",
          emoji: "🇬🇧",
          cat: "english",
          tip: "Right form of verbs, Narration ও Connectors রিভিশন দাও।",
        },
        {
          id: "e5",
          date: "2027-01-11",
          day: "সোমবার",
          title: "আইসিটি (ICT)",
          emoji: "💻",
          cat: "ict",
          tip: "সংখ্যা পদ্ধতি, লজিক গেট ও HTML/C কোড হাতে লিখে প্র্যাকটিস করো!",
        },
        {
          id: "e6",
          date: "2027-01-13",
          day: "বুধবার",
          title: "পদার্থবিজ্ঞান ১ম পত্র",
          emoji: "⚡",
          cat: "physics",
          tip: "ভেক্টর, গতিবিদ্যা ও কাজ-শক্তির সূত্র + Casio fx-991CW স্পিড!",
        },
        {
          id: "e7",
          date: "2027-01-14",
          day: "বৃহস্পতিবার",
          title: "পদার্থবিজ্ঞান ২য় পত্র",
          emoji: "⚡",
          cat: "physics",
          tip: "স্থির ও চল তড়িৎ এবং তাপগতিবিদ্যার গাণিতিক সমস্যাগুলো দেখো।",
        },
        {
          id: "e8",
          date: "2027-01-17",
          day: "রবিবার",
          title: "রসায়ন ১ম পত্র",
          emoji: "🧪",
          cat: "chem",
          tip: "গুণগত রসায়ন ও রাসায়নিক পরিবর্তনের শর্ট সূত্রগুলো ঝালাই করো।",
        },
        {
          id: "e9",
          date: "2027-01-18",
          day: "সোমবার",
          title: "রসায়ন ২য় পত্র",
          emoji: "🧪",
          cat: "chem",
          tip: "জৈব রসায়নের মূল বিক্রিয়া ও পরিমাণগত রসায়নের ম্যাথগুলো দেখো।",
        },
        {
          id: "e10",
          date: "2027-01-20",
          day: "বুধবার",
          title: "গণিত ১ম পত্র",
          emoji: "📐",
          cat: "math",
          tip: "ম্যাট্রিক্স, ভেক্টর, অন্তরীকরণ ও যোগজীকরণে Casio fx-991CW ব্যবহার!",
        },
        {
          id: "e11",
          date: "2027-01-21",
          day: "বৃহস্পতিবার",
          title: "গণিত ২য় পত্র",
          emoji: "📐",
          cat: "math",
          tip: "জটিল সংখ্যা, কনিক ও সম্ভাবনার নিয়মগুলো পরিষ্কার করে নাও।",
        },
        {
          id: "e12",
          date: "2027-01-24",
          day: "রবিবার",
          title: "জীববিজ্ঞান ১ম পত্র",
          emoji: "🧬",
          cat: "bio",
          tip: "গুরুত্বপূর্ণ চিত্র ও চিহ্নিতকরণ পরিষ্কারভাবে প্র্যাকটিস করো।",
        },
        {
          id: "e13",
          date: "2027-01-25",
          day: "সোমবার",
          title: "জীববিজ্ঞান ২য় পত্র",
          emoji: "🧬",
          cat: "bio",
          tip: "শেষ পরীক্ষা! মনোযোগ ধরে রেখে শান্ত মাথায় লিখে এসো 🎉",
        },
      ];

      const CARDS = [
        {
          de: "die Gleichung",
          en: "Equation",
          bn: "সমীকরণ",
          cat: "math",
          tip: "উদাহরণ: lineare Gleichung (রৈখিক সমীকরণ)",
        },
        {
          de: "der Vektor",
          en: "Vector",
          bn: "ভেক্টর",
          cat: "math",
          tip: "T-Kurs-এর প্রথম অধ্যায়গুলোর অন্যতম",
        },
        {
          de: "das Integral",
          en: "Integral",
          bn: "যোগজীকরণ",
          cat: "math",
          tip: "Integralrechnung = ইন্টিগ্রাল ক্যালকুলাস",
        },
        {
          de: "die Ableitung",
          en: "Derivative",
          bn: "অন্তরীকরণ",
          cat: "math",
          tip: "ableiten = ডিফারেনশিয়েট করা",
        },
        {
          de: "die Matrix",
          en: "Matrix",
          bn: "ম্যাট্রিক্স",
          cat: "math",
          tip: "বহুবচন: die Matrizen",
        },
        {
          de: "der Bruch",
          en: "Fraction",
          bn: "ভগ্নাংশ",
          cat: "math",
          tip: "Zähler = লব, Nenner = হর",
        },
        {
          de: "die Funktion",
          en: "Function",
          bn: "ফাংশন / অপেক্ষক",
          cat: "math",
          tip: "যেমন: quadratische Funktion",
        },
        {
          de: "die Wahrscheinlichkeit",
          en: "Probability",
          bn: "সম্ভাবনা",
          cat: "math",
          tip: "Stochastik অধ্যায়ের মূল শব্দ",
        },
        {
          de: "der Grenzwert",
          en: "Limit",
          bn: "সীমা (Limes)",
          cat: "math",
          tip: "লিমিট নির্ণয়ে ব্যবহৃত হয়",
        },
        {
          de: "die Spannung",
          en: "Voltage",
          bn: "ভোল্টেজ / বিভব পার্থক্য",
          cat: "physics",
          tip: "একক: Volt (V)",
        },
        {
          de: "der Strom",
          en: "Electric Current",
          bn: "তড়িৎ প্রবাহ",
          cat: "physics",
          tip: "Stromstärke = প্রবাহ মাত্রা (Ampere)",
        },
        {
          de: "der Widerstand",
          en: "Resistance",
          bn: "রোধ",
          cat: "physics",
          tip: "একক: Ohm (Ω)",
        },
        {
          de: "die Kraft",
          en: "Force",
          bn: "বল",
          cat: "physics",
          tip: "F = m·a (একক: Newton)",
        },
        {
          de: "die Geschwindigkeit",
          en: "Velocity / Speed",
          bn: "বেগ / দ্রুতি",
          cat: "physics",
          tip: "v = s/t (m/s)",
        },
        {
          de: "die Beschleunigung",
          en: "Acceleration",
          bn: "ত্বরণ",
          cat: "physics",
          tip: "a = Δv/Δt (m/s²)",
        },
        {
          de: "die Energie",
          en: "Energy",
          bn: "শক্তি",
          cat: "physics",
          tip: "kinetische / potenzielle Energie",
        },
        {
          de: "die Leistung",
          en: "Power",
          bn: "ক্ষমতা",
          cat: "physics",
          tip: "একক: Watt (W), P = U·I",
        },
        {
          de: "der Schaltkreis",
          en: "Circuit",
          bn: "তড়িৎ বর্তনী",
          cat: "ee",
          tip: "ESP32 প্রোজেক্টে প্রতিদিন কাজে লাগবে!",
        },
        {
          de: "der Mikrocontroller",
          en: "Microcontroller",
          bn: "মাইক্রোকন্ট্রোলার",
          cat: "ee",
          tip: "যেমন: ESP32-C3, ESP8266",
        },
        {
          de: "der Kondensator",
          en: "Capacitor",
          bn: "ক্যাপাসিটর / ধারক",
          cat: "ee",
          tip: "একক: Farad (F)",
        },
        {
          de: "der Sensor",
          en: "Sensor",
          bn: "সেন্সর",
          cat: "ee",
          tip: "যেমন: Temperatursensor (AHT20)",
        },
        {
          de: "die Schaltung",
          en: "Schematic / Wiring",
          bn: "সার্কিট সংযোগ / নকশা",
          cat: "ee",
          tip: "PCB ডিজাইনে ব্যবহৃত পরিভাষা",
        },
        {
          de: "der Algorithmus",
          en: "Algorithm",
          bn: "অ্যালগরিদম",
          cat: "ee",
          tip: "বহুবচন: die Algorithmen",
        },
        {
          de: "die Schnittstelle",
          en: "Interface",
          bn: "ইন্টারফেস (যেমন SPI/I2C)",
          cat: "ee",
          tip: "Embedded Systems-এ অত্যন্ত জরুরি!",
        },
      ];

      /* 19 strictly chronological milestones */
      const TASKS = [
        {
          id: "t1",
          icon: "📝",
          title: "টেস্ট পরীক্ষা সম্পন্ন (১৩টি পত্র, কৃষিশিক্ষা নেই, A1 বন্ধ)",
          time: "৪–২৫ জানু ২০২৭",
        },
        {
          id: "t2",
          icon: "🔍",
          title:
            "HSC মডেল টেস্ট + SSC, NID ও জন্মনিবন্ধনে নামের ইংরেজি বানান মিলানো",
          time: "ফেব–মে ২০২৭",
        },
        {
          id: "t3",
          icon: "🎓",
          title: "HSC ২০২৭ লিখিত ও প্র্যাকটিক্যাল পরীক্ষা সম্পন্ন",
          time: "জুন–জুলাই ২০২৭",
        },
        {
          id: "t4",
          icon: "📘",
          title:
            "১৮+ বয়স হলে পাসপোর্ট রিনিউ পরিকল্পনা (মেয়াদ ২০২৯-এ শেষ হলে ২০২৮-এর আগেই নতুন ১০ বছরের পাসপোর্ট)",
          time: "জুলাই ’২৭ – জানু ’২৮",
        },
        {
          id: "t5",
          icon: "🧭",
          title: "সেপ্টেম্বর ’২৭ Goethe Online Live A1 ব্যাচ বুকিং নিশ্চিতকরণ",
          time: "জুলাই–আগস্ট ২০২৭",
        },
        {
          id: "t6",
          icon: "🇩🇪",
          title:
            "Goethe A1 শেষ ও পরীক্ষা (৳১৪,২০০) + দৈনিক ২–৩ ঘণ্টা BD ভর্তি প্রস্তুতি",
          time: "সেপ্টে–নভে ২০২৭",
        },
        {
          id: "t7",
          icon: "🏫",
          title: "BD ভর্তি পরীক্ষা (DU/KUET/RUET/CUET/BUET) — H+ সিট সিকিউর",
          time: "ডিসে ’২৭ – ফেব ’২৮",
        },
        {
          id: "t8",
          icon: "📄",
          title:
            "HSC মূল সার্টিফিকেট ও ট্রান্সক্রিপ্ট সংগ্রহ + স্ক্যান + নোটারি/অনুবাদ",
          time: "ডিসে ’২৭ – মার্চ ’২৮",
        },
        {
          id: "t9",
          icon: "🗣️",
          title:
            "Goethe A2 সম্পন্ন + পরীক্ষা (৳১৫,৫০০; ভর্তি পরীক্ষার চাপ বেশি হলে এপ্রিল ব্যাচে শিফট!)",
          time: "জানু–মার্চ ২০২৮",
        },
        {
          id: "t10",
          icon: "💬",
          title: "Goethe B1 সম্পন্ন + পরীক্ষা (৳১৮,৮০০)",
          time: "এপ্রিল–জুন ২০২৮",
        },
        {
          id: "t11",
          icon: "🎧",
          title:
            "Goethe B2 সম্পন্ন (৳১৮,৮০০) + Fachsprache + Aufnahmeprüfung অনুশীলন",
          time: "জুলাই–সেপ্টে ২০২৮",
        },
        {
          id: "t12",
          icon: "💻",
          title:
            "GitHub-এ ESP32 / ESP8266 ও C++ প্রোজেক্ট (পরিষ্কার READMEসহ) আপলোড",
          time: "২০২৮",
        },
        {
          id: "t13",
          icon: "📨",
          title:
            "Plan A: ৪–৫টি পাবলিক T-Kurs-এ আবেদন (uni-assist, ডেডলাইন ~১৫ জানু ’২৯)",
          time: "অক্টো–নভে ২০২৮",
        },
        {
          id: "t14",
          icon: "🏦",
          title:
            "Einladung পাওয়া + ব্লকড অ্যাকাউন্ট (€11,904) ও ৩ মাসের ট্রাভেল ইন্স্যুরেন্স",
          time: "ডিসে ’২৮ – জানু ’২৯",
        },
        {
          id: "t15",
          icon: "🛂",
          title:
            "digital.diplo.de আপলোড → VFS রিভিউ → বায়োমেট্রিক্স (~৪ সপ্তাহ প্রসেসিং)",
          time: "জানু–ফেব ২০২৯",
        },
        {
          id: "t16",
          icon: "🔁",
          title:
            "Plan B (প্রয়োজনে ফলব্যাক): Winter ’29/30 আবেদন (ডেডলাইন ১৫ জুলাই ’২৯)",
          time: "মে–জুলাই ২০২৯",
        },
        {
          id: "t17",
          icon: "✈️",
          title:
            "ভিসা স্ট্যাম্প প্রাপ্তি → অফ-পিক ফ্লাইট → জার্মানি যাত্রা (BD সিট চূড়ান্ত করো)",
          time: "মার্চ–এপ্রি’২৯ (বা সেপ্টে–অক্টো’২৯)",
        },
        {
          id: "t18",
          icon: "🎯",
          title:
            "জার্মানিতে পৌঁছে Aufnahmeprüfung পরীক্ষা → T-Kurs ক্লাস শুরু → FSP",
          time: "পৌঁছানোর পর",
        },
        {
          id: "t19",
          icon: "🎉",
          title:
            "প্রথম ১৪ দিন: Anmeldung → ব্যাংক → হেলথ ইন্স্যুরেন্স → এনরোলমেন্ট + মসজিদ",
          time: "পৌঁছানোর ১৪ দিন",
        },
      ];

      /* 13 synced Documents */
      const DOCS = [
        {
          id: "d1",
          title: "নতুন/বৈধ পাসপোর্ট (১০ বছরের মধ্যে ইস্যু + ২টি ফাঁকা পৃষ্ঠা)",
          time: "আবেদনের আগে রিনিউ যাচাই",
          note: "২০২৯-এ মেয়াদ শেষ হলে ১৮+ বয়সে ২০২৮-এর আগেই রিনিউ করো; মূল কপি ও A4 স্ক্যান",
        },
        {
          id: "d2",
          title: "SSC ২০২৫ মূল সার্টিফিকেট ও ট্রান্সক্রিপ্ট",
          time: "প্রস্তুত আছে",
          note: "পরিষ্কার রঙিন PDF স্ক্যান ও ভিসার দিন মূল কাগজ",
        },
        {
          id: "d3",
          title: "HSC ২০২৭ মূল সার্টিফিকেট ও ট্রান্সক্রিপ্ট",
          time: "ডিসে ’২৭ – মার্চ ’২৮",
          note: "ন্যূনতম ৫০% + গণিত/ফিজিক্সে ভালো মান; মূল কাগজ বাধ্যতামূলক",
        },
        {
          id: "d4",
          title: "জন্মনিবন্ধন ও NID (ইংরেজি বানান যাচাইসহ)",
          time: "ফেব–মে ২০২৭",
          note: "নিজের ও বাবা-মায়ের নামের বানানে ১টি অক্ষরও অমিল নয়",
        },
        {
          id: "d5",
          title: "Goethe-Zertifikat (A1 / A2 / B1 / B2)",
          time: "নভে ’২৭ – সেপ্টে ’২৮",
          note: "অনেক পাবলিক T-Kurs সরাসরি B2 চায়; মূল সার্টিফিকেট রাখবে",
        },
        {
          id: "d6",
          title: "জার্মান ফরম্যাটে CV (Lebenslauf)",
          time: "আবেদনের আগে",
          note: "ফাঁক ছাড়া শিক্ষাজীবন ও GitHub হার্ডওয়্যার প্রোজেক্ট যুক্ত",
        },
        {
          id: "d7",
          title: "Motivation Letter (দূতাবাসের ৬টি প্রশ্নোত্তরসহ)",
          time: "আবেদনের আগে",
          note: "কেন জার্মানি, কেন T-Kurs, কেন Embedded/Mechatronics ও ভবিষ্যৎ পরিকল্পনা",
        },
        {
          id: "d8",
          title: "Studienkolleg Einladung / Zulassungsbescheid",
          time: "ডিসে ’২৮ – জানু ’২৯",
          note: "বৈধ আমন্ত্রণপত্র ছাড়া ভিসা পোর্টালে আবেদন করা যাবে না",
        },
        {
          id: "d9",
          title: "ব্লকড অ্যাকাউন্ট Sperrbestätigung",
          time: "ভিসার আগে",
          note: "€11,904 জমা নিশ্চিতকরণ (Expatrio / Fintiba; Coracle নয়!)",
        },
        {
          id: "d10",
          title: "ট্রাভেল হেলথ ইন্স্যুরেন্স (≥ ৩ মাস)",
          time: "ভিসার আগে",
          note: "জার্মানি পৌঁছানোর তারিখ থেকে এনরোলমেন্ট পর্যন্ত ন্যূনতম ৩ মাস",
        },
        {
          id: "d11",
          title: "বায়োমেট্রিক পাসপোর্ট সাইজ ছবি (৩৫×৪৫ মিমি)",
          time: "ভিসার সময়",
          note: "সাদা ব্যাকগ্রাউন্ড, ৭০–৮০% মুখ; ৬ মাসের বেশি পুরোনো নয়!",
        },
        {
          id: "d12",
          title: "বাংলা কাগজের অনুবাদ (শুধু এক ভাষা)",
          time: "আবেদনের আগে",
          note: "জার্মান অনুবাদ সবচেয়ে ভালো (অথবা ইংরেজি) — দুটো একসাথে দেবে না!",
        },
        {
          id: "d13",
          title: "digital.diplo.de PDF ফোল্ডার + মূল ফাইল",
          time: "ভিসার সময়",
          note: "VIDEX ফর্ম, স্বাক্ষরিত ঘোষণা ও পরিষ্কার A4 স্ক্যান + মূল ফাইল",
        },
      ];

      const ROADMAP_STEPS = [
        {
          n: 1,
          icon: "📝",
          title: "টেস্ট পরীক্ষা ও একাডেমিক ভিত্তি",
          time: "৪–২৫ জানু ২০২৭",
          open: true,
          bullets: [
            "কৃষিশিক্ষা নেই; বিজ্ঞানের ১৩টি পত্রে ১০০% মনোযোগ ও A1 আপাতত বন্ধ।",
            "গণিত ও পদার্থবিজ্ঞান কনসেপ্ট বুঝে পড়ো; Casio fx-991CW স্পিড বাড়াও।",
            "ফাঁকে SSC, NID ও জন্মনিবন্ধনে নামের ইংরেজি বানান মিলিয়ে নাও।",
          ],
          tip: "এখন A1 নিয়ে কোনো টেনশন নিয়ো না!",
        },
        {
          n: 2,
          icon: "🔍",
          title: "HSC চূড়ান্ত প্রস্তুতি ও বাজেট আলাপ",
          time: "ফেব–মে ২০২৭",
          bullets: [
            "টেস্টের দুর্বল অধ্যায়গুলো মেরামত করে মডেল টেস্টে যাও।",
            "বাবার সাথে ~৳২২–২৩ লাখ (ইন্স্যুরেন্স, যাতায়াত ও Kautionসহ) বাজেটের আলাপ সেরে রাখো।",
            "লক্ষ্য: GPA-5 এবং বিশেষ করে গণিত ও পদার্থবিজ্ঞানে শক্ত দখল।",
          ],
          tip: "SSC, NID ও পাসপোর্ট বানানে ১টি অক্ষরও অমিল নয়!",
        },
        {
          n: 3,
          icon: "🎓",
          title: "সম্ভাব্য HSC, পাসপোর্ট রিনিউ ও A1 বুকিং",
          time: "জুন–আগস্ট ২০২৭",
          bullets: [
            "সম্ভাব্য লিখিত পরীক্ষা জুন–জুলাই ও প্র্যাকটিক্যাল ১৮ জুলাইয়ের মধ্যে।",
            "১৮ বছর পূর্ণ হওয়ার পর, বর্তমান পাসপোর্টের মেয়াদ ২০২৯-এ শেষ হলে নতুন ১০ বছরের পাসপোর্ট রিনিউ করার প্রস্তুতি নাও (uni-assist ও ভিসা একই নতুন পাসপোর্ট নম্বরে করবে!)।",
            "জুলাই শেষে সেপ্টেম্বর ’২৭-এর Goethe Online Live A1 ব্যাচ বুকিং নিশ্চিত করো।",
          ],
          tip: "৫০%+ HSC নম্বর ন্যূনতম শর্ত; ভালো মান ভর্তিতে এগিয়ে রাখবে।",
        },
        {
          n: 4,
          icon: "🇩🇪",
          title: "জার্মান A1 + BD ভর্তি প্রস্তুতি",
          time: "সেপ্টে–নভে ২০২৭",
          bullets: [
            "সেপ্টেম্বর–নভেম্বর ’২৭: Goethe Online Live A1 ইনটেনসিভ (৯ সপ্তাহ, ৳২৭,৩০০) ও পরীক্ষা (৳১৪,২০০)।",
            "BD ব্যাকআপ: প্রতিদিন ২–৩ ঘণ্টা গণিত+ফিজিক্স (BUET/KUET/RUET/CUET/DU)।",
          ],
          tip: "Goethe ব্যাচ শুরু: জানু, এপ্রিল, জুলাই, সেপ্টেম্বর (নিজে রেজিস্ট্রেশন!)।",
        },
        {
          n: 5,
          icon: "🏫",
          title: "BD ভর্তি পরীক্ষা + HSC কাগজ + A2 (নমনীয়)",
          time: "ডিসে ’২৭ – মার্চ ’২৮",
          bullets: [
            "ডিসে ’২৭–ফেব ’২৮: পাবলিক ইঞ্জিনিয়ারিং/সায়েন্স H+ ভার্সিটিতে নিরাপদ সিট ধরে রাখো।",
            "HSC মূল সার্টিফিকেট সংগ্রহ, রঙিন স্ক্যান, নোটারি ও এক ভাষার অনুবাদ (জার্মান/ইংরেজি) করো।",
            "জানু–মার্চ ’২৮: Goethe A2 + পরীক্ষা — তবে ভর্তি পরীক্ষার চাপ বেশি হলে A2 এপ্রিল ’২৮ ব্যাচে শুরু করে Winter ’29/30 ফলব্যাকে যাও!",
          ],
          tip: "বাংলাদেশের জন্য APS সার্টিফিকেট লাগে না!",
        },
        {
          n: 6,
          icon: "💻",
          title: "B1 / B2 + Fachsprache + GitHub",
          time: "এপ্রিল–সেপ্টে ২০২৮",
          bullets: [
            "এপ্রিল–জুন ’২৮: Goethe B1 ইনটেনসিভ + পরীক্ষা (৳১৮,৮০০)।",
            "জুলাই–সেপ্টে ’২৮: Goethe B2 শেষ করে পূর্ণ সার্টিফিকেট (৳১৮,৮০০) — কোনো মডিউল আটকালে আলাদাভাবে রিটেকের বাফার রাখো।",
            "ESP32 / ESP8266 ও C++ প্রোজেক্ট সুন্দর READMEসহ GitHub-এ সাজিয়ে রাখো।",
          ],
          tip: "অনেক পাবলিক T-Kurs সরাসরি B2 চায় — মুখস্থ নয়, আসল দক্ষতা গড়ো।",
        },
        {
          n: 7,
          icon: "📨",
          title: "Plan A: Summer ’29 আবেদন (uni-assist)",
          time: "অক্টো ’২৮ – জানু ’২৯",
          bullets: [
            "কমপক্ষে ৪–৫টি পাবলিক টিউশন-ফ্রি T-Kurs-এ আবেদন করো (সাধারণ ডেডলাইন ১৫ জানু ’২৯; কিছু প্রতিষ্ঠানে আগে হতে পারে)।",
            "uni-assist ফি: ১ম আবেদন €75, পরের প্রতিটি €30। ডেডলাইনের ৮ সপ্তাহ আগেই জমা দাও।",
            "বাডেন-ভুর্টেমবার্গ (€1,500) ও বাভারিয়ার কিছু ভার্সিটিতে টিউশন ফি সতর্কতা!",
          ],
          tip: "দামি প্রাইভেট এজেন্সির ফাঁদে পা দিও না — সব নিজে করা যায়।",
        },
        {
          n: 8,
          icon: "🏦",
          title: "ব্লকড অ্যাকাউন্ট ও digital.diplo.de",
          time: "ডিসে ’২৮ – ফেব ’২৯",
          bullets: [
            "Einladung পেলে Expatrio বা Fintiba-তে €11,904 জমা দাও (Coracle বন্ধ!)।",
            "digital.diplo.de/studium-এ ফর্ম পূরণ, Motivation Letter (৬ প্রশ্নোত্তর), ছবি ও PDF আপলোড।",
            "VFS অনলাইন রিভিউ শেষে বায়োমেট্রিক্স ও মূল কাগজ জমা; প্রসেসিং ~৪ সপ্তাহ।",
          ],
          tip: "ভিসা স্ট্যাম্প হাতে না আসা পর্যন্ত BD H+ সিট ছাড়বে না!",
        },
        {
          n: 9,
          icon: "🔁",
          title: "Plan B: Winter ’29/30 ফলব্যাক (যদি লাগে)",
          time: "মে – অক্টো ২০২৯",
          bullets: [
            "B2 রিটেক, Einladung বা ভিসায় দেরি হলে হতাশ হওয়ার কিছুই নেই!",
            "মে–জুন ’২৯-এ Winter সেমিস্টারে আবেদন করো (সাধারণ ডেডলাইন ১৫ জুলাই ’২৯)।",
            "জুলাই–আগস্ট ’২৯ ভিসা সম্পন্ন → সেপ্টেম্বর–অক্টোবর ’২৯ জার্মানি যাত্রা।",
          ],
          tip: "তাড়াহুড়োয় ভুল করার চেয়ে ১ সেমিস্টার পরে যাওয়া অনেক নিরাপদ।",
        },
        {
          n: 10,
          icon: "🚀",
          title: "যাত্রা → T-Kurs → ব্যাচেলর → ক্যারিয়ার",
          time: "২০২৯ → ২০৩৩+",
          bullets: [
            "পৌঁছানোর ১৪ দিনে: Anmeldung → ব্যাংক → হেলথ ইন্স্যুরেন্স → এনরোলমেন্ট + স্থানীয় মসজিদ।",
            "২ সেমিস্টারে FSP পাস → Embedded / Mechatronics / IT ব্যাচেলর। বৈধ কাজ: ১৪০ দিন (≤২০ ঘণ্টা/সপ্তাহ)।",
            "সতর্কতা: Drittversuch (৩ বার ফেল)। EU Blue Card সীমা: ২০২৬ €45,934.20 / ২০২৭ €48,108.60 গ্রস।",
          ],
          tip: "হালাল আয়, GitHub স্কিল ও জার্মান ভাষাই তোমার আসল শক্তি!",
        },
      ];

      const GANTT_ROWS = [
        {
          id: "acad",
          label: "📚 একাডেমিক",
          segs: [
            {
              s: "2027-01-04",
              e: "2027-01-25",
              txt: "📝 টেস্ট",
              c: "#d62839",
              tip: "কৃষিশিক্ষা নেই! ১৩টি পত্র, সকাল ৯:০০–১২:০০টা।",
            },
            {
              s: "2027-01-26",
              e: "2027-06-05",
              txt: "📘 HSC প্রস্তুতি",
              c: "#4f46e5",
              tip: "মডেল টেস্ট, রিভিশন + নাম/বানান ও বাজেট প্রস্তুতি।",
            },
            {
              s: "2027-06-06",
              e: "2027-07-18",
              txt: "🎓 HSC",
              c: "#d62839",
              tip: "সম্ভাব্য HSC ২০২৭ লিখিত ও প্র্যাকটিক্যাল পরীক্ষা।",
            },
            {
              s: "2027-07-23",
              e: "2028-01-31",
              txt: "📘 পাসপোর্ট রিনিউ",
              c: "#0d9488",
              tip: "১৮+ বয়স হলে (২০২৯-এ মেয়াদ শেষ হলে) B2 ও uni-assist-এর আগেই নতুন ১০ বছরের পাসপোর্ট!",
            },
          ],
        },
        {
          id: "bd",
          label: "🛟 BD ব্যাকআপ",
          segs: [
            {
              s: "2027-07-25",
              e: "2028-02-29",
              txt: "🏫 ভর্তি প্রস্তুতি ও পরীক্ষা",
              c: "#4f46e5",
              tip: "BUET/KUET/RUET/CUET/DU (ক) — H+ স্ট্যাটাস যাচাইসহ সিট সিকিউর।",
            },
            {
              s: "2028-03-01",
              e: "2029-02-28",
              txt: "🛡️ H+ সিট সক্রিয় (ভিসা পর্যন্ত!)",
              c: "#b45309",
              tip: "ভিসা স্ট্যাম্প না পাওয়া পর্যন্ত BD H+ ব্যাকআপ ও ক্রেডিট পাস চালু রাখো!",
            },
          ],
        },
        {
          id: "safe",
          label: "🛡️ Plan A: S’২৯",
          segs: [
            {
              s: "2027-09-01",
              e: "2027-11-30",
              txt: "A1",
              c: "#0ea5a4",
              tip: "Goethe Online Live A1 (৯ সপ্তাহ) + পরীক্ষা।",
            },
            {
              s: "2028-01-05",
              e: "2028-03-31",
              txt: "A2",
              c: "#0ea5a4",
              tip: "Goethe A2 ইনটেনসিভ + পরীক্ষা (ভর্তি পরীক্ষায় চাপ হলে এপ্রিল ব্যাচ!)।",
            },
            {
              s: "2028-04-01",
              e: "2028-06-30",
              txt: "B1",
              c: "#0ea5a4",
              tip: "Goethe B1 ইনটেনসিভ + পরীক্ষা।",
            },
            {
              s: "2028-07-01",
              e: "2028-09-30",
              txt: "B2",
              c: "#0ea5a4",
              tip: "পূর্ণ Goethe B2 সার্টিফিকেট অর্জন।",
            },
            {
              s: "2028-10-01",
              e: "2028-12-31",
              txt: "📨 আবেদন",
              c: "#b45309",
              tip: "৪–৫টি পাবলিক T-Kurs আবেদন (ডেডলাইন সাধারণত ১৫ জানু ’২৯) + Einladung।",
            },
            {
              s: "2029-01-01",
              e: "2029-02-28",
              txt: "🛂 ভিসা",
              c: "#4f46e5",
              tip: "ব্লকড (€11,904) + digital.diplo.de ভিসা (খুব টাইট হলে Plan B প্রস্তুত!)।",
            },
            {
              s: "2029-03-01",
              e: "2029-04-30",
              txt: "✈️ যাত্রা",
              c: "#d62839",
              tip: "Summer Semester 2029 — মার্চ/এপ্রিল যাত্রা!",
            },
          ],
        },
        {
          id: "fb",
          label: "🔁 Plan B: W’২৯",
          segs: [
            {
              s: "2028-10-01",
              e: "2029-04-30",
              txt: "🧩 রিটেক / প্র্যাকটিস / বাফার",
              c: "#64748b",
              tip: "প্রয়োজনে B2 মডিউল রিটেক, Fachsprache চর্চা ও কোনো তাড়াহুড়ো ছাড়া প্রস্তুতি।",
            },
            {
              s: "2029-05-01",
              e: "2029-07-15",
              txt: "📨 আবেদন",
              c: "#b45309",
              tip: "Winter ’29/30 আবেদন (সাধারণ ডেডলাইন ১৫ জুলাই ’২৯)।",
            },
            {
              s: "2029-07-16",
              e: "2029-09-10",
              txt: "🛂 ভিসা",
              c: "#4f46e5",
              tip: "Einladung → ব্লকড অ্যাকাউন্ট → digital.diplo.de ভিসা।",
            },
            {
              s: "2029-09-11",
              e: "2029-10-31",
              txt: "✈️ যাত্রা",
              c: "#10b981",
              tip: "Winter Semester 2029/30 — নিরাপদ ফলব্যাক যাত্রা!",
            },
          ],
        },
      ];

      /* ==================== STATE & MIGRATION ==================== */
      const STORAGE_KEY = "mission_v2";
      const DEFAULT_STATE = { done: [], examsDone: [], theme: "light" };
      let S = { ...DEFAULT_STATE };
      try {
        const rawV2 = localStorage.getItem(STORAGE_KEY);
        if (rawV2) {
          const saved = JSON.parse(rawV2);
          if (saved && typeof saved === "object") {
            S.done = Array.isArray(saved.done)
              ? [...new Set(saved.done.map(String))]
              : [];
            S.examsDone = Array.isArray(saved.examsDone)
              ? [...new Set(saved.examsDone.map(String))]
              : [];
            S.theme = saved.theme === "dark" ? "dark" : "light";
          }
        } else {
          // Safely migrate examsDone, d1..d12, and theme from old "mission" key
          const oldRaw = localStorage.getItem("mission");
          if (oldRaw) {
            const old = JSON.parse(oldRaw);
            if (old && typeof old === "object") {
              const validDocIds = new Set(DOCS.map((d) => d.id));
              S.done = Array.isArray(old.done)
                ? [...new Set(old.done.filter((id) => validDocIds.has(id)))]
                : [];
              S.examsDone = Array.isArray(old.examsDone)
                ? [...new Set(old.examsDone.map(String))]
                : [];
              S.theme = old.theme === "dark" ? "dark" : "light";
            }
          }
        }
      } catch (e) {}

      const saveState = () => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
        } catch (e) {}
      };

      const $ = (s) => document.querySelector(s);
      const $$ = (s) => [...document.querySelectorAll(s)];

      const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
      const toBnDigits = (val) =>
        String(val).replace(/\d/g, (d) => BN_DIGITS[d]);
      const tk = (n) => "৳" + toBnDigits(Math.round(n).toLocaleString("en-IN"));
      const escapeHtml = (str) =>
        String(str).replace(
          /[&<>"']/g,
          (m) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[m],
        );

      const BN_MONTHS = [
        "জানুয়ারি",
        "ফেব্রুয়ারি",
        "মার্চ",
        "এপ্রিল",
        "মে",
        "জুন",
        "জুলাই",
        "আগস্ট",
        "সেপ্টেম্বর",
        "অক্টোবর",
        "নভেম্বর",
        "ডিসেম্বর",
      ];
      const BN_MONTHS_SHORT = [
        "জানু",
        "ফেব",
        "মার্চ",
        "এপ্রি",
        "মে",
        "জুন",
        "জুলাই",
        "আগ",
        "সেপ্টে",
        "অক্টো",
        "নভে",
        "ডিসে",
      ];
      const BN_DAYS = [
        "রবিবার",
        "সোমবার",
        "মঙ্গলবার",
        "বুধবার",
        "বৃহস্পতিবার",
        "শুক্রবার",
        "শনিবার",
      ];

      function fmtBnDate(iso) {
        const d = new Date(iso + "T00:00:00+06:00");
        return `${toBnDigits(d.getDate())} ${BN_MONTHS_SHORT[d.getMonth()]} ${toBnDigits(d.getFullYear())}`;
      }

      function toast(msg) {
        const wrap = $("#toastWrap");
        const el = document.createElement("div");
        el.className = "toast";
        el.textContent = msg;
        wrap.appendChild(el);
        setTimeout(() => el.remove(), 2500);
      }

      /* ==================== NAVIGATION ==================== */
      function switchTab(tab) {
        $$(".view").forEach((v) =>
          v.classList.toggle("on", v.id === "tab-" + tab),
        );
        $$("nav.sidebar [data-tab]").forEach((b) => {
          const active = b.dataset.tab === tab;
          b.classList.toggle("on", active);
          if (active && window.innerWidth <= 860) {
            b.scrollIntoView({
              inline: "center",
              block: "nearest",
              behavior: "smooth",
            });
          }
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (tab === "money") {
          updateBudget();
          updateWork();
          drawGoetheChart();
        }
        if (tab === "home") {
          updateProgress();
        }
      }
      $$("nav.sidebar [data-tab]").forEach((b) =>
        b.addEventListener("click", () => switchTab(b.dataset.tab)),
      );
      $$("[data-jump]").forEach((b) =>
        b.addEventListener("click", () => switchTab(b.dataset.jump)),
      );

      // Visa sub-tabs
      $$("#visaSubTabs .pill").forEach((b) => {
        b.addEventListener("click", () => {
          $$("#visaSubTabs .pill").forEach((p) =>
            p.classList.toggle("on", p === b),
          );
          $$("#tab-visa .sub-view").forEach((sv) =>
            sv.classList.toggle("on", sv.id === "sv-" + b.dataset.sv),
          );
        });
      });

      // Theme toggle
      function applyTheme() {
        document.documentElement.dataset.theme = S.theme;
        $("#themeBtn").textContent =
          S.theme === "dark" ? "☀️ লাইট মোড" : "🌗 ডার্ক মোড";
        updateBudget();
        updateWork();
        drawGoetheChart();
        updateProgress();
      }
      $("#themeBtn").addEventListener("click", () => {
        S.theme = S.theme === "dark" ? "light" : "dark";
        saveState();
        applyTheme();
        toast(S.theme === "dark" ? "🌙 ডার্ক মোড চালু!" : "☀️ লাইট মোড চালু!");
      });

      /* ==================== LIVE CLOCK & CONSISTENT COUNTDOWN ==================== */
      function getDhakaParts() {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Dhaka",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        const p = {};
        fmt.formatToParts(now).forEach((x) => (p[x.type] = x.value));
        const h24 = +p.hour % 24;
        const h24Str = String(h24).padStart(2, "0");
        const dObj = new Date(
          `${p.year}-${p.month}-${p.day}T${h24Str}:${p.minute}:${p.second}+06:00`,
        );
        return {
          now,
          dObj,
          iso: `${p.year}-${p.month}-${p.day}`,
          year: +p.year,
          month: +p.month - 1,
          day: +p.day,
          hour: h24,
          minute: +p.minute,
          second: +p.second,
          weekday: dObj.getDay(),
        };
      }

      function getBnPeriod(h) {
        if (h < 5) return "রাত";
        if (h < 12) return "সকাল";
        if (h < 15) return "দুপুর";
        if (h < 18) return "বিকাল";
        if (h < 20) return "সন্ধ্যা";
        return "রাত";
      }

      function pad2(n) {
        return toBnDigits(String(n).padStart(2, "0"));
      }

      function tickClock() {
        const t = getDhakaParts();
        const h12 = t.hour % 12 || 12;
        $("#liveDate").textContent =
          `📅 ${BN_DAYS[t.weekday]}, ${toBnDigits(t.day)} ${BN_MONTHS[t.month]} ${toBnDigits(t.year)}`;
        $("#liveClock").textContent =
          `⏰ ${getBnPeriod(t.hour)} ${pad2(h12)}:${pad2(t.minute)}:${pad2(t.second)}`;

        const testStart = new Date("2027-01-04T09:00:00+06:00");
        const testEnd = new Date("2027-01-25T12:00:00+06:00");
        const hscStart = new Date("2027-06-06T09:00:00+06:00");

        const statusEl = $("#liveStatus");
        if (t.now < testStart) {
          const diff = testStart - t.now;
          const d = Math.floor(diff / 864e5);
          const h = Math.floor((diff % 864e5) / 36e5);
          statusEl.className = "live-pill";
          statusEl.textContent = `🎯 টেস্ট শুরু হতে বাকি ${toBnDigits(d)} দিন ${toBnDigits(h)} ঘণ্টা`;
          $("#kpiTest").textContent = `${toBnDigits(d)} দিন`;
        } else if (t.now <= testEnd) {
          statusEl.className = "live-pill alert-pill";
          statusEl.textContent = "🔥 টেস্ট পরীক্ষা চলছে!";
          $("#kpiTest").textContent = "চলছে! 🔥";
        } else {
          statusEl.className = "live-pill ok-pill";
          statusEl.textContent = "🎉 টেস্ট শেষ! এখন HSC মিশন!";
          $("#kpiTest").textContent = "সম্পন্ন ✅";
        }

        const hscDiff = hscStart - t.now;
        if (hscDiff > 0) {
          const hd = Math.floor(hscDiff / 864e5);
          $("#kpiHsc").textContent = `${toBnDigits(hd)} দিন`;
        } else {
          $("#kpiHsc").textContent = "চলছে/শেষ";
        }

        updateNextExamCard(t.now);
      }

      function updateNextExamCard(now) {
        const next = EXAMS.find(
          (e) => new Date(e.date + "T12:00:00+06:00") > now,
        );
        if (!next) {
          $("#nextExamTitle").textContent = "🎉 সব টেস্ট পরীক্ষা সম্পন্ন!";
          $("#nextExamMeta").textContent =
            "এখন বিশ্রাম নাও এবং HSC ২০২৭ মিশনে এগিয়ে যাও 🚀";
          $("#nextExamCountdown").innerHTML = "";
          return;
        }
        const start = new Date(next.date + "T09:00:00+06:00");
        $("#nextExamTitle").textContent = `${next.emoji} ${next.title}`;
        $("#nextExamMeta").textContent =
          `📅 ${fmtBnDate(next.date)} (${next.day}) • ⏰ সকাল ৯:০০–১২:০০টা`;
        const diff = start - now;
        if (diff <= 0) {
          $("#nextExamCountdown").innerHTML =
            `<span class="badge red" style="font-size:15px;padding:8px 14px">🔥 এখন পরীক্ষা চলছে!</span>`;
        } else {
          const d = Math.floor(diff / 864e5);
          const h = Math.floor((diff % 864e5) / 36e5);
          const m = Math.floor((diff % 36e5) / 6e4);
          const s = Math.floor((diff % 6e4) / 1000);
          $("#nextExamCountdown").innerHTML = `
          <div class="cd-box"><strong>${pad2(d)}</strong><span>দিন</span></div>
          <div class="cd-box"><strong>${pad2(h)}</strong><span>ঘণ্টা</span></div>
          <div class="cd-box"><strong>${pad2(m)}</strong><span>মিনিট</span></div>
          <div class="cd-box"><strong>${pad2(s)}</strong><span>সেকেন্ড</span></div>
        `;
        }
      }

      /* ==================== GANTT TIMELINE (Dec 2026 - Oct 2029) ==================== */
      const G_START = Date.UTC(2026, 11, 1);
      const G_END = Date.UTC(2029, 9, 31);
      const G_SPAN = G_END - G_START;
      const pct = (iso) => {
        const t =
          typeof iso === "number" ? iso : Date.parse(iso + "T00:00:00Z");
        return Math.max(0, Math.min(100, ((t - G_START) / G_SPAN) * 100));
      };

      function showGanttInfo(seg, rowLabel) {
        const days =
          Math.round(
            (Date.parse(seg.e + "T00:00:00Z") -
              Date.parse(seg.s + "T00:00:00Z")) /
              864e5,
          ) + 1;
        $("#ganttInfo").innerHTML = `
        <b>${rowLabel} • ${seg.txt}</b>
        <span class="badge gold" style="margin-left:6px">📅 ${fmtBnDate(seg.s)} – ${fmtBnDate(seg.e)} • ${toBnDigits(days)} দিন</span>
        <div style="margin-top:4px">${seg.tip}</div>
      `;
      }

      function renderGantt() {
        const marks = [];
        for (let y = 2026, m = 11; y < 2029 || (y === 2029 && m <= 9); m += 3) {
          if (m > 11) {
            m -= 12;
            y++;
          }
          const label = `${BN_MONTHS_SHORT[m]}’${toBnDigits(String(y).slice(2))}`;
          marks.push({ pos: pct(Date.UTC(y, m, 1)), label });
        }

        const t = getDhakaParts();
        const nowPct = pct(Date.UTC(t.year, t.month, t.day));
        const todayTxt = `📍 আজ: ${toBnDigits(t.day)} ${BN_MONTHS_SHORT[t.month]}’${toBnDigits(String(t.year).slice(2))}`;
        const badgeTransform =
          nowPct < 10
            ? "translateX(0)"
            : nowPct > 90
              ? "translateX(-100%)"
              : "translateX(-50%)";
        const badgeLeft =
          nowPct < 10 ? "0%" : nowPct > 90 ? "100%" : `${nowPct}%`;

        let html = `<div class="gantt-ruler"><div></div><div class="ruler-track">`;
        marks.forEach((m) => {
          const tx =
            m.pos < 3
              ? "translateX(0)"
              : m.pos > 97
                ? "translateX(-100%)"
                : "translateX(-50%)";
          html += `<span class="ruler-mark" style="left:${m.pos}%;transform:${tx}">${m.label}</span>`;
        });
        html += `</div></div>`;

        GANTT_ROWS.forEach((r, ri) => {
          html += `<div class="gantt-row"><div class="gantt-label">${r.label}</div><div class="gantt-lane">`;
          marks.forEach(
            (m) =>
              (html += `<i class="guide-line" style="left:${m.pos}%"></i>`),
          );
          r.segs.forEach((s, si) => {
            const left = pct(s.s);
            const width = Math.max(2.2, pct(s.e) - left);
            html += `<div class="gantt-seg" data-ri="${ri}" data-si="${si}" style="left:${left}%;width:${width}%;--c:${s.c}">${s.txt}</div>`;
          });
          html += `</div></div>`;
        });

        html += `<div class="today-layer">
        <div class="today-badge" style="left:${badgeLeft};transform:${badgeTransform}">${todayTxt}</div>
        <div class="today-line" style="left:${nowPct}%"></div>
      </div>`;

        $("#ganttChart").innerHTML = html;

        $$(".gantt-seg").forEach((el) => {
          const seg = GANTT_ROWS[+el.dataset.ri].segs[+el.dataset.si];
          const rLabel = GANTT_ROWS[+el.dataset.ri].label;
          const activate = () => {
            $$(".gantt-seg").forEach((x) => x.classList.remove("active"));
            el.classList.add("active");
            showGanttInfo(seg, rLabel);
          };
          el.addEventListener("click", activate);
          el.addEventListener("mouseenter", activate);
        });

        showGanttInfo(GANTT_ROWS[0].segs[0], GANTT_ROWS[0].label);
      }

      /* ==================== CHARTS (Graceful Offline Fallback) ==================== */
      const charts = {};
      function makeChart(id, type, labels, data, colors, opts = {}) {
        const canvas = $("#" + id);
        const fb = $("#" + id + "Fb");
        if (!window.Chart) {
          if (canvas) canvas.style.display = "none";
          if (fb) {
            fb.style.display = "flex";
            if (type === "doughnut" && data.length === 2) {
              const total = Math.max(1, data[0] + data[1]);
              const p = Math.round((data[0] / total) * 100);
              const r = 56,
                c = 2 * Math.PI * r,
                off = c - (p / 100) * c;
              fb.innerHTML = `<svg class="ring-svg" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="${r}" fill="none" stroke="var(--bg-soft)" stroke-width="14"/>
              <circle cx="70" cy="70" r="${r}" fill="none" stroke="${colors[0]}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"/>
            </svg><div class="ring-text">${toBnDigits(p)}%</div>`;
            } else {
              const max = Math.max(1, ...data);
              fb.innerHTML = labels
                .map(
                  (l, i) => `
              <div style="width:100%;font-size:12.3px">
                <div style="display:flex;justify-content:space-between;gap:8px"><span>${escapeHtml(l)}</span><b>${toBnDigits(Math.round(data[i]).toLocaleString("en-IN"))}</b></div>
                <div class="prog-track" style="height:8px;margin:3px 0"><div style="height:100%;width:${(Math.max(0, data[i]) / max) * 100}%;background:${colors[i % colors.length]};border-radius:99px"></div></div>
              </div>`,
                )
                .join("");
            }
          }
          return;
        }
        if (canvas) canvas.style.display = "block";
        if (fb) fb.style.display = "none";
        if (charts[id]) charts[id].destroy();
        const ink = getComputedStyle(document.documentElement)
          .getPropertyValue("--mute")
          .trim();
        Chart.defaults.color = ink;
        Chart.defaults.font.family = '"Hind Siliguri", sans-serif';
        charts[id] = new Chart(canvas, {
          type,
          data: {
            labels,
            datasets: [
              {
                data,
                backgroundColor: colors,
                borderWidth: 0,
                borderRadius: type === "bar" ? 8 : 0,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: type === "doughnut", position: "bottom" },
            },
            ...opts,
          },
        });
      }

      /* ==================== EXAM ROUTINE ==================== */
      let examFilter = "all";
      let examViewMode = "card";

      function getGapText(idx) {
        if (idx === 0) return "🚀 প্রথম পরীক্ষা";
        const g =
          Math.round(
            (Date.parse(EXAMS[idx].date) - Date.parse(EXAMS[idx - 1].date)) /
              864e5,
          ) - 1;
        return g === 0 ? "🔥 টানা পরীক্ষা!" : `⏸️ ${toBnDigits(g)} দিন গ্যাপ`;
      }

      function renderExams() {
        const t = getDhakaParts();
        const now = t.now;
        const list = EXAMS.filter(
          (e) => examFilter === "all" || e.cat === examFilter,
        );
        const doneCount = S.examsDone.filter((id) =>
          EXAMS.some((e) => e.id === id),
        ).length;
        $("#examProgTxt").textContent = `${toBnDigits(doneCount)} / ১৩ সম্পন্ন`;
        $("#examProgBar").style.width = `${(doneCount / 13) * 100}%`;

        if (examViewMode === "table") {
          let html = `<div class="card scroll"><table><thead><tr><th>✓</th><th>তারিখ ও বার</th><th>বিষয়</th><th>সময়</th><th>গ্যাপ</th></tr></thead><tbody>`;
          list.forEach((e) => {
            const idx = EXAMS.findIndex((x) => x.id === e.id);
            const gapTxt = getGapText(idx);
            const checked = S.examsDone.includes(e.id);
            html += `<tr style="${checked ? "opacity:0.65;text-decoration:line-through" : ""}">
            <td><input type="checkbox" class="exam-chk" data-eid="${e.id}" ${checked ? "checked" : ""} style="width:18px;height:18px;accent-color:var(--emerald)"></td>
            <td><b>${fmtBnDate(e.date)}</b><br><small>${e.day}</small></td>
            <td>${e.emoji} <b>${e.title}</b></td>
            <td>⏰ ৯:০০–১২:০০</td>
            <td><span class="badge ${gapTxt.includes("টানা") ? "red" : "indigo"}">${gapTxt}</span></td>
          </tr>`;
          });
          html += `</tbody></table></div>`;
          $("#examContainer").innerHTML = html;
        } else {
          let html = `<div class="exam-grid">`;
          list.forEach((e) => {
            const idx = EXAMS.findIndex((x) => x.id === e.id);
            const gapTxt = getGapText(idx);
            const examEnd = new Date(e.date + "T12:00:00+06:00");
            const diffDays = Math.round(
              (Date.parse(e.date + "T00:00:00Z") -
                Date.parse(t.iso + "T00:00:00Z")) /
                864e5,
            );
            const status =
              diffDays > 0
                ? `<span class="badge gold">⏳ বাকি ${toBnDigits(diffDays)} দিন</span>`
                : diffDays === 0
                  ? now <= examEnd
                    ? `<span class="badge red">🔥 আজ!</span>`
                    : `<span class="badge emerald">✅ পরীক্ষা শেষ</span>`
                  : `<span class="badge emerald">✅ তারিখ শেষ</span>`;
            const checked = S.examsDone.includes(e.id);
            html += `
            <div class="exam-card ${checked ? "done" : ""}">
              <div class="exam-top">
                <div>
                  <small style="font-weight:700;color:var(--indigo)">📅 ${fmtBnDate(e.date)} • ${e.day}</small>
                  <div class="exam-title">${e.emoji} ${e.title}</div>
                </div>
                <label style="display:flex;align-items:center;gap:4px;font-size:12.5px;font-weight:700;cursor:pointer">
                  <input type="checkbox" class="exam-chk" data-eid="${e.id}" ${checked ? "checked" : ""} style="width:18px;height:18px;accent-color:var(--emerald)">
                  সম্পন্ন!
                </label>
              </div>
              <div class="exam-meta">
                <span class="badge teal">⏰ সকাল ৯:০০–১২:০০</span>
                <span class="badge ${gapTxt.includes("টানা") ? "red" : "indigo"}">${gapTxt}</span>
                ${status}
              </div>
              <div class="exam-tip">💡 ${e.tip}</div>
            </div>`;
          });
          html += `</div>`;
          $("#examContainer").innerHTML = html;
        }

        $$(".exam-chk").forEach((c) => {
          c.addEventListener("change", () => {
            const id = c.dataset.eid;
            S.examsDone = S.examsDone.filter((x) => x !== id);
            if (c.checked) {
              S.examsDone.push(id);
              toast("📚 আরেকটা পরীক্ষা সম্পন্ন! দারুণ!");
            }
            saveState();
            renderExams();
            updateProgress();
          });
        });
      }

      $$("#examFilters .pill").forEach((b) => {
        b.addEventListener("click", () => {
          examFilter = b.dataset.ef;
          $$("#examFilters .pill").forEach((p) =>
            p.classList.toggle("on", p === b),
          );
          renderExams();
        });
      });

      $("#toggleExamView").addEventListener("click", () => {
        examViewMode = examViewMode === "card" ? "table" : "card";
        $("#toggleExamView").textContent =
          examViewMode === "card" ? "📊 টেবিল ভিউ" : "🗂️ কার্ড ভিউ";
        renderExams();
      });

      /* ==================== ROADMAP ==================== */
      $("#roadmapSteps").innerHTML = ROADMAP_STEPS.map(
        (st) => `
      <details ${st.open ? "open" : ""}>
        <summary>
          <span>${st.icon} ধাপ ${toBnDigits(st.n)} • ${st.title}</span>
          <span class="badge indigo">${st.time}</span>
        </summary>
        <ul>${st.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
        <span class="badge gold" style="margin-top:4px">💡 ${st.tip}</span>
      </details>`,
      ).join("");

      /* ==================== BUDGET & FIXED § 16b WORK CALCULATOR ==================== */
      function nonNeg(id, fallback = 0) {
        const val = parseFloat($("#" + id).value);
        return Number.isFinite(val) ? Math.max(0, val) : fallback;
      }

      function updateBudget() {
        const rate = Math.max(1, nonNeg("rate", 133.53));
        const unis = Math.max(1, Math.round(nonNeg("unis", 4)));
        const blocked = Math.round(11904 * rate);
        const items = {
          "🏦 ব্লকড অ্যাকাউন্ট": blocked,
          "🧾 অ্যাকাউন্ট ফি": Math.round(nonNeg("prov", 227) * rate),
          "🇩🇪 Goethe কোর্স ও পরীক্ষা": Math.round(nonNeg("plan", 176500)),
          "📚 বই, যাতায়াত ও নোটারি": Math.round(nonNeg("bookTravel", 35000)),
          "🩺 ট্রাভেল ইন্স্যুরেন্স": Math.round(nonNeg("ins", 100) * rate),
          "📨 uni-assist": Math.round((75 + 30 * (unis - 1)) * rate),
          "🛂 ভিসা ও VFS": Math.round(75 * rate + 1900),
          "✈️ প্লেন টিকিট": Math.round(nonNeg("ticket", 70000)),
          "🎓 সেমিস্টার ফি ও বই": Math.round(nonNeg("sem", 350) * rate),
          "🛡️ বাফার ও Kaution": Math.round(nonNeg("buf", 200000)),
          "🔍 রিটেক/ভেরিফিকেশন": $("#ver").checked ? 35000 : 0,
        };
        const total = Object.values(items).reduce((a, b) => a + b, 0);
        $("#totalBudget").textContent = tk(total);
        $("#nonBlockedTxt").textContent =
          `ব্লকড বাদে অন্যান্য খরচ: ${tk(total - blocked)}`;

        const gap = $("#budgetGap");
        if (total <= 2200000) {
          gap.className = "badge emerald";
          gap.textContent = `✅ ৳২২ লাখের মধ্যে আছে (বাকি ${tk(2200000 - total)})`;
        } else if (total <= 2300000) {
          gap.className = "badge gold";
          gap.textContent = `ℹ️ ৳২২ লাখ ছাড়িয়েছে ${tk(total - 2200000)} (৳২৩ লাখের মধ্যে)`;
        } else {
          gap.className = "badge red";
          gap.textContent = `⚠️ ৳২৩ লাখ ছাড়িয়েছে ${tk(total - 2300000)}`;
        }

        const cols = [
          "#0ea5a4",
          "#f5b301",
          "#d62839",
          "#0d9488",
          "#06b6d4",
          "#4f46e5",
          "#10b981",
          "#fb7185",
          "#8b5cf6",
          "#64748b",
          "#f97316",
        ];
        makeChart(
          "budgetDonut",
          "doughnut",
          Object.keys(items),
          Object.values(items),
          cols,
        );
        makeChart(
          "costsBar",
          "bar",
          Object.keys(items).slice(1),
          Object.values(items).slice(1),
          cols.slice(1),
          { indexAxis: "y", plugins: { legend: { display: false } } },
        );
      }

      function drawGoetheChart() {
        makeChart(
          "goetheBar",
          "bar",
          ["A1 নিজে (পরীক্ষা ছাড়া)", "A1 নিজে + পরীক্ষা", "সব কোর্স + পরীক্ষা"],
          [135000, 149200, 176500],
          ["#0ea5a4", "#f5b301", "#4f46e5"],
          { plugins: { legend: { display: false } } },
        );
      }

      function updateWork() {
        const wage = nonNeg("wage", 0);
        const hrs = Math.min(10, nonNeg("hrs", 0));
        const shifts = Math.min(7, nonNeg("shifts", 0));
        const weeks = Math.min(52, nonNeg("weeks", 0));
        const rate = Math.max(1, nonNeg("rate", 133.53));
        const weeklyHrs = hrs * shifts;

        let days = 0;
        let method = "কোনো কাজ ধরা হয়নি।";
        if (hrs > 0 && shifts > 0 && weeks > 0) {
          const byDay = shifts * (hrs <= 4 ? 0.5 : 1);
          const byWeek = weeklyHrs <= 20 ? 2.5 : Infinity;
          if (byWeek < byDay) {
            days = Number((byWeek * weeks).toFixed(1));
            method = `হিসাব পদ্ধতি: সপ্তাহ হিসাবে (সপ্তাহে ${toBnDigits(weeklyHrs)} ঘণ্টা ≤ ২০ ঘণ্টা → প্রতি সপ্তাহে ২.৫ দিন, বেশি সুবিধাজনক!)`;
          } else {
            days = Number((byDay * weeks).toFixed(1));
            method = `হিসাব পদ্ধতি: দিন হিসাবে (${hrs <= 4 ? "≤৪ ঘণ্টা = ০.৫ দিন" : ">৪ ঘণ্টা = ১ দিন"} × ${toBnDigits(shifts)} শিফট/সপ্তাহ)`;
          }
        }

        const mo = (wage * hrs * shifts * weeks) / 12;

        $("#workDaysTxt").textContent = `${toBnDigits(days)} / ১৪০ দিন`;
        $("#workMethodTxt").textContent = method;
        $("#workProg").style.width = `${Math.min(100, (days / 140) * 100)}%`;
        const overDays = days > 140;
        const overWk = weeklyHrs > 20;
        $("#workProg").className =
          overDays || overWk ? "prog-fill red" : "prog-fill";
        $("#workBadge").className = overDays
          ? "badge red"
          : overWk
            ? "badge gold"
            : "badge emerald";
        $("#workBadge").textContent = overDays
          ? "⚠️ ১৪০ দিনের সীমা পার!"
          : overWk
            ? "⚠️ টার্মে >২০ ঘণ্টা/সপ্তাহ!"
            : "✓ সীমার মধ্যে";

        $("#workIncomeTxt").textContent =
          `মাসে গড় গ্রস আয়: €${toBnDigits(Math.round(mo))} (${tk(mo * rate)})`;

        const notes = [];
        if (mo > 633) {
          notes.push(
            "💡 ২০২৭ Minijob সীমা (€633)-এর বেশি — পেনশন/ট্যাক্স কাটার পর নেট আয় হাতে কম আসবে।",
          );
        } else if (mo > 0) {
          notes.push(
            "✅ ২০২৭ Minijob সীমা (€633)-এর মধ্যে (সাধারণত আয়করমুক্ত, পেনশন অপশনাল)।",
          );
        }
        if (overWk) {
          notes.push(
            "⚠️ সেমিস্টার চলাকালে ২০ ঘণ্টার বেশি কাজ করলে স্টুডেন্ট ইন্স্যুরেন্স স্ট্যাটাস ঝুঁকিতে পড়বে (শুধু ছুটিতে ফুল-টাইম করো)।",
          );
        }
        if (weeklyHrs >= 16) {
          notes.push(
            "📚 সতর্কতা: T-Kurs-এর প্রথম সেমিস্টারে সপ্তাহে ১৬+ ঘণ্টা কাজ পড়াশোনার জন্য ঝুঁকিপূর্ণ!",
          );
        }
        $("#workNoteTxt").textContent = notes.join(" ");

        makeChart(
          "incomeBar",
          "bar",
          ["তোমার গড় গ্রস আয়", "ব্লকড ভাতা", "Minijob ২০২৭"],
          [Math.round(mo), 992, 633],
          ["#10b981", "#0ea5a4", "#f5b301"],
          { plugins: { legend: { display: false } } },
        );
      }

      $$("#tab-money input, #tab-money select").forEach((el) => {
        el.addEventListener("input", () => {
          updateBudget();
          updateWork();
        });
      });

      /* ==================== FLASHCARDS, NON-REPEATING QUIZ & SEARCH ==================== */
      let cardPool = [...CARDS],
        ci = 0,
        flipped = false;
      function renderCard() {
        const c = cardPool[ci];
        const box = $("#flashcard");
        if (!c) {
          box.textContent = "কোনো কার্ড নেই";
          return;
        }
        box.innerHTML = flipped
          ? `<div>${c.bn}</div><div class="sub">${c.en}</div><div class="tip">💡 ${c.tip}</div>`
          : `<div>${c.de}</div><div class="sub" style="font-size:13.5px">ট্যাপ বা Space চেপে অর্থ দেখো 👆</div>`;
        $("#cardCounter").textContent =
          `${toBnDigits(ci + 1)} / ${toBnDigits(cardPool.length)}`;
      }
      $("#flashcard").addEventListener("click", () => {
        flipped = !flipped;
        renderCard();
      });
      $("#flashcard").addEventListener("keydown", (e) => {
        if (e.code === "Space" || e.code === "Enter") {
          e.preventDefault();
          flipped = !flipped;
          renderCard();
        }
      });
      $("#prevCard").addEventListener("click", () => {
        ci = (ci - 1 + cardPool.length) % cardPool.length;
        flipped = false;
        renderCard();
      });
      $("#nextCard").addEventListener("click", () => {
        ci = (ci + 1) % cardPool.length;
        flipped = false;
        renderCard();
      });
      $("#shuffleCard").addEventListener("click", () => {
        for (let i = cardPool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [cardPool[i], cardPool[j]] = [cardPool[j], cardPool[i]];
        }
        ci = 0;
        flipped = false;
        renderCard();
        toast("🔀 কার্ডগুলো এলোমেলো করা হয়েছে!");
      });
      $$("#cardCats .pill").forEach((b) => {
        b.addEventListener("click", () => {
          $$("#cardCats .pill").forEach((p) =>
            p.classList.toggle("on", p === b),
          );
          const cat = b.dataset.cat;
          cardPool = CARDS.filter((c) => !cat || c.cat === cat);
          ci = 0;
          flipped = false;
          renderCard();
        });
      });

      // Non-repeating Quiz
      let qScore = 0,
        qStreak = 0,
        lastQuizDe = null;
      function newQuiz() {
        const candidates = CARDS.filter((c) => c.de !== lastQuizDe);
        const q = candidates[(Math.random() * candidates.length) | 0];
        lastQuizDe = q.de;
        const distractors = CARDS.filter((c) => c.bn !== q.bn)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);
        const opts = [q, ...distractors].sort(() => Math.random() - 0.5);
        $("#quizArea").innerHTML = `
        <div style="font-size:24px;font-weight:700;margin-bottom:10px;color:var(--indigo)">${q.de}</div>
        ${opts.map((o) => `<button class="quiz-opt" data-ok="${o.de === q.de ? 1 : 0}">${o.bn}</button>`).join("")}
        <p id="quizFb" style="font-weight:700;margin-top:8px"></p>`;
        $$(".quiz-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            $$(".quiz-opt").forEach((b) => {
              b.disabled = true;
              if (b.dataset.ok === "1") b.classList.add("right");
            });
            if (btn.dataset.ok === "1") {
              qScore++;
              qStreak++;
              $("#quizFb").textContent = "🎉 সাবাশ! একদম ঠিক হয়েছে!";
              $("#quizFb").style.color = "var(--emerald)";
            } else {
              btn.classList.add("wrong");
              qStreak = 0;
              $("#quizFb").textContent = `❌ ভুল হয়েছে! সঠিক উত্তর: ${q.bn}`;
              $("#quizFb").style.color = "var(--red)";
            }
            $("#quizScore").textContent = `✅ স্কোর: ${toBnDigits(qScore)}`;
            $("#quizStreak").textContent = `🔥 স্ট্রিক: ${toBnDigits(qStreak)}`;
          });
        });
      }
      $("#newQuizBtn").addEventListener("click", newQuiz);

      // Searchable Word Table
      function renderWordTable(q = "") {
        const s = q.trim().toLowerCase();
        const catNames = {
          math: "📐 গণিত",
          physics: "⚡ পদার্থ",
          ee: "🔌 ইলেকট্রনিক্স/আইটি",
        };
        const rows = CARDS.filter(
          (c) =>
            !s ||
            c.de.toLowerCase().includes(s) ||
            c.en.toLowerCase().includes(s) ||
            c.bn.includes(s),
        );
        $("#wordTableBody").innerHTML =
          rows
            .map(
              (c) => `
        <tr><td><b>${c.de}</b></td><td>${c.en}</td><td>${c.bn}</td><td><span class="badge teal">${catNames[c.cat]}</span></td></tr>`,
            )
            .join("") ||
          `<tr><td colspan="4" style="text-align:center;color:var(--mute)">কোনো শব্দ পাওয়া যায়নি 😕</td></tr>`;
      }
      $("#wordSearch").addEventListener("input", (e) =>
        renderWordTable(e.target.value),
      );

      /* ==================== TRACKER & BACKUP ==================== */
      let trackFilter = "all";
      function renderTrackers() {
        const makeList = (elId, arr, isDoc) => {
          const filtered = arr.filter((x) => {
            const done = S.done.includes(x.id);
            return (
              trackFilter === "all" || (trackFilter === "done" ? done : !done)
            );
          });
          $("#" + elId).innerHTML =
            filtered
              .map((x) => {
                const done = S.done.includes(x.id);
                return `<label class="chk-item ${done ? "checked" : ""}">
            <input type="checkbox" class="trk-chk" value="${x.id}" ${done ? "checked" : ""}>
            <span>
              <span class="chk-title">${isDoc ? "📄" : x.icon} ${x.title}</span>
              <small>${x.time}${x.note ? " • " + x.note : ""}</small>
            </span>
          </label>`;
              })
              .join("") ||
            `<p class="mute" style="text-align:center;padding:12px">এই ফিল্টারে কোনো আইটেম নেই 🎉</p>`;
        };
        makeList("taskList", TASKS, false);
        makeList("docList", DOCS, true);

        $$(".trk-chk").forEach((c) => {
          c.addEventListener("change", () => {
            S.done = S.done.filter((i) => i !== c.value);
            if (c.checked) {
              S.done.push(c.value);
              toast("🎉 দারুণ! আরেকটা ধাপ শেষ!");
            }
            saveState();
            renderTrackers();
            updateProgress();
          });
        });
      }

      function updateProgress() {
        const tDone = TASKS.filter((x) => S.done.includes(x.id)).length;
        const dDone = DOCS.filter((x) => S.done.includes(x.id)).length;
        const eDone = EXAMS.filter((x) => S.examsDone.includes(x.id)).length;
        const totalAll = TASKS.length + DOCS.length + EXAMS.length;
        const pctAll = Math.round(((tDone + dDone + eDone) / totalAll) * 100);

        $("#homeTaskTxt").textContent =
          `${toBnDigits(tDone)} / ${toBnDigits(TASKS.length)}`;
        $("#homeDocTxt").textContent =
          `${toBnDigits(dDone)} / ${toBnDigits(DOCS.length)}`;
        $("#trkTaskTxt").textContent =
          `${toBnDigits(tDone)} / ${toBnDigits(TASKS.length)}`;
        $("#trkDocTxt").textContent =
          `${toBnDigits(dDone)} / ${toBnDigits(DOCS.length)}`;
        $("#overallPct").textContent = `${toBnDigits(pctAll)}%`;
        $("#overallBar").style.width = `${pctAll}%`;

        const trackCol = S.theme === "dark" ? "#234043" : "#dce6e4";
        makeChart(
          "taskRing",
          "doughnut",
          ["সম্পন্ন", "বাকি"],
          [tDone, TASKS.length - tDone],
          ["#0ea5a4", trackCol],
          { cutout: "70%" },
        );
        makeChart(
          "docRing",
          "doughnut",
          ["প্রস্তুত", "বাকি"],
          [dDone, DOCS.length - dDone],
          ["#10b981", trackCol],
          { cutout: "70%" },
        );
      }

      $$("#trackFilters .pill").forEach((b) => {
        b.addEventListener("click", () => {
          trackFilter = b.dataset.tf;
          $$("#trackFilters .pill").forEach((p) =>
            p.classList.toggle("on", p === b),
          );
          renderTrackers();
        });
      });

      $("#exportBtn").addEventListener("click", () => {
        const payload = { version: 2, ...S };
        const url = URL.createObjectURL(
          new Blob([JSON.stringify(payload, null, 2)], {
            type: "application/json",
          }),
        );
        const a = document.createElement("a");
        a.href = url;
        a.download = "germany-mission-backup.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast("💾 ব্যাকআপ ডাউনলোড হয়েছে!");
      });

      $("#importInput").addEventListener("change", async (e) => {
        try {
          const f = e.target.files[0];
          if (!f) return;
          const d = JSON.parse(await f.text());
          if (!Array.isArray(d.done)) throw new Error("invalid");
          const validIds = new Set([
            ...TASKS.map((x) => x.id),
            ...DOCS.map((x) => x.id),
          ]);
          const validExams = new Set(EXAMS.map((x) => x.id));
          S.done = [
            ...new Set(d.done.map(String).filter((id) => validIds.has(id))),
          ];
          S.examsDone = Array.isArray(d.examsDone)
            ? [
                ...new Set(
                  d.examsDone.map(String).filter((id) => validExams.has(id)),
                ),
              ]
            : S.examsDone;
          if (d.theme === "dark" || d.theme === "light") S.theme = d.theme;
          saveState();
          applyTheme();
          renderExams();
          renderTrackers();
          toast("✅ ব্যাকআপ সফলভাবে ফিরে এসেছে!");
        } catch (err) {
          toast("❌ ফাইলটি সঠিক ব্যাকআপ নয়!");
        }
        e.target.value = "";
      });

      $("#resetBtn").addEventListener("click", () => {
        if (window.confirm("সব টিক ও অগ্রগতি মুছে ফেলতে চাও?")) {
          S = { ...DEFAULT_STATE, theme: S.theme };
          saveState();
          renderExams();
          renderTrackers();
          updateProgress();
          toast("🔄 অগ্রগতি রিসেট করা হয়েছে!");
        }
      });

      /* ==================== PASSPORT CHECKER (Summer '29 + Winter '29) ==================== */
      function checkPassport() {
        const iss = $("#ppIssue").value;
        const exp = $("#ppExp").value;
        const box = $("#ppResult");

        if (!iss || !exp) {
          box.textContent =
            "📅 দুটি তারিখই দিলে Summer ’29, Winter ’29 ফলব্যাক ও পারমিট রিনিউ—সব যাচাই দেখাবে।";
          return;
        }
        const a = new Date(iss + "T00:00:00+06:00"),
          b = new Date(exp + "T00:00:00+06:00");
        if (b <= a) {
          box.textContent = "⚠️ মেয়াদ শেষের তারিখ ইস্যুর তারিখের পরে হতে হবে!";
          return;
        }
        const visaA = new Date("2029-01-01T00:00:00+06:00");
        const flyA = new Date("2029-04-01T00:00:00+06:00");
        const visaB = new Date("2029-08-01T00:00:00+06:00");
        const renew = new Date("2030-03-01T00:00:00+06:00");
        const monthsBetween = (from, to) =>
          Math.floor((to - from) / 2629800000);

        const ageAtVisa = (visaA - a) / 31557600000;
        const mVisaA = monthsBetween(visaA, b);
        const mFlyA = monthsBetween(flyA, b);
        const mVisaB = monthsBetween(visaB, b);
        const mRenew = monthsBetween(renew, b);

        const lines = [
          ageAtVisa < 10
            ? "✅ ইস্যুর বয়স: ভিসার সময় ১০ বছরের কম পুরোনো থাকবে।"
            : "⚠️ ইস্যুর বয়স: ভিসার সময় ১০ বছরের বেশি পুরোনো হবে — নতুন পাসপোর্ট লাগবে!",
          mVisaA >= 12
            ? `✅ Plan A ভিসা (জানু ’২৯): ${toBnDigits(mVisaA)} মাস মেয়াদ বাকি।`
            : mVisaA > 0
              ? `⚠️ Plan A ভিসা (জানু ’২৯): মাত্র ${toBnDigits(mVisaA)} মাস বাকি (যাত্রার সময় ~${toBnDigits(Math.max(0, mFlyA))} মাস) — রিনিউ করা নিরাপদ!`
              : "❌ Plan A ভিসার আগেই মেয়াদ শেষ — অবশ্যই রিনিউ করতে হবে!",
          mVisaB >= 6
            ? `✅ Plan B ফলব্যাক ভিসা (আগস্ট ’২৯): ${toBnDigits(mVisaB)} মাস মেয়াদ বাকি।`
            : "❌ Plan B (Winter ’২৯) ভিসার সময় মেয়াদ খুবই কম বা শেষ — ১৮+ বয়সেই ১০ বছরের নতুন পাসপোর্ট করো!",
          mRenew >= 6
            ? "✅ T-Kurs শেষে পারমিট বাড়ানোর সময়ও (মার্চ ’৩০) পর্যাপ্ত মেয়াদ থাকবে।"
            : "⚠️ T-Kurs শেষে পারমিট বাড়ানোর আগেই পাসপোর্ট রিনিউ লাগবে — তাই আবেদনের আগেই (২০২৮-এ) রিনিউ করা সবচেয়ে ভালো!",
        ];
        box.innerHTML = lines.map((l) => escapeHtml(l)).join("<br>");
      }
      $$("#ppIssue, #ppExp").forEach((el) => {
        el.addEventListener("input", checkPassport);
        el.addEventListener("change", checkPassport);
      });

      /* ==================== INIT ==================== */
      window.addEventListener("load", () => {
        const today = getDhakaParts().iso;
        let cur = false;
        $$(".route li").forEach((li) => {
          if (li.dataset.end < today) li.className = "past";
          else if (!cur) {
            li.className = "now";
            li.setAttribute("aria-current", "step");
            cur = true;
          }
        });
        renderGantt();
        renderExams();
        renderCard();
        newQuiz();
        renderWordTable();
        renderTrackers();
        applyTheme();
        tickClock();
        setInterval(tickClock, 1000);
      });

      /* ==================== PRINT BUTTON ==================== */
      document
        .getElementById("printExamBtn")
        .addEventListener("click", () => window.print());
