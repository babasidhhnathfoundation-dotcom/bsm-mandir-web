(function () {
  var T = {
    "brand.name": { hi: "बाबा सिद्धनाथ मंदिर", en: "Baba Siddhnath Mandir" },
    "brand.sub": { hi: "बराबर पहाड़ · मखदुमपुर · जहानाबाद", en: "Barabar Pahad · Makhdumpur · Jehanabad" },
    "nav.parichay": { hi: "परिचय", en: "About" },
    "nav.itihas": { hi: "इतिहास", en: "History" },
    "nav.darshan": { hi: "दर्शन", en: "Darshan" },
    "nav.puja": { hi: "पूजा-सेवा", en: "Puja & Seva" },
    "nav.daan": { hi: "दान", en: "Donate" },
    "nav.gallery": { hi: "गैलरी", en: "Gallery" },
    "nav.sampark": { hi: "संपर्क", en: "Contact" },

    "hero.eyebrow": { hi: "बराबर पहाड़ · मखदुमपुर · जहानाबाद, बिहार", en: "Barabar Pahad · Makhdumpur · Jehanabad, Bihar" },
    "hero.title": { hi: "बाबा सिद्धनाथ मंदिर", en: "Baba Siddhnath Mandir" },
    "hero.sub": { hi: "बराबर पहाड़ की सबसे ऊँची चोटी पर विराजमान — मगध का हिमालय, मगध का बाबाधाम", en: "Seated on the highest peak of Barabar Hills — the Himalaya of Magadh, the Babadham of Magadh" },
    "hero.ctaDaan": { hi: "दान करें", en: "Donate" },
    "hero.ctaPuja": { hi: "पूजा बुक करें", en: "Book a Puja" },
    "hero.ctaMap": { hi: "दिशा-निर्देश", en: "Directions" },

    "stat1v": { hi: "7वीं शताब्दी", en: "7th century" },
    "stat1l": { hi: "गुप्त काल में निर्मित", en: "Built in the Gupta period" },
    "stat2v": { hi: "1200 फीट", en: "1200 ft" },
    "stat2l": { hi: "पहाड़ की ऊँचाई", en: "Hill height" },
    "stat3v": { hi: "7 गुफाएँ", en: "7 caves" },
    "stat3l": { hi: "बराबर व नागार्जुन पहाड़ पर", en: "On Barabar & Nagarjuna hills" },
    "stat4v": { hi: "24 घंटे", en: "24 hours" },
    "stat4l": { hi: "दर्शन", en: "Darshan" },

    "parichay.kicker": { hi: "परिचय", en: "About" },
    "parichay.h2": { hi: "बराबर पहाड़ का आस्था-केंद्र", en: "The centre of faith on Barabar Hills" },
    "parichay.lead": { hi: "बाबा सिद्धनाथ (सिद्धेश्वर नाथ) महादेव बराबर पहाड़ की सबसे ऊँची चोटी पर विराजमान हैं। यह मंदिर सिद्धनाथ तीर्थ के नाम से प्रसिद्ध है और श्रद्धालु इसे मगध का बाबाधाम कहते हैं। इसी पहाड़ पर सम्राट अशोक के काल की सात प्राचीन शैल-कृत गुफाएँ भी हैं।", en: "Baba Siddhnath (Siddheshwar Nath) Mahadev sits on the highest peak of the Barabar Hills. The temple is known as Siddhnath Tirth, and devotees call it the Babadham of Magadh. The same hill holds seven ancient rock-cut caves from the time of Emperor Ashoka." },
    "c1t": { hi: "गुप्त काल की धरोहर", en: "A Gupta-era heritage" },
    "c1d": { hi: "सातवीं शताब्दी में गुप्त काल में बना यह शिव मंदिर बराबर पहाड़ की सबसे ऊँची चोटी पर स्थित है।", en: "This Shiva temple, built in the 7th century during the Gupta period, stands on the highest peak of the Barabar Hills." },
    "c2t": { hi: "मगध का बाबाधाम", en: "Babadham of Magadh" },
    "c2d": { hi: "सावन में जलाभिषेक के लिए दूर-दूर से हजारों श्रद्धालु आते हैं; मंदिर चौबीसों घंटे खुला रहता है।", en: "Thousands of devotees come from far away for jalabhishek in Sawan; the temple stays open round the clock." },
    "c3t": { hi: "बराबर की गुफाएँ", en: "The Barabar caves" },
    "c3d": { hi: "सम्राट अशोक और राजा दशरथ द्वारा कटवाई गई सात गुफाएँ — भारत की सबसे प्राचीन शैल-कृत गुफाएँ, आजीवक संप्रदाय की तपोस्थली।", en: "Seven caves cut on the orders of Emperor Ashoka and King Dasharatha — India's oldest rock-cut caves, a retreat of the Ajivika sect." },
    "c4t": { hi: "पातालगंगा", en: "Patal Ganga" },
    "c4d": { hi: "पहाड़ की तलहटी में विशाल जलाशय पातालगंगा — स्नान कर सीढ़ियों से मंदिर तक पहुँचा जाता है।", en: "The large Patal Ganga reservoir at the foot of the hill — bathe, then climb the steps to the temple." },

    "itihas.kicker": { hi: "इतिहास", en: "History" },
    "itihas.h2": { hi: "हजारों साल की गाथा", en: "A story of thousands of years" },
    "t1w": { hi: "3री शताब्दी ईसा पूर्व", en: "3rd century BCE" },
    "t1t": { hi: "मौर्य काल की गुफाएँ", en: "Caves of the Mauryan age" },
    "t1d": { hi: "सम्राट अशोक और उनके पौत्र राजा दशरथ ने आजीवक संतों के लिए बराबर की गुफाएँ कटवाईं — करण चौपर, सुदामा, लोमस ऋषि, विश्वकर्मा, वापी और नागार्जुन।", en: "Emperor Ashoka and his grandson King Dasharatha had the Barabar caves cut for Ajivika ascetics — Karan Chaupar, Sudama, Lomas Rishi, Vishwakarma, Vapi and Nagarjuna." },
    "t2w": { hi: "महाभारत काल की कथा", en: "The Mahabharata legend" },
    "t2t": { hi: "वाणेश्वर महादेव", en: "Baneshwar Mahadev" },
    "t2d": { hi: "मान्यता है कि शिवभक्त वाणासुर ने यहाँ पूजा की, इसलिए इन्हें वाणेश्वर महादेव भी कहा जाता है। किवदंती मंदिर निर्माण को बाण राजा (जरासंध के ससुर) से भी जोड़ती है।", en: "Legend says the Shiva devotee Vanasura worshipped here, which is why the Lord is also called Baneshwar Mahadev. Another legend credits the temple to Bana Raja, father-in-law of Jarasandha." },
    "t3w": { hi: "7वीं शताब्दी", en: "7th century" },
    "t3t": { hi: "गुप्त काल का मंदिर", en: "Temple of the Gupta period" },
    "t3d": { hi: "वर्तमान मंदिर गुप्त काल में बना। इन्हें नौ स्वयंभू नाथों में प्रथम कहा जाता है।", en: "The present temple was built in the Gupta period. He is called the first among the nine swayambhu Naths." },
    "t4w": { hi: "आज", en: "Today" },
    "t4t": { hi: "सिद्धनाथ तीर्थ", en: "Siddhnath Tirth" },
    "t4d": { hi: "सावन में जलाभिषेक के लिए हजारों श्रद्धालु आते हैं। देश-विदेश के पर्यटक बराबर की गुफाओं और मंदिर तक पहुँचते हैं।", en: "Thousands of devotees come for jalabhishek in Sawan. Visitors from India and abroad reach the Barabar caves and the temple." },

    "darshan.kicker": { hi: "दर्शन", en: "Darshan" },
    "darshan.h2": { hi: "दर्शन एवं आरती का समय", en: "Darshan and aarti timings" },
    "darshan.lead": { hi: "मंदिर में चौबीसों घंटे दर्शन होते हैं। आरती के समय:", en: "The temple is open for darshan round the clock. Aarti timings:" },
    "a1": { hi: "मंगला आरती", en: "Mangala Aarti" },
    "a2": { hi: "भोग आरती", en: "Bhog Aarti" },
    "a3": { hi: "संध्या आरती", en: "Sandhya Aarti" },
    "a4": { hi: "श्रृंगार दर्शन", en: "Shringar Darshan" },

    "puja.kicker": { hi: "पूजा-सेवा", en: "Puja & Seva" },
    "puja.h2": { hi: "पूजा, दर्शन पास और धर्मशाला", en: "Puja, darshan pass and dharamshala" },
    "p1t": { hi: "सामान्य पूजा", en: "Regular puja" },
    "p1d": { hi: "संकल्प के साथ बाबा का अभिषेक व पूजन।", en: "Abhishek and puja of Baba with a sankalp." },
    "p2t": { hi: "विशेष पूजा", en: "Special puja" },
    "p2d": { hi: "रुद्राभिषेक व विशेष अनुष्ठान — पहले से बुक कराएँ।", en: "Rudrabhishek and special rituals — book in advance." },
    "p3t": { hi: "VIP दर्शन पास", en: "VIP darshan pass" },
    "p3d": { hi: "सावन और पर्व के दिनों में कतार से बचने के लिए पास।", en: "A pass to skip the queue during Sawan and festivals." },
    "p4t": { hi: "धर्मशाला", en: "Dharamshala" },
    "p4d": { hi: "मंदिर परिसर में रुकने की व्यवस्था — फोन से बुकिंग।", en: "Stay inside the temple premises — book by phone." },
    "puja.note": { hi: "बुकिंग व जानकारी के लिए ईमेल करें: रवि कांत (निदेशक) — babasidhhnathfoundation@gmail.com", en: "For booking and details email Ravi Kant (Director) — babasidhhnathfoundation@gmail.com" },

    "daan.kicker": { hi: "दान", en: "Donate" },
    "daan.h2": { hi: "मंदिर जीर्णोद्धार में सहयोग करें", en: "Support the temple's restoration" },
    "daan.qrCap": { hi: "QR स्कैन करके दान करें — Google Pay, PhonePe, Paytm, BHIM", en: "Scan the QR to donate — Google Pay, PhonePe, Paytm, BHIM" },
    "daan.upiLabel": { hi: "UPI आईडी", en: "UPI ID" },
    "daan.copy": { hi: "कॉपी करें", en: "Copy" },
    "daan.acName": { hi: "खाता नाम", en: "Account name" },
    "daan.acNo": { hi: "खाता संख्या", en: "Account number" },
    "daan.bank": { hi: "बैंक", en: "Bank" },
    "daan.bankV": { hi: "पंजाब नेशनल बैंक (PNB), तेलहारा", en: "Punjab National Bank (PNB), Telhara" },
    "daan.cats": { hi: "दान श्रेणियाँ: जीर्णोद्धार · अन्नदान · सामान्य दान", en: "Donation categories: Restoration · Annadan · General donation" },

    "gallery.kicker": { hi: "गैलरी", en: "Gallery" },
    "gallery.h2": { hi: "मंदिर की झलक", en: "Glimpses of the temple" },
    "g1": { hi: "मंदिर परिसर, बराबर पहाड़", en: "Temple premises, Barabar Hills" },
    "g2": { hi: "बाबा सिद्धेश्वर नाथ मंदिर", en: "Baba Siddheshwar Nath temple" },
    "g3": { hi: "गर्भगृह से दर्शन", en: "Darshan from the sanctum" },
    "g4": { hi: "सावन मेला (कलात्मक चित्र)", en: "Sawan fair (artist's impression)" },
    "g5": { hi: "प्रस्तावित धर्मशाला (कलात्मक चित्र)", en: "Proposed dharamshala (artist's impression)" },

    "sampark.kicker": { hi: "संपर्क", en: "Contact" },
    "sampark.h2": { hi: "कैसे पहुँचें", en: "How to reach" },
    "s1t": { hi: "मंदिर का पता", en: "Temple address" },
    "s1d": { hi: "बाबा सिद्धनाथ मंदिर, बराबर पहाड़, मखदुमपुर, जहानाबाद, बिहार", en: "Baba Siddhnath Mandir, Barabar Pahad, Makhdumpur, Jehanabad, Bihar" },
    "s2t": { hi: "फाउंडेशन कार्यालय", en: "Foundation office" },
    "s2d": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन, तेलहारा (नालंदा), बिहार – 801306", en: "Baba Siddhnath Mandir Jirnodhar Seva Foundation, Telhara (Nalanda), Bihar – 801306" },
    "s3t": { hi: "ईमेल", en: "Email" },
    "s3d": { hi: "रवि कांत, निदेशक", en: "Ravi Kant, Director" },
    "s4t": { hi: "दूरी", en: "Distance" },
    "s4d": { hi: "पटना से ~75 किमी · गया से ~50 किमी · जहानाबाद से ~25 किमी · मखदुमपुर से ~12 किमी", en: "About 75 km from Patna · 50 km from Gaya · 25 km from Jehanabad · 12 km from Makhdumpur" },
    "sampark.lead": { hi: "पैदल रास्ता पातालगंगा, गऊघाट/हथियाबोर और बावन सीढ़ी से मंदिर तक जाता है।", en: "Footpaths climb to the temple from Patal Ganga, Gaughat/Hathiyabore and Bawan Seedhi." },
    "sampark.map": { hi: "Google Maps पर देखें", en: "View on Google Maps" },

    "foot.name": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन", en: "Baba Siddhnath Mandir Jirnodhar Seva Foundation" },
    "foot.place": { hi: "तेलहारा (नालंदा), बिहार – 801306", en: "Telhara (Nalanda), Bihar – 801306" },
    "foot.tech": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन द्वारा प्रबंधित एवं RGT Memorial Foundation द्वारा तकनीकी सहयोग", en: "Managed by Baba Siddhnath Mandir Jirnodhar Seva Foundation · Technical support by RGT Memorial Foundation" }
  };

  var lang = "hi";
  try { lang = localStorage.getItem("bsm-lang") || "hi"; } catch (e) {}

  function apply(l) {
    lang = l;
    document.documentElement.lang = l === "hi" ? "hi" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var entry = T[key];
      if (entry && entry[l]) el.textContent = entry[l];
    });
    document.title = l === "hi"
      ? "बाबा सिद्धनाथ मंदिर · बराबर पहाड़, मखदुमपुर, जहानाबाद"
      : "Baba Siddhnath Mandir · Barabar Pahad, Makhdumpur, Jehanabad";
    var btn = document.getElementById("langBtn");
    if (btn) btn.textContent = l === "hi" ? "English" : "हिंदी";
    try { localStorage.setItem("bsm-lang", l); } catch (e) {}
  }

  document.getElementById("langBtn").addEventListener("click", function () {
    apply(lang === "hi" ? "en" : "hi");
  });

  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  var copyBtn = document.getElementById("copyUpi");
  copyBtn.addEventListener("click", function () {
    var text = document.getElementById("upiId").textContent.trim();
    var done = function () {
      copyBtn.textContent = lang === "hi" ? "कॉपी हो गया" : "Copied";
      setTimeout(function () { copyBtn.textContent = lang === "hi" ? "कॉपी करें" : "Copy"; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {});
    } else {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  });

  apply(lang);
})();
