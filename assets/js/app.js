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
    "nav.home": { hi: "होम", en: "Home" },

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

    "pc.p2": { hi: "बराबर पहाड़ (वाणावर पहाड़) जहानाबाद जिले के मखदुमपुर प्रखंड में है और इसे \"मगध का हिमालय\" कहा जाता है — यह लगभग 1200 फीट ऊँचा है। इसी पहाड़ की सबसे ऊँची चोटी पर बाबा सिद्धनाथ (सिद्धेश्वर नाथ) महादेव का प्राचीन मंदिर है।", en: "Barabar hill (Vanavar hill) lies in Makhdumpur block of Jehanabad district and is called the Himalaya of Magadh — about 1200 ft high. On its highest peak stands the ancient temple of Baba Siddhnath (Siddheshwar Nath) Mahadev." },
    "pc.p3": { hi: "मान्यता है कि शिवभक्त वाणासुर ने यहाँ तपस्या की थी, इसलिए इन्हें वाणेश्वर महादेव भी कहा जाता है। इन्हें नौ स्वयंभू नाथों में प्रथम माना जाता है। पहाड़ की तलहटी में विशाल जलाशय पातालगंगा है; वहाँ स्नान कर सीढ़ियों से मंदिर तक पहुँचा जाता है।", en: "Legend says the Shiva devotee Vanasura performed penance here, so he is also called Baneshwar Mahadev. He is held to be the first among the nine swayambhu Naths. At the foot of the hill is the large Patal Ganga reservoir; bathe there and climb the steps to the temple." },
    "pc.p4": { hi: "इसी पहाड़ पर सम्राट अशोक और उनके पौत्र राजा दशरथ द्वारा कटवाई गई सात शैल-कृत गुफाएँ हैं — भारत की सबसे प्राचीन रॉक-कट गुफाएँ (तीसरी शताब्दी ईसा पूर्व), जो आजीवक संतों की तपोस्थली रहीं। सावन (जुलाई–अगस्त) में जलाभिषेक के लिए हजारों श्रद्धालु दूर-दूर से आते हैं।", en: "On the same hill are seven rock-cut caves made on the orders of Emperor Ashoka and his grandson King Dasharatha — India's oldest rock-cut caves (3rd century BCE), once a retreat of Ajivika ascetics. In Sawan (July–August) thousands come from far for jalabhishek." },
    "pc.factsTitle": { hi: "एक नज़र में", en: "At a glance" },
    "pc.f1l": { hi: "स्थान", en: "Location" },
    "pc.f1v": { hi: "बराबर पहाड़, मखदुमपुर, जहानाबाद, बिहार", en: "Barabar Pahad, Makhdumpur, Jehanabad, Bihar" },
    "pc.f2l": { hi: "ऊँचाई", en: "Height" },
    "pc.f2v": { hi: "लगभग 1200 फीट (मगध का हिमालय)", en: "About 1200 ft (Himalaya of Magadh)" },
    "pc.f3l": { hi: "मंदिर का काल", en: "Temple period" },
    "pc.f3v": { hi: "7वीं शताब्दी · गुप्त काल", en: "7th century · Gupta period" },
    "pc.f4l": { hi: "गुफाएँ", en: "Caves" },
    "pc.f4v": { hi: "7 — 4 बराबर पहाड़ पर, 3 नागार्जुन पहाड़ पर", en: "7 — 4 on Barabar hill, 3 on Nagarjuna hill" },
    "pc.f5l": { hi: "दर्शन", en: "Darshan" },
    "pc.f5v": { hi: "चौबीसों घंटे", en: "Round the clock" },
    "pc.f6l": { hi: "दूरी", en: "Distance" },
    "pc.f6v": { hi: "पटना से ~75 किमी · गया से ~50 किमी · जहानाबाद से ~25 किमी · मखदुमपुर से ~12 किमी", en: "About 75 km from Patna · 50 km from Gaya · 25 km from Jehanabad · 12 km from Makhdumpur" },
    "pc.refTitle": { hi: "स्रोत एवं संदर्भ", en: "Sources and references" },
    "pc.ref1": { hi: "जहानाबाद जिला — बराबर गुफाएँ", en: "Jehanabad district — Barabar Caves" },
    "pc.ref2": { hi: "बिहार पर्यटन — सिद्धेश्वर नाथ", en: "Bihar Tourism — Siddheshwar Nath" },
    "pc.ref3": { hi: "Wikipedia — Barabar Caves", en: "Wikipedia — Barabar Caves" },
    "pc.ref4": { hi: "दैनिक जागरण रिपोर्ट", en: "Dainik Jagran report" },
    "pc.ref5": { hi: "प्रभात खबर रिपोर्ट", en: "Prabhat Khabar report" },
    "pc.ref6": { hi: "News18 — वाणावर रोपवे रिपोर्ट", en: "News18 — Vanavar ropeway report" },
    "pc.ref7": { hi: "दैनिक जागरण — रोपवे रिपोर्ट", en: "Dainik Jagran — ropeway report" },
    "pc.ref8": { hi: "News18 — गऊ घाट रोपवे", en: "News18 — Gau Ghat ropeway" },

    "rt.title": { hi: "मंदिर तक पहुँचने के रास्ते", en: "Routes to the temple" },
    "rt.r1": { hi: "पातालगंगा से — तलहटी में जलाशय के पास से सीढ़ियाँ ऊपर मंदिर तक; यहीं बाज़ार सजता है और यह रास्ता सबसे लोकप्रिय है, रास्ते में बैठने-आराम की व्यवस्था है", en: "From Patal Ganga — steps from the reservoir at the foot of the hill up to the temple; a market sets up here and this is the most popular route, with places to sit and rest on the way" },
    "rt.r2": { hi: "गऊ घाट से — दूसरा पैदल रास्ता; इसी तरफ से बिहार सरकार का रोपवे बन रहा है", en: "From Gau Ghat — the second walking route; the Bihar government's ropeway is being built on this side" },
    "rt.r3": { hi: "बावन सीढ़ी / हथियाबोर से — तीसरा पैदल रास्ता", en: "From Bawan Seedhi / Hathiyabore — the third walking route" },
    "rt.rope1": { hi: "बिहार सरकार द्वारा गऊ घाट की तरफ से रोपवे बनाया जा रहा है (दामोदर रोपवे प्रोजेक्ट) — लंबाई लगभग 1200 मीटर, 18 ट्रॉलियाँ, 4 टावर और लागत लगभग 24 करोड़ रुपये। दूसरा अलाइनमेंट पातालगंगा की तरफ (लगभग 1000 मीटर) है; दोनों मंदिर के ठीक सामने मिलते हैं। ट्रायल चल रहा है और जल्द शुरुआत की उम्मीद है।", en: "The Bihar government is building a ropeway from the Gau Ghat side (Damodar Ropeway Project) — about 1200 m long, 18 trolleys, 4 towers and a cost of about ₹24 crore. A second alignment runs from the Patal Ganga side (about 1000 m); both meet right in front of the temple. Trials are on and a start is expected soon." },
    "rt.rope2": { hi: "रोपवे से बुजुर्गों, बच्चों और हर श्रद्धालु के लिए पहाड़ की चोटी तक पहुँचना आसान होगा। साथ ही सीढ़ी मार्ग का सुधार भी चल रहा है — 48 लाख की लागत से सीढ़ियाँ, लगभग 10.30 फीट चौड़ा मार्ग, बेंच, शेड, गेज़ेबो और पेयजल की व्यवस्था (49 करोड़ की समग्र विकास योजना)।", en: "The ropeway will make the hilltop easy to reach for the elderly, children and every devotee. The step path is being improved too — steps costing ₹48 lakh, a path about 10.30 ft wide, benches, sheds, gazebos and drinking water (a ₹49 crore development plan)." },
    "rt.vidTitle": { hi: "वीडियो — Bihar Tourism (आधिकारिक YouTube चैनल) से", en: "Videos — from Bihar Tourism (official YouTube channel)" },
    "rt.v1": { hi: "शिव सर्किट — हरिहर नाथ, कोटेश्वरनाथ, सिद्धेश्वरनाथ, बराबर गुफाएँ | स्रोत एवं श्रेय: Bihar Tourism (आधिकारिक YouTube चैनल) · कॉपीराइट: यह वीडियो Bihar Tourism के YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "Shiv Circuit — Harihar Nath, Koteswarnath, Siddheshwarnath, Barabar Caves | source and credit: Bihar Tourism (official YouTube channel) · Copyright: this video belongs to Bihar Tourism's YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },
    "rt.v2": { hi: "बराबर गुफाएँ — जहानाबाद, बिहार (Discovery Channel) | स्रोत एवं श्रेय: Bihar Tourism (आधिकारिक YouTube चैनल) · कॉपीराइट: यह वीडियो Bihar Tourism के YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "Barabar Caves — Jehanabad, Bihar (Discovery Channel) | source and credit: Bihar Tourism (official YouTube channel) · Copyright: this video belongs to Bihar Tourism's YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },
    "rt.v3": { hi: "बराबर / वाणावर रोपवे — Matargashti vlogs (YouTube) | स्रोत एवं श्रेय: Matargashti (@Matargashtivlogs) · कॉपीराइट: यह वीडियो Matargashti vlogs के YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "Barabar / Vanavar ropeway — Matargashti vlogs (YouTube) | source and credit: Matargashti (@Matargashtivlogs) · Copyright: this video belongs to Matargashti vlogs's YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },
    "rt.v4": { hi: "बराबर पहाड़ — सावन माह का प्रथम दिन 2026 | स्रोत एवं श्रेय: MR ROX VLOG (@MRROXVLOG) · कॉपीराइट: यह वीडियो MR ROX VLOG के YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "Barabar Pahad — first day of Sawan 2026 | source and credit: MR ROX VLOG (@MRROXVLOG) · Copyright: this video belongs to MR ROX VLOG's YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },
    "rt.v5": { hi: "बराबर गुफाएँ, जहानाबाद — बिहार पर्यटन (Bihar Tourism) | स्रोत एवं श्रेय: Bihar Tourism (आधिकारिक YouTube चैनल) · कॉपीराइट: यह वीडियो Bihar Tourism के आधिकारिक YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) के माध्यम से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "Barabar Caves, Jehanabad — Bihar Tourism | source and credit: Bihar Tourism (official YouTube channel) · Copyright: this video belongs to Bihar Tourism's official YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },
    "rt.v6": { hi: "बराबर गुफाएँ — 2300 साल पुरानी बौद्ध गुफा | स्रोत एवं श्रेय: The Janta Live (@TheJantaLiveHindi) · कॉपीराइट: यह वीडियो The Janta Live के YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "Barabar Caves — a 2300-year-old Buddhist cave | source and credit: The Janta Live (@TheJantaLiveHindi) · Copyright: this video belongs to The Janta Live's YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },
    "rt.v7": { hi: "बराबर पहाड़ और गुफाओं का भ्रमण — पूरी जानकारी | स्रोत एवं श्रेय: Ghoomakkar (@Ghoomakkar) · कॉपीराइट: यह वीडियो Ghoomakkar के YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "A tour of Barabar Hills and Caves — full information | source and credit: Ghoomakkar (@Ghoomakkar) · Copyright: this video belongs to Ghoomakkar's YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },
    "rt.v8": { hi: "बराबर गुफाओं के रहस्य — प्राचीन ध्वनि और आध्यात्म | स्रोत एवं श्रेय: Before Us by Spreha (@Beforeusbyspreha) · कॉपीराइट: यह वीडियो Before Us by Spreha के YouTube चैनल का है, यहाँ केवल एम्बेड (YouTube player) से दिखाया गया है — सर्वाधिकार मूल कृतिकार/चैनल के पास सुरक्षित है।", en: "Secrets of Barabar Caves — ancient sound and spirituality | source and credit: Before Us by Spreha (@Beforeusbyspreha) · Copyright: this video belongs to Before Us by Spreha's YouTube channel and is shown here only as an embedded YouTube player — all rights remain with the original creator/channel." },

    "it.p1": { hi: "बराबर पहाड़ और यहाँ का सिद्धनाथ मंदिर — दोनों का इतिहास हज़ारों साल पुराना है। पहाड़ पर सम्राट अशोक के काल की गुफाएँ हैं, और सबसे ऊँची चोटी पर गुप्त काल का शिव मंदिर।", en: "The Barabar hill and its Siddhnath temple both have a history thousands of years old. The hill holds caves of Emperor Ashoka's time, and on the highest peak a Shiva temple of the Gupta period." },
    "t0w": { hi: "प्राचीन नाम", en: "Ancient names" },
    "t0t": { hi: "वाणावर से बराबर", en: "From Vanavar to Barabar" },
    "t0d": { hi: "पुराने ग्रंथों में इस पहाड़ को वाणावर, खलित पर्वत, नागार्जुन पर्वत और गोरथगिरि कहा गया है। माना जाता है कि यहाँ राजा वाणासुर का राज था, इसी से \"वाणावर\" नाम पड़ा।", en: "Old texts call this hill Vanavar, Khalita Parvat, Nagarjuna Parvat and Gorathagiri. It is believed King Vanasura ruled here, which gave the name Vanavar." },
    "it.caveTitle": { hi: "बराबर की सात गुफाएँ", en: "The seven Barabar caves" },
    "it.c1": { hi: "करण चौपर — सबसे बड़ी गुफा, अशोक के शिलालेख के साथ", en: "Karan Chaupar — the largest cave, with an Ashoka inscription" },
    "it.c2": { hi: "सुदामा — सादा, चौकोर कक्ष", en: "Sudama — a plain, square chamber" },
    "it.c3": { hi: "लोमस ऋषि — सुंदर तोरण (मेहराब) वाली गुफा", en: "Lomas Rishi — the cave with a carved arch" },
    "it.c4": { hi: "विश्वकर्मा (विश्व झोपड़ी) — छोटी कक्ष", en: "Vishwakarma (Vishva Jhopri) — a small chamber" },
    "it.c5": { hi: "वापी, नागार्जुन आदि — नागार्जुन पहाड़ पर", en: "Vapi, Nagarjuna and others — on Nagarjuna hill" },
    "it.refTitle": { hi: "स्रोत एवं संदर्भ", en: "Sources and references" },
    "it.ref1": { hi: "जहानाबाद जिला — बराबर गुफाएँ", en: "Jehanabad district — Barabar Caves" },
    "it.ref2": { hi: "Wikipedia — Barabar Caves", en: "Wikipedia — Barabar Caves" },
    "it.ref3": { hi: "दैनिक जागरण रिपोर्ट", en: "Dainik Jagran report" },
    "it.ref4": { hi: "प्रभात खबर रिपोर्ट", en: "Prabhat Khabar report" },

    "ds.moreTitle": { hi: "दर्शन की बातें", en: "About darshan" },
    "ds.m1": { hi: "मंदिर चौबीसों घंटे खुला रहता है — कोई प्रवेश शुल्क नहीं।", en: "The temple stays open round the clock — no entry fee." },
    "ds.m2": { hi: "सावन (जुलाई–अगस्त) में जलाभिषेक के लिए हजारों श्रद्धालु आते हैं; सुबह जल्दी पहुँचना अच्छा रहता है।", en: "In Sawan (July–August) thousands come for jalabhishek; arriving early morning is better." },
    "ds.m3": { hi: "पहाड़ पर पैदल सीढ़ियाँ हैं — पातालगंगा, गऊघाट/हथियाबोर और बावन सीढ़ी से रास्ता है।", en: "Footpaths climb the hill — from Patal Ganga, Gaughat/Hathiyabore and Bawan Seedhi." },
    "ds.m4": { hi: "पहाड़ की तलहटी में पातालगंगा जलाशय — स्नान करके ऊपर मंदिर तक जाया जाता है।", en: "At the foot of the hill is the Patal Ganga reservoir — bathe and then climb to the temple." },
    "ds.ref1": { hi: "Google Maps पर देखें", en: "View on Google Maps" },
    "ds.ref2": { hi: "जहानाबाद जिला — बराबर गुफाएँ", en: "Jehanabad district — Barabar Caves" },

    "pj.stepsTitle": { hi: "बुकिंग कैसे करें", en: "How to book" },
    "pj.s1": { hi: "पूजा/सेवा और तारीख़ चुनें।", en: "Choose the puja/seva and a date." },
    "pj.s2": { hi: "ईमेल (babasidhhnathfoundation@gmail.com) या ऐप से बुकिंग भेजें।", en: "Send the booking by email (babasidhhnathfoundation@gmail.com) or through the app." },
    "pj.s3": { hi: "फाउंडेशन की पुष्टि के बाद समय तय हो जाता है।", en: "The time is fixed once the foundation confirms." },
    "pj.s4": { hi: "पूजा के दिन पास लेकर मंदिर पहुँचें।", en: "On the day, bring the pass to the temple." },

    "dn.useTitle": { hi: "दान कहाँ लगता है", en: "Where the donation goes" },
    "dn.u1": { hi: "जीर्णोद्धार — मंदिर परिसर और पहाड़ पर निर्माण-कार्य।", en: "Restoration — building work in the temple premises and on the hill." },
    "dn.u2": { hi: "अन्नदान — भंडारा और प्रसाद वितरण।", en: "Annadan — bhandara and prasad distribution." },
    "dn.u3": { hi: "सामान्य दान — सेवा-कार्य और रखरखाव।", en: "General donation — seva work and upkeep." },
    "dn.ref1": { hi: "फाउंडेशन के बारे में", en: "About the foundation" },
    "dn.ref2": { hi: "पंजीयन दस्तावेज़", en: "Registration documents" },

    "gl.more": { hi: "और तस्वीरें डाउनलोड सेक्शन के मीडिया में हैं।", en: "More photos are in the Media category of the Downloads section." },
    "gl.ref1": { hi: "मीडिया डाउनलोड करें", en: "Download media" },
    "gl.ytNote": { hi: "बाबा सिद्धनाथ मंदिर के YouTube चैनल पर दर्शन, आरती और मंदिर के वीडियो देखें।", en: "Watch darshan, aarti and temple videos on the Baba Siddhnath Mandir YouTube channel." },
    "gl.ytLink": { hi: "YouTube चैनल देखें", en: "Visit the YouTube channel" },
    "yt.title": { hi: "बाबा सिद्धनाथ मंदिर का आधिकारिक YouTube चैनल — BSMJSF", en: "Baba Siddhnath Mandir's official YouTube channel — BSMJSF" },
    "yt.sub": { hi: "दर्शन, आरती, सावन मेला और मंदिर की झलक के वीडियो — नए वीडियो के लिए चैनल Subscribe करें और घंटी दबाएँ।", en: "Videos of darshan, aarti, Sawan mela and the temple — Subscribe to the channel and press the bell for new videos." },
    "yt.subBtn": { hi: "Subscribe करें", en: "Subscribe" },
    "yt.visitBtn": { hi: "चैनल देखें", en: "Visit the channel" },
    "apppromo.title": { hi: "बाबा सिद्धनाथ मंदिर Android ऐप — डाउनलोड करें", en: "Baba Siddhnath Mandir Android app — download now" },
    "apppromo.sub": { hi: "ऐप से दान, दर्शन और सभी बुकिंग आसानी से करें — APK डाउनलोड सेक्शन में उपलब्ध है।", en: "Donate, darshan and all bookings easily in the app — the APK is in the Downloads section." },
    "apppromo.btn": { hi: "ऐप डाउनलोड करें", en: "Download the app" },
    "apppromo.btn2": { hi: "डाउनलोड पेज", en: "Downloads page" },

    "fd.ref1": { hi: "MCA पर CIN सत्यापित करें", en: "Verify the CIN on MCA" },
    "fd.ref2": { hi: "पंजीयन दस्तावेज़ डाउनलोड", en: "Download registration documents" },

    "sp.routeTitle": { hi: "पहुँचने के रास्ते", en: "Routes to reach" },
    "sp.r1": { hi: "पटना से सड़क मार्ग ~75 किमी (मखदुमपुर होते हुए)", en: "About 75 km by road from Patna (via Makhdumpur)" },
    "sp.r2": { hi: "गया से ~50 किमी", en: "About 50 km from Gaya" },
    "sp.r3": { hi: "जहानाबाद से ~25 किमी", en: "About 25 km from Jehanabad" },
    "sp.r4": { hi: "मखदुमपुर से ~12 किमी", en: "About 12 km from Makhdumpur" },
    "sp.ref1": { hi: "Google Maps पर देखें", en: "View on Google Maps" },
    "sp.ref2": { hi: "जहानाबाद जिला वेबसाइट", en: "Jehanabad district website" },

    "pc2.featTitle": { hi: "मंदिर की विशेषताएँ", en: "Temple features" },
    "pc2.f1": { hi: "स्वयंभू शिवलिंग — मान्यता है कि शिवलिंग यहीं स्वयं प्रकट हुआ", en: "Swayambhu Shivling — believed to have appeared here on its own" },
    "pc2.f2": { hi: "नौ स्वयंभू नाथों में प्रथम; शिवभक्त वाणासुर के कारण \"वाणेश्वर महादेव\" भी कहे जाते हैं", en: "First among the nine swayambhu Naths; also called Baneshwar Mahadev after the devotee Vanasura" },
    "pc2.f3": { hi: "चौबीसों घंटे दर्शन; दिन में चार आरतियाँ — 06:30, 12:00, 19:00 और 20:30", en: "Darshan round the clock; four aartis a day — 06:30, 12:00, 19:00 and 20:30" },
    "pc2.f4": { hi: "सावन में जलाभिषेक, शिवरात्रि और हर पूर्णिमा पर विशेष भीड़", en: "Jalabhishek in Sawan, and big crowds on Shivratri and every Purnima" },
    "pc2.f5": { hi: "सावन में लगभग एक महीने तक मेला भी लगता है", en: "A fair is held for about a month during Sawan" },
    "pc2.hillTitle": { hi: "पहाड़ और परिवेश", en: "The hill and surroundings" },
    "pc2.h1": { hi: "पहाड़ पर पैदल सीढ़ियाँ बनी हैं — पातालगंगा, गऊघाट/हथियाबोर और बावन सीढ़ी से ऊपर मंदिर तक पहुँचा जाता है। पहाड़ की तलहटी में पातालगंगा का विशाल जलाशय है; परंपरा है कि दर्शन से पहले यहाँ स्नान किया जाता है।", en: "Footpaths and steps climb the hill — from Patal Ganga, Gaughat/Hathiyabore and Bawan Seedhi. At the foot of the hill is the large Patal Ganga reservoir; by tradition one bathes there before darshan." },
    "pc2.h2": { hi: "पहाड़ पर जंगल, औषधीय पौधे और लौह अयस्क के भंडार हैं। गुफाओं के पास एक छोटा संग्रहालय भी है। गुफाओं के भीतर आवाज़ की प्रतिध्वनि पर्यटकों को खास आकर्षित करती है।", en: "The hill has forests, medicinal plants and iron-ore deposits. There is a small museum near the caves. The echo inside the caves is a special attraction for visitors." },
    "pc2.orgTitle": { hi: "संचालन", en: "Management" },
    "pc2.org1": { hi: "मंदिर का जीर्णोद्धार और सेवा-कार्य बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन द्वारा संचालित होते हैं — पूजा, दान और बुकिंग की जानकारी अलग-अलग पन्नों पर है।", en: "The temple's restoration and seva work are run by the Baba Siddhnath Mandir Jirnodhar Seva Foundation — puja, donation and booking details are on their own pages." },
    "pc2.l1": { hi: "फाउंडेशन के बारे में", en: "About the foundation" },
    "pc2.l2": { hi: "दर्शन एवं आरती समय", en: "Darshan and aarti timings" },
    "pc2.l3": { hi: "इतिहास विस्तार से", en: "History in detail" },

    "it2.caveTitle2": { hi: "गुफाएँ — विस्तार से", en: "The caves in detail" },
    "it2.c1": { hi: "बराबर की गुफाएँ चट्टान को काटकर बनाई गई भारत की सबसे प्राचीन शैल-कृत गुफाएँ हैं। इनमें चार गुफाएँ बराबर पहाड़ पर हैं और तीन नागार्जुन पहाड़ पर। ये गुफाएँ तीसरी शताब्दी ईसा पूर्व, मौर्य सम्राट अशोक और उनके पौत्र राजा दशरथ के काल की हैं।", en: "The Barabar caves are India's oldest rock-cut caves. Four are on Barabar hill and three on Nagarjuna hill. They belong to the 3rd century BCE, the time of Mauryan emperor Ashoka and his grandson King Dasharatha." },
    "it2.c2": { hi: "गुफाओं को एक ही ग्रेनाइट चट्टान से तराशा गया है; दीवारें आज भी इतनी चिकनी हैं कि शीशे जैसी चमकती हैं। गुफाओं के भीतर आवाज़ की प्रतिध्वनि सुनाई देती है। गुफाओं के द्वार पर अशोक के ब्राह्मी लिपि के शिलालेख आज भी मौजूद हैं।", en: "The caves are carved from single granite rocks; the walls are still so smooth that they shine like glass. The echo inside the caves is clearly heard. Ashoka's Brahmi inscriptions still stand at the cave entrances." },
    "it2.c3": { hi: "माना जाता है कि ये गुफाएँ आजीवक संतों के ध्यान और तपस्या के लिए बनवाई गई थीं। स्थानीय लोग इन्हें \"सतघरवा\" भी कहते हैं।", en: "These caves are believed to have been made for the meditation and penance of Ajivika ascetics. Locals also call them Satgharwa." },
    "it2.legTitle": { hi: "किवदंतियाँ और लोक-मान्यता", en: "Legends and local belief" },
    "it2.l1": { hi: "मान्यता है कि शिवभक्त वाणासुर ने यहाँ तपस्या की और शिवलिंग की स्थापना की — इसी से \"वाणेश्वर महादेव\" नाम पड़ा", en: "Belief holds that the devotee Vanasura performed penance here and installed the Shivling — giving the name Baneshwar Mahadev" },
    "it2.l2": { hi: "लोक-कथा मंदिर निर्माण का श्रेय बाण राजा (जरासंध के ससुर) को देती है", en: "Folk legend credits the temple's construction to Bana Raja, father-in-law of Jarasandha" },
    "it2.l3": { hi: "महाभारत से जुड़ी एक कथा के अनुसार अश्वत्थामा आज भी बराबर की घाटियों में भटकते बताए जाते हैं — बाबा सिद्धनाथ की कृपा से उन्हें अमरता मिली", en: "A Mahabharata-linked legend says Ashwatthama still wanders the Barabar valleys — blessed with immortality by Baba Siddhnath" },
    "it2.l4": { hi: "पुराने ग्रंथों में इस पहाड़ को वाणावर, खलित पर्वत, नागार्जुन पर्वत और गोरथगिरि कहा गया है", en: "Old texts call this hill Vanavar, Khalita Parvat, Nagarjuna Parvat and Gorathagiri" },
    "it2.protTitle": { hi: "पुरातत्व और संरक्षण", en: "Archaeology and conservation" },
    "it2.p1": { hi: "बराबर की गुफाएँ और यहाँ का पुरातात्विक क्षेत्र भारतीय पुरातत्व सर्वेक्षण (ASI) के संरक्षित स्थलों में है। पर्यटक गुफाओं और मंदिर तक पहुँचने के लिए सीढ़ियों का रास्ता उपयोग करते हैं।", en: "The Barabar caves and the archaeological area are protected sites of the Archaeological Survey of India (ASI). Visitors use the steps to reach the caves and the temple." },
    "it2.nowTitle": { hi: "आधुनिक काल और सेवा-कार्य", en: "Modern era and seva work" },
    "it2.n1": { hi: "सन् 2000 से बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन के पूर्ववर्ती सेवा-समिति ने मंदिर परिसर में जलापूर्ति, पहाड़ पर निर्माण-कार्य, धर्मशाला निर्माण और वार्षिक भंडारा सह अखंड कीर्तन जैसे कार्य कराए। 25 जून 2026 से यह सेवा विधिवत पंजीकृत फाउंडेशन के माध्यम से चल रही है।", en: "Since 2000 the seva samiti that preceded the Baba Siddhnath Mandir Jirnodhar Seva Foundation did works such as water supply in the temple premises, construction on the hill, building the dharamshala and the annual Bhandara with Akhand Kirtan. Since 25 June 2026 this seva runs through the formally registered foundation." },
    "it2.l5": { hi: "फाउंडेशन का इतिहास", en: "Foundation history" },
    "it2.l6": { hi: "मंदिर का परिचय", en: "About the temple" },

    "fd2.aboutTitle": { hi: "संस्था का परिचय", en: "About the institution" },
    "fd2.about1": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन एक धर्मार्थ संस्था है, जो बाबा सिद्धनाथ मंदिर (बराबर पहाड़) के जीर्णोद्धार और सेवा-कार्यों का संचालन करती है। 25 जून 2026 से यह कंपनी अधिनियम की धारा 8 (Section 8) के अंतर्गत पंजीकृत कंपनी है — पंजीयन प्राधिकारी CRC Manesar, Ministry of Corporate Affairs।", en: "Baba Siddhnath Mandir Jirnodhar Seva Foundation is a charitable institution running the restoration and seva work of Baba Siddhnath Mandir (Barabar Hills). Since 25 June 2026 it is a company registered under Section 8 of the Companies Act — registrar CRC Manesar, Ministry of Corporate Affairs." },
    "fd2.about2": { hi: "संस्था का पंजीकृत कार्यालय तेलहारा (नालंदा), बिहार – 801306 में है। सन् 2000 से चली आ रही सेवा-परंपरा को वैधानिक स्वरूप देने के लिए सितम्बर 2023 में धर्मार्थ न्यास की नींव रखी गई और 2026 में फाउंडेशन का विधिवत पंजीयन हुआ।", en: "The registered office is at Telhara (Nalanda), Bihar – 801306. To give legal form to the seva tradition running since 2000, a charitable trust was founded in September 2023 and the foundation was formally registered in 2026." },
    "fd2.workTitle": { hi: "सेवा-कार्य", en: "Seva work" },
    "fd2.w1": { hi: "मंदिर परिसर में जलापूर्ति (वाटर सप्लाई) की व्यवस्था", en: "Water supply arrangement in the temple premises" },
    "fd2.w2": { hi: "पहाड़ पर निर्माण-कार्य और धर्मशाला का निर्माण", en: "Construction on the hill and building of the dharamshala" },
    "fd2.w3": { hi: "वार्षिक भंडारा सह अखंड कीर्तन", en: "Annual Bhandara with Akhand Kirtan" },
    "fd2.w4": { hi: "अन्नदान और प्रसाद वितरण", en: "Annadan and prasad distribution" },
    "fd2.w5": { hi: "मंदिर की दैनिक पूजा-आरती और रखरखाव में सहयोग", en: "Support for daily puja-aarti and upkeep of the temple" },
    "fd2.leadTitle": { hi: "संस्थापक एवं नेतृत्व", en: "Founder and leadership" },
    "fd2.p1t": { hi: "स्वर्गीय फौजदार साह जी", en: "Late Faujdar Sah" },
    "fd2.p1d": { hi: "संस्थापक एवं मार्गदर्शक — उनके नेतृत्व में जलापूर्ति, पहाड़ पर निर्माण, धर्मशाला, वार्षिक भंडारा व अखंड कीर्तन जैसे सेवा-कार्य सम्पन्न हुए।", en: "Founder and guide — under his leadership came the water supply, hill construction, dharamshala, annual Bhandara and Akhand Kirtan." },
    "fd2.p2t": { hi: "श्री रवि कांत जी", en: "Shri Ravi Kant" },
    "fd2.p2d": { hi: "स्वर्गीय फौजदार साह जी के पौत्र — 2020 में कार्यभार सौंपा गया और 2024 में पूर्ण कार्यभार; आज फाउंडेशन का संचालन उन्हीं के नेतृत्व में है।", en: "Grandson of Late Faujdar Sah — handed responsibility in 2020 and full charge in 2024; the foundation runs under his leadership today." },
    "fd2.helpTitle": { hi: "सहयोगी", en: "Supporters" },
    "fd2.h1": { hi: "श्री बजरंगबली धर्मशाला, तेलहारा — निरंतर सहयोग", en: "Shri Bajrangbali Dharamshala, Telhara — continuous support" },
    "fd2.h2": { hi: "श्री नवलेश कुमार जी — देख-रेख एवं मार्गदर्शन", en: "Shri Navlesh Kumar — supervision and guidance" },
    "fd2.h3": { hi: "श्री रविशंकर कुमार जी — मार्गदर्शक अभियंता", en: "Shri Ravishankar Kumar — guiding engineer" },
    "fd2.h4": { hi: "श्री सहदेव शर्मा जी — जलदाता", en: "Shri Sahdev Sharma — water donor" },
    "fd2.h5": { hi: "स्वर्गीय सिद्धेश्वर प्रसाद चन्द्रवंशी जी एवं स्वर्गीय सत्यप्रकाश जी — प्रमुख सहयोग", en: "Late Siddheshwar Prasad Chandravanshi and Late Satyaprakash — major support" },
    "fd2.thanks": { hi: "इन सभी के सहयोग और आशीर्वाद से ही मंदिर की सेवा निरंतर चल रही है। संस्था इन्हें सदैव कृतज्ञतापूर्वक स्मरण करती है।", en: "The temple's seva continues only by the support and blessings of all these people. The foundation remembers them with gratitude." },
    "fd2.joinTitle": { hi: "सहयोग कैसे करें", en: "How to contribute" },
    "fd2.j1": { hi: "दान — UPI, QR, बैंक या Razorpay से ऑनलाइन", en: "Donate — online by UPI, QR, bank or Razorpay" },
    "fd2.j2": { hi: "पूजा-सेवा बुकिंग और दर्शन पास", en: "Puja-seva booking and darshan pass" },
    "fd2.j3": { hi: "मंदिर के कार्यों में स्वयंसेवा — फाउंडेशन से संपर्क करें", en: "Volunteer for temple work — contact the foundation" },
    "fd2.jl1": { hi: "दान करें", en: "Donate" },
    "fd2.jl2": { hi: "पूजा-सेवा", en: "Puja & Seva" },
    "fd2.jl3": { hi: "संपर्क करें", en: "Contact us" },

    "ph.parichay.k": { hi: "परिचय", en: "About" },
    "ph.parichay.h": { hi: "बाबा सिद्धनाथ मंदिर", en: "Baba Siddhnath Mandir" },
    "ph.parichay.d": { hi: "बराबर पहाड़ की सबसे ऊँची चोटी पर विराजमान — मगध का हिमालय, मगध का बाबाधाम", en: "Seated on the highest peak of Barabar Hills — the Himalaya of Magadh, the Babadham of Magadh" },

    "ph.itihas.k": { hi: "इतिहास", en: "History" },
    "ph.itihas.h": { hi: "हजारों साल की गाथा", en: "A story of thousands of years" },
    "ph.itihas.d": { hi: "मौर्यकालीन गुफाएँ, गुप्तकालीन मंदिर और बराबर की पौराणिक कथाएँ", en: "Mauryan caves, the Gupta-period temple and the legends of Barabar" },

    "ph.darshan.k": { hi: "दर्शन", en: "Darshan" },
    "ph.darshan.h": { hi: "दर्शन एवं आरती", en: "Darshan and aarti" },
    "ph.darshan.d": { hi: "चौबीसों घंटे दर्शन — आरती का समय और पहुँचने की जानकारी", en: "Darshan round the clock — aarti timings and how to reach" },

    "ph.puja.k": { hi: "पूजा-सेवा", en: "Puja & Seva" },
    "ph.puja.h": { hi: "पूजा, दर्शन पास और धर्मशाला", en: "Puja, darshan pass and dharamshala" },
    "ph.puja.d": { hi: "पूजा, दर्शन पास और धर्मशाला — बुकिंग की जानकारी", en: "Puja, darshan pass and dharamshala — how to book" },

    "ph.daan.k": { hi: "दान", en: "Donate" },
    "ph.daan.h": { hi: "मंदिर जीर्णोद्धार में सहयोग करें", en: "Support the temple restoration" },
    "ph.daan.d": { hi: "UPI, QR, बैंक और Razorpay — सुरक्षित ऑनलाइन दान", en: "UPI, QR, bank and Razorpay — secure online donation" },

    "ph.gallery.k": { hi: "गैलरी", en: "Gallery" },
    "ph.gallery.h": { hi: "मंदिर की झलक", en: "Glimpses of the temple" },
    "ph.gallery.d": { hi: "तस्वीरें, वीडियो और YouTube चैनल", en: "Photos, videos and the YouTube channel" },

    "ph.foundation.k": { hi: "फाउंडेशन", en: "Foundation" },
    "ph.foundation.h": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन", en: "Baba Siddhnath Mandir Jirnodhar Seva Foundation" },
    "ph.foundation.d": { hi: "परिचय, सेवा-इतिहास और पंजीयन विवरण", en: "About, history of seva and registration details" },

    "ph.downloads.k": { hi: "डाउनलोड", en: "Downloads" },
    "ph.downloads.h": { hi: "डाउनलोड", en: "Downloads" },
    "ph.downloads.d": { hi: "ऐप, दस्तावेज़, सूचना, मीडिया और अन्य", en: "App, documents, notices, media and more" },

    "ph.sampark.k": { hi: "संपर्क", en: "Contact" },
    "ph.sampark.h": { hi: "कैसे पहुँचें", en: "How to reach" },
    "ph.sampark.d": { hi: "पता, ईमेल, दूरी और पहुँचने के रास्ते", en: "Address, email, distance and routes" },

    "ph.login.k": { hi: "फाउंडेशन लॉगिन", en: "Foundation login" },
    "ph.login.h": { hi: "फाउंडेशन लॉगिन", en: "Foundation login" },
    "ph.login.d": { hi: "श्रेणी चुनें और PIN से लॉगिन करें", en: "Pick a category and log in with the PIN" },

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

    "pay.h3": { hi: "Razorpay से ऑनलाइन दान", en: "Donate online with Razorpay" },
    "pay.sub": { hi: "UPI, कार्ड या नेटबैंकिंग से — सुरक्षित Razorpay पेमेंट पेज।", en: "UPI, card or netbanking — a secure Razorpay payment page." },
    "pay.name": { hi: "आपका नाम", en: "Your name" },
    "pay.phone": { hi: "मोबाइल (वैकल्पिक)", en: "Mobile (optional)" },
    "pay.category": { hi: "दान श्रेणी", en: "Donation category" },
    "pay.cat1": { hi: "जीर्णोद्धार", en: "Restoration" },
    "pay.cat2": { hi: "अन्नदान", en: "Annadan" },
    "pay.cat3": { hi: "सामान्य दान", en: "General donation" },
    "pay.amount": { hi: "राशि (₹)", en: "Amount (₹)" },
    "pay.btn": { hi: "Razorpay से दान करें", en: "Donate with Razorpay" },
    "pay.loading": { hi: "पेमेंट पेज खुल रहा है…", en: "Opening the payment page…" },
    "pay.verifying": { hi: "भुगतान की जाँच हो रही है…", en: "Verifying the payment…" },
    "pay.success": { hi: "धन्यवाद! आपका दान दर्ज हो गया। बाबा सिद्धनाथ आपका कल्याण करें।", en: "Thank you! Your donation is recorded. Baba Siddhnath bless you." },
    "pay.demo": { hi: "ऑनलाइन पेमेंट अभी उपलब्ध नहीं — कृपया UPI QR या बैंक विवरण से दान करें।", en: "Online payment is not available right now — please use the UPI QR or bank details." },
    "pay.errName": { hi: "कृपया अपना नाम लिखें।", en: "Please enter your name." },
    "pay.errPhone": { hi: "मोबाइल नंबर 10 अंकों का सही लिखें।", en: "Please enter a valid 10-digit mobile number." },
    "pay.errAmount": { hi: "राशि कम से कम ₹11 रखें।", en: "Amount must be at least ₹11." },
    "pay.errNet": { hi: "सर्वर से संपर्क नहीं हो पाया — कृपया दोबारा कोशिश करें।", en: "Could not reach the server — please try again." },
    "pay.errVerify": { hi: "भुगतान की पुष्टि नहीं हो सकी — कृपया संपर्क करें।", en: "Payment could not be verified — please contact us." },
    "pay.errPay": { hi: "भुगतान पूरा नहीं हुआ — कृपया दोबारा कोशिश करें।", en: "Payment did not complete — please try again." },

    "q.kicker": { hi: "वेबसाइट के पन्ने", en: "Site pages" },
    "q.h2": { hi: "कहाँ जाना है?", en: "Where would you like to go?" },
    "fd.loginNote": { hi: "फाउंडेशन कर्मचारी हैं?", en: "Foundation staff?" },
    "fd.loginLink": { hi: "फाउंडेशन लॉगिन", en: "Foundation login" },

    "login.kicker": { hi: "फाउंडेशन लॉगिन", en: "Foundation login" },
    "login.h2": { hi: "फाउंडेशन लॉगिन", en: "Foundation login" },
    "login.lead": { hi: "अपनी श्रेणी चुनें और फाउंडेशन के बैकएंड में सेट किया गया PIN डालें।", en: "Pick your category and enter the PIN set in the foundation backend." },
    "login.role": { hi: "उपयोगकर्ता श्रेणी", en: "User category" },
    "login.roleAdmin": { hi: "एडमिन", en: "Admin" },
    "login.roleSecurity": { hi: "सिक्योरिटी", en: "Security" },
    "login.rolePrabandhak": { hi: "प्रबंधक", en: "Manager" },
    "login.roleAccountant": { hi: "अकाउंटेंट", en: "Accountant" },
    "login.pin": { hi: "PIN", en: "PIN" },
    "login.btn": { hi: "लॉगिन करें", en: "Log in" },
    "login.loading": { hi: "लॉगिन हो रहा है…", en: "Logging in…" },
    "login.welcome": { hi: "लॉगिन सफल", en: "Logged in" },
    "login.logout": { hi: "लॉगआउट", en: "Log out" },
    "login.errPin": { hi: "PIN गलत है — दोबारा कोशिश करें।", en: "Wrong PIN — please try again." },
    "login.errShort": { hi: "PIN कम से कम 4 अंकों का होना चाहिए।", en: "PIN must be at least 4 digits." },
    "login.errNet": { hi: "सर्वर से संपर्क नहीं हो पाया — दोबारा कोशिश करें।", en: "Could not reach the server — please try again." },

    "dash.title": { hi: "फाउंडेशन डैशबोर्ड", en: "Foundation dashboard" },
    "dash.loading": { hi: "डेटा लोड हो रहा है…", en: "Loading data…" },
    "dash.retry": { hi: "दोबारा कोशिश करें", en: "Try again" },
    "dash.total": { hi: "कुल दान", en: "Total donations" },
    "dash.today": { hi: "आज का दान", en: "Today's donations" },
    "dash.count": { hi: "दान की संख्या", en: "Donations count" },
    "dash.pending": { hi: "सत्यापन लंबित", en: "Pending verification" },
    "dash.rooms": { hi: "कमरे (भरे/कुल)", en: "Rooms (occupied/total)" },
    "dash.alerts": { hi: "अलर्ट (आज/कुल)", en: "Alerts (today/total)" },
    "dash.ann": { hi: "घोषणा कतार", en: "Announcement queue" },
    "dash.projects": { hi: "परियोजनाएँ", en: "Projects" },
    "dash.donations": { hi: "हाल के दान", en: "Recent donations" },
    "dash.empty": { hi: "कोई प्रविष्टि नहीं।", en: "No entries." },
    "dash.errAuth": { hi: "सत्र समाप्त — फिर लॉगिन करें।", en: "Session expired — log in again." },
    "dash.errForbidden": { hi: "इस श्रेणी को यह डेटा देखने की अनुमति नहीं है।", en: "This category is not allowed to view this data." },
    "dash.errNet": { hi: "डेटा लोड नहीं हो पाया — दोबारा कोशिश करें।", en: "Could not load data — please try again." },

    "edit.title": { hi: "डेटा संपादन", en: "Data editing" },
    "edit.sub": { hi: "परियोजनाएँ · स्टाफ · लेखा — बदलाव डेटाबेस में जाता है।", en: "Projects · Staff · Ledger — changes go to the database." },
    "edit.projects": { hi: "परियोजनाएँ", en: "Projects" },
    "edit.staff": { hi: "स्टाफ", en: "Staff" },
    "edit.lekha": { hi: "लेखा", en: "Ledger" },
    "edit.add": { hi: "नया जोड़ें", en: "Add new" },
    "edit.save": { hi: "सेव करें", en: "Save" },
    "edit.change": { hi: "बदलें", en: "Edit" },
    "edit.empty": { hi: "कोई प्रविष्टि नहीं।", en: "No entries." },
    "edit.saved": { hi: "सेव हो गया — बदलाव तुरंत लागू।", en: "Saved — change applied immediately." },
    "edit.pending": { hi: "मंज़ूरी के लिए भेजा गया — एडमिन मंज़ूर करेगा तब लागू होगा।", en: "Sent for approval — it applies when the admin approves." },
    "edit.added": { hi: "जोड़ दिया गया।", en: "Added." },
    "edit.fName": { hi: "नाम", en: "Name" },
    "edit.fSpent": { hi: "खर्च (₹)", en: "Spent (₹)" },
    "edit.fTarget": { hi: "लक्ष्य (₹)", en: "Target (₹)" },
    "edit.fStatus": { hi: "स्थिति", en: "Status" },
    "edit.fDept": { hi: "विभाग", en: "Department" },
    "edit.fSalary": { hi: "वेतन (₹)", en: "Salary (₹)" },
    "edit.fMonth": { hi: "माह", en: "Month" },
    "edit.fIncome": { hi: "दान (₹)", en: "Income (₹)" },
    "edit.fExpense": { hi: "खर्च (₹)", en: "Expense (₹)" },

    "req.title": { hi: "मंज़ूरी का इंतज़ार", en: "Waiting for approval" },
    "req.empty": { hi: "कोई बदलाव मंज़ूरी का इंतज़ार नहीं कर रहा।", en: "No change is waiting for approval." },
    "req.approve": { hi: "मंज़ूर करें", en: "Approve" },
    "req.reject": { hi: "अस्वीकार", en: "Reject" },
    "req.approved": { hi: "मंज़ूर हो गया — बदलाव लागू।", en: "Approved — change applied." },
    "req.rejected": { hi: "अस्वीकार कर दिया गया।", en: "Rejected." },
    "req.wait": { hi: "एडमिन की मंज़ूरी का इंतज़ार", en: "Waiting for admin approval" },

    "pend.title": { hi: "सत्यापन लंबित दान", en: "Donations pending verification" },
    "pend.empty": { hi: "कोई लंबित दान नहीं।", en: "No pending donations." },
    "pend.approve": { hi: "स्वीकार करें", en: "Approve" },
    "pend.done": { hi: "दान स्वीकार हो गया।", en: "Donation approved." },

    "sal.title": { hi: "माह-वार वेतन भुगतान", en: "Month-wise salary payment" },
    "sal.paid": { hi: "भुगतान हुआ", en: "Paid" },
    "sal.due": { hi: "बाकी", en: "Due" },
    "sal.markPaid": { hi: "भुगतान हुआ मार्क करें", en: "Mark paid" },
    "sal.markDue": { hi: "बाकी मार्क करें", en: "Mark due" },

    "room.title": { hi: "कमरे", en: "Rooms" },
    "room.free": { hi: "खाली", en: "Free" },
    "room.occupied": { hi: "भरा", en: "Occupied" },
    "room.release": { hi: "खाली करें", en: "Release" },
    "room.released": { hi: "कमरा खाली कर दिया।", en: "Room released." },

    "ann.title": { hi: "घोषणा भेजें", en: "Send announcement" },
    "ann.name": { hi: "नाम", en: "Name" },
    "ann.amount": { hi: "राशि (₹, वैकल्पिक)", en: "Amount (₹, optional)" },
    "ann.text": { hi: "संदेश (वैकल्पिक)", en: "Message (optional)" },
    "ann.btn": { hi: "कतार में डालें", en: "Add to queue" },
    "ann.done": { hi: "घोषणा कतार में डाल दी गई।", en: "Announcement queued." },
    "ann.err": { hi: "नाम कम से कम 2 अक्षर का लिखें।", en: "Enter a name of at least 2 letters." },

    "cam.title": { hi: "सुरक्षा कैमरा लाइव फ़ीड", en: "Security camera live feed" },
    "cam.sub": { hi: "हर फ़्रेम AI (YOLOv8) से फ़िल्टर होता है — खतरा दिखते ही अलर्ट।", en: "Every frame is filtered by AI (YOLOv8) — an alert the moment a threat appears." },
    "cam.noStream": { hi: "लाइव फ़ीड URL सेट नहीं है", en: "Live feed URL is not set" },
    "cam.noAi": { hi: "AI सेवा (YOLOv8) सेट नहीं है", en: "AI service (YOLOv8) is not set" },
    "cam.scanning": { hi: "AI जाँच जारी…", en: "AI scanning…" },
    "cam.alerts": { hi: "हाल के अलर्ट", en: "Recent alerts" },
    "cam.noAlerts": { hi: "अभी कोई अलर्ट नहीं।", en: "No alerts yet." },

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
    "foot.tech": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन द्वारा प्रबंधित एवं RGT Memorial Foundation द्वारा तकनीकी सहयोग", en: "Managed by Baba Siddhnath Mandir Jirnodhar Seva Foundation · Technical support by RGT Memorial Foundation" },

    "nav.foundation": { hi: "फाउंडेशन", en: "Foundation" },
    "nav.downloads": { hi: "डाउनलोड", en: "Downloads" },

    "fd.kicker": { hi: "फाउंडेशन", en: "Foundation" },
    "fd.h2": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन", en: "Baba Siddhnath Mandir Jirnodhar Seva Foundation" },
    "fd.lead": { hi: "सेवा-भाव से जन्मी संस्था — सन् 2000 से आज तक बाबा सिद्धनाथ मंदिर के जीर्णोद्धार और सेवा-कार्यों का संचालन। 25 जून 2026 से यह फाउंडेशन विधिवत पंजीकृत (Section 8 कंपनी) है।", en: "An institution born of seva — serving the restoration of Baba Siddhnath Mandir since 2000. Since 25 June 2026 the foundation is formally registered as a Section 8 company." },
    "fd.f1v": { hi: "2000", en: "2000" },
    "fd.f1l": { hi: "सेवा आरंभ", en: "Seva began" },
    "fd.f2v": { hi: "26 वर्ष", en: "26 years" },
    "fd.f2l": { hi: "सेवा-वर्ष", en: "Years of seva" },
    "fd.f3v": { hi: "सितम्बर 2023", en: "Sept 2023" },
    "fd.f3l": { hi: "न्यास स्थापना", en: "Trust founded" },
    "fd.f4v": { hi: "25 जून 2026", en: "25 June 2026" },
    "fd.f4l": { hi: "MCA पंजीयन", en: "MCA registration" },
    "fd.tlTitle": { hi: "सेवा-इतिहास (क्रमवार)", en: "History of seva (chronological)" },
    "ft1w": { hi: "2000", en: "2000" },
    "ft1t": { hi: "सेवा-कार्य का आरंभ", en: "Seva work begins" },
    "ft1d": { hi: "श्री बजरंगबली धर्मशाला, तेलहारा के सहयोग से मंदिर परिसर में जलापूर्ति, पहाड़ पर निर्माण-कार्य, धर्मशाला निर्माण और अन्य विकास-कार्य सम्पन्न कराए गए।", en: "With the support of Shri Bajrangbali Dharamshala, Telhara, water supply, hill-top construction, the dharamshala and other development works were completed." },
    "ft2w": { hi: "2000–2012", en: "2000–2012" },
    "ft2t": { hi: "नि:स्वार्थ सेवा के 12 वर्ष", en: "12 years of selfless seva" },
    "ft2d": { hi: "\"बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा समिति\" बिना औपचारिक पंजीयन के, विशुद्ध सेवा-भाव से कार्यरत रही।", en: "The \"Baba Siddhnath Mandir Jirnodhar Seva Samiti\" worked with pure service spirit, without any formal registration." },
    "ft3w": { hi: "2020", en: "2020" },
    "ft3t": { hi: "अखंड कीर्तन व भंडारा", en: "Akhand Kirtan and Bhandara" },
    "ft3d": { hi: "वार्षिक भंडारा सह अखंड कीर्तन की पूर्ण व्यवस्था स्थापित हुई — समस्त कार्य स्वर्गीय फौजदार साह जी के मार्गदर्शन में।", en: "The annual Bhandara with Akhand Kirtan was fully established — all under the guidance of Late Faujdar Sah." },
    "ft4w": { hi: "सितम्बर 2023", en: "Sept 2023" },
    "ft4t": { hi: "धर्मार्थ न्यास की स्थापना", en: "Charitable trust founded" },
    "ft4d": { hi: "संस्था को दीर्घकालिक एवं वैधानिक स्वरूप देने के लिए धर्मार्थ न्यास (Charitable Trust) की स्थापना की गई।", en: "A charitable trust was founded to give the institution a long-term legal form." },
    "ft5w": { hi: "2024", en: "2024" },
    "ft5t": { hi: "पूर्ण कार्यभार का समर्पण", en: "Full responsibility handed over" },
    "ft5d": { hi: "स्वर्गीय फौजदार साह जी ने सम्पूर्ण कार्यभार अपने पौत्र श्री रवि कांत जी को सौंप दिया; तब से संचालन उन्हीं के नेतृत्व में है।", en: "Late Faujdar Sah handed the entire responsibility to his grandson Shri Ravi Kant; the foundation runs under his leadership." },
    "ft6w": { hi: "25 जून 2026", en: "25 June 2026" },
    "ft6t": { hi: "फाउंडेशन का विधिवत पंजीयन", en: "Foundation formally registered" },
    "ft6d": { hi: "\"बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन\" Section 8 कंपनी के रूप में पंजीकृत हुआ; 05 जुलाई 2026 से समस्त कार्य फाउंडेशन के माध्यम से संचालित हैं।", en: "The foundation was registered as a Section 8 company; since 5 July 2026 all work runs through the foundation." },
    "fd.regTitle": { hi: "पंजीयन विवरण", en: "Registration details" },
    "fd.r1": { hi: "कानूनी नाम", en: "Legal name" },
    "fd.r5": { hi: "Section 8 लाइसेंस", en: "Section 8 licence" },
    "fd.r6": { hi: "संस्था का प्रकार", en: "Entity type" },
    "fd.r6v": { hi: "Section 8 कंपनी · limited by guarantee", en: "Section 8 company · limited by guarantee" },
    "fd.r7": { hi: "पंजीयन प्राधिकारी", en: "Registrar" },
    "fd.r8": { hi: "पंजीकृत पता", en: "Registered address" },
    "fd.r8v": { hi: "तेलहारा (नालंदा), बिहार – 801306", en: "Telhara (Nalanda), Bihar – 801306" },
    "fd.verify": { hi: "उपरोक्त विवरण mca.gov.in पर CIN U94910BR2026NPL085916 डालकर स्वयं सत्यापित किया जा सकता है।", en: "You can verify these details on mca.gov.in using CIN U94910BR2026NPL085916." },

    "dl.kicker": { hi: "डाउनलोड", en: "Downloads" },
    "dl.h2": { hi: "पंजीयन दस्तावेज़", en: "Registration documents" },
    "dl.lead": { hi: "फाउंडेशन के प्रमाण-पत्र और आम सूचना — डाउनलोड करके पूरे आकार में देखें।", en: "The foundation's certificates and public notice — download and view in full size." },
    "dl.btn": { hi: "डाउनलोड", en: "Download" },
    "d1t": { hi: "Certificate of Incorporation", en: "Certificate of Incorporation" },
    "d2t": { hi: "Section 8 लाइसेंस", en: "Section 8 licence" },
    "d3t": { hi: "PAN कार्ड", en: "PAN card" },
    "d4t": { hi: "TAN आवंटन पत्र", en: "TAN allotment letter" },
    "d5t": { hi: "आम सूचना — पृष्ठ 1", en: "Public notice — page 1" },
    "d6t": { hi: "आम सूचना — पृष्ठ 2", en: "Public notice — page 2" },

    "dl.h2": { hi: "डाउनलोड", en: "Downloads" },
    "dl.lead": { hi: "ऐप, पंजीयन दस्तावेज़, सूचना, मीडिया और अन्य फ़ाइलें — श्रेणी के हिसाब से।", en: "App, registration documents, notices, media and other files — by category." },
    "dl.catApp": { hi: "ऐप", en: "App" },
    "dl.catDocs": { hi: "दस्तावेज़", en: "Documents" },
    "dl.catNotice": { hi: "सूचना", en: "Notice" },
    "dl.catMedia": { hi: "मीडिया", en: "Media" },
    "dl.catMisc": { hi: "अन्य", en: "Misc" },
    "dl.catAppH": { hi: "ऐप (Android)", en: "App (Android)" },
    "dl.catDocsH": { hi: "दस्तावेज़ (पंजीयन)", en: "Documents (registration)" },
    "dl.catNoticeH": { hi: "सूचना", en: "Notice" },
    "dl.catMediaH": { hi: "मीडिया", en: "Media" },
    "dl.catMiscH": { hi: "अन्य", en: "Misc" },
    "dl.appName": { hi: "बाबा सिद्धनाथ मंदिर Android ऐप", en: "Baba Siddhnath Mandir Android app" },
    "dl.appSub": { hi: "v1.8.31 · APK · Android · दान, दर्शन और बुकिंग सब एक ऐप में", en: "v1.8.31 · APK · Android · donations, darshan and bookings in one app" },
    "dl.appBtn": { hi: "ऐप डाउनलोड करें", en: "Download app" },
    "m1t": { hi: "बाबा सिद्धेश्वर नाथ मंदिर — फ़ोटो", en: "Baba Siddheshwar Nath temple — photo" },
    "m2t": { hi: "मंदिर परिसर, बराबर पहाड़", en: "Temple premises, Barabar Hills" },
    "m3t": { hi: "गर्भगृह से दर्शन", en: "Darshan from the sanctum" },
    "m4t": { hi: "सावन मेला (कलात्मक चित्र)", en: "Sawan fair (artist's impression)" },
    "m5t": { hi: "प्रस्तावित धर्मशाला (कलात्मक चित्र)", en: "Proposed dharamshala (artist's impression)" },
    "x1t": { hi: "दान UPI QR कोड", en: "Donation UPI QR code" },
    "x2t": { hi: "मंदिर लोगो", en: "Temple logo" },
    "x3t": { hi: "RGT Memorial Foundation लोगो", en: "RGT Memorial Foundation logo" },

    "appnote.text": { hi: "बाबा सिद्धनाथ मंदिर का Android ऐप डाउनलोड सेक्शन से डाउनलोड करें — ऐप से दान, दर्शन और सभी बुकिंग आसानी से करें।", en: "Download the Baba Siddhnath Mandir Android app from the Downloads section — donate, darshan and all bookings easily in the app." },
    "appnote.link": { hi: "ऐप डाउनलोड करें", en: "Download the app" },

    "bh.kicker": { hi: "भजन", en: "Bhajan" },
    "bh.h2": { hi: "बाबा सिद्धनाथ की महिमा", en: "Baba Siddhnath ki Mahima" },
    "bh.sub": { hi: "BSMJSF (मंदिर का आधिकारिक YouTube चैनल) से — लगातार चलता रहेगा", en: "From BSMJSF (the temple's official YouTube channel) — plays on in a loop" },
    "bh.copy": { hi: "© BSMJSF · सर्वाधिकार सुरक्षित", en: "© BSMJSF · All rights reserved" },
    "bh.hint": { hi: "आवाज़ बंद करने के लिए 🔊 दबाएँ · गाना बदलने के लिए ⏭ दबाएँ", en: "Press 🔊 to mute · press ⏭ to change the song" },

    "foot.visits": { hi: "कुल दर्शक", en: "Total visitors" },
    "foot.copy": { hi: "बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन · सर्वाधिकार सुरक्षित", en: "Baba Siddhnath Mandir Jirnodhar Seva Foundation · All rights reserved" }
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
    var th = document.body.getAttribute("data-title-hi");
    var te = document.body.getAttribute("data-title-en");
    if (th || te) document.title = (l === "hi" ? th : te) || document.title;
    var btn = document.getElementById("langBtn");
    if (btn) btn.textContent = l === "hi" ? "ENG" : "हिं";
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
  if (copyBtn) copyBtn.addEventListener("click", function () {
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

  /* ---------- Razorpay donation ---------- */
  var API_BASE = 'https://br-dry-sky-bi3frdo0-api.compute.c-5.ap-southeast-1.aws.neon.tech';
  var payForm = document.getElementById('payForm');
  var payBtn = document.getElementById('payBtn');
  var payMsg = document.getElementById('payMsg');

  function payMessage(key, ok) {
    var e = T[key];
    payMsg.textContent = e ? e[lang] : key;
    payMsg.classList.toggle('ok', !!ok);
  }

  function loadRazorpay() {
    return new Promise(function (resolve, reject) {
      if (window.Razorpay) return resolve();
      var s = document.createElement('script');
      s.src = 'https://checkout.razorpay.com/v1/checkout.js';
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('script')); };
      document.head.appendChild(s);
    });
  }

  if (payForm) {
    payForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = document.getElementById('payName').value.trim();
      var phone = document.getElementById('payPhone').value.trim();
      var category = document.getElementById('payCategory').value;
      var amount = parseInt(document.getElementById('payAmount').value, 10);

      if (name.length < 2) { payMessage('pay.errName'); return; }
      if (phone && !/^[6-9][0-9]{9}$/.test(phone)) { payMessage('pay.errPhone'); return; }
      if (!amount || amount < 11) { payMessage('pay.errAmount'); return; }

      payBtn.disabled = true;
      payMessage('pay.loading');

      fetch(API_BASE + '/api/donations/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, phone: phone, category: category, amount: amount })
      }).then(function (r) {
        if (!r.ok) throw new Error('order');
        return r.json();
      }).then(function (d) {
        if (d.demo || !d.keyId) { payBtn.disabled = false; payMessage('pay.demo'); return; }
        return loadRazorpay().then(function () {
          var rzp = new window.Razorpay({
            key: d.keyId,
            amount: d.amountPaise,
            currency: d.currency || 'INR',
            name: 'बाबा सिद्धनाथ मंदिर जीर्णोद्धार सेवा फाउंडेशन',
            description: category,
            order_id: d.orderId,
            prefill: { name: name, contact: phone },
            theme: { color: '#e07a1f' },
            handler: function (resp) {
              payMessage('pay.verifying');
              fetch(API_BASE + '/api/donations/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  donationId: d.donationId,
                  razorpay_order_id: resp.razorpay_order_id,
                  razorpay_payment_id: resp.razorpay_payment_id,
                  razorpay_signature: resp.razorpay_signature
                })
              }).then(function (v) {
                if (!v.ok) throw new Error('verify');
                return v.json();
              }).then(function () {
                payBtn.disabled = false;
                payMessage('pay.success', true);
                payForm.reset();
                document.getElementById('payAmount').value = 501;
              }).catch(function () { payBtn.disabled = false; payMessage('pay.errVerify'); });
            }
          });
          rzp.on('payment.failed', function () { payBtn.disabled = false; payMessage('pay.errPay'); });
          rzp.open();
        });
      }).catch(function () { payBtn.disabled = false; payMessage('pay.errNet'); });
    });
  }

  /* ---------- foundation login ---------- */
  var loginForm = document.getElementById('loginForm');
  var loginMsg = document.getElementById('loginMsg');
  var loginPanel = document.getElementById('loginPanel');
  var loginWho = document.getElementById('loginWho');

  function loginMessage(key) {
    var e = T[key];
    loginMsg.textContent = e ? e[lang] : key;
  }

  var ROLE_KEYS = { admin: 'login.roleAdmin', security: 'login.roleSecurity', prabandhak: 'login.rolePrabandhak', accountant: 'login.roleAccountant' };

  function showLoggedIn(role) {
    var roleKey = ROLE_KEYS[role] || '';
    var label = T[roleKey] ? T[roleKey][lang] : role;
    loginPanel.hidden = false;
    loginForm.hidden = true;
    loginWho.textContent = (lang === 'hi' ? 'श्रेणी: ' : 'Category: ') + label;
    setupRoleUi(role);
    if (role === 'security') { if (dashBox) dashBox.hidden = true; }
    else loadDashboard();
  }

  function resetLoginView() {
    if (loginPanel) loginPanel.hidden = true;
    if (loginForm) loginForm.hidden = false;
    if (loginMsg) loginMsg.textContent = '';
    if (dashBox) dashBox.hidden = true;
    ['editBox', 'reqBox', 'pendBox', 'salBox', 'roomBox', 'annBox', 'camBox'].forEach(function (id) {
      var n = document.getElementById(id); if (n) n.hidden = true;
    });
  }

  if (loginForm) {
    var savedRole = null;
    try { savedRole = sessionStorage.getItem('bsm_role'); } catch (e) {}
    if (savedRole) showLoggedIn(savedRole);

    loginForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var role = document.getElementById('loginRole').value;
      var pin = document.getElementById('loginPin').value.trim();
      if (pin.length < 4) { loginMessage('login.errShort'); return; }
      var btn = document.getElementById('loginBtn');
      btn.disabled = true;
      loginMessage('login.loading');
      fetch(API_BASE + '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pin, role: role })
      }).then(function (r) {
        if (r.status === 401) { throw new Error('pin'); }
        if (!r.ok) throw new Error('net');
        return r.json();
      }).then(function (d) {
        btn.disabled = false;
        try { sessionStorage.setItem('bsm_token', d.token || ''); sessionStorage.setItem('bsm_role', role); } catch (e) {}
        loginMsg.textContent = '';
        document.getElementById('loginPin').value = '';
        showLoggedIn(role);
      }).catch(function (err) {
        btn.disabled = false;
        loginMessage(err && err.message === 'pin' ? 'login.errPin' : 'login.errNet');
      });
    });

    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', function () {
      try { sessionStorage.removeItem('bsm_token'); sessionStorage.removeItem('bsm_role'); } catch (e) {}
      resetLoginView();
    });
  }

  /* ---------- foundation dashboard (backend data) ---------- */
  var dashBox = document.getElementById('dash');
  var dashMsg = document.getElementById('dashMsg');
  var dashStats = document.getElementById('dashStats');
  var dashProjects = document.getElementById('dashProjects');
  var dashDonations = document.getElementById('dashDonations');

  function t(key) { var e = T[key]; return e ? (e[lang] || e.hi) : key; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function money(n) { return '\u20b9' + Number(n || 0).toLocaleString('en-IN'); }
  function dayText(s) { try { return new Date(s).toLocaleDateString('en-IN'); } catch (e) { return ''; } }

  function dashMessage(key) {
    if (!dashMsg) return;
    dashMsg.textContent = key ? t(key) : '';
  }

  function addStat(labelKey, value) {
    var li = el('li');
    li.appendChild(el('span', null, t(labelKey)));
    li.appendChild(el('strong', null, value));
    dashStats.appendChild(li);
  }

  function renderSummary(d) {
    dashStats.innerHTML = '';
    var don = d.donations || {};
    addStat('dash.total', money(don.total_paid));
    addStat('dash.today', money(don.today));
    addStat('dash.count', String(don.count_paid || 0));
    addStat('dash.pending', String(don.pending_verification || 0));
    if (d.rooms) addStat('dash.rooms', (d.rooms.occupied || 0) + ' / ' + (d.rooms.total || 0));
    if (d.alerts) addStat('dash.alerts', (d.alerts.today || 0) + ' / ' + (d.alerts.total || 0));
    if (d.announcements) addStat('dash.ann', String(d.announcements.queued || 0));

    dashProjects.innerHTML = '';
    if (d.projects && d.projects.length) {
      dashProjects.appendChild(el('h4', null, t('dash.projects')));
      var ul = el('ul', 'dash-list');
      d.projects.forEach(function (p) {
        var li = el('li');
        li.appendChild(el('b', null, p.name || ''));
        li.appendChild(document.createTextNode(' — ' + money(p.spent) + ' / ' + money(p.target) + (p.status ? ' · ' + p.status : '')));
        ul.appendChild(li);
      });
      dashProjects.appendChild(ul);
    }
  }

  function renderDonations(rows) {
    dashDonations.innerHTML = '';
    if (!rows || !rows.length) return;
    dashDonations.appendChild(el('h4', null, t('dash.donations')));
    var ul = el('ul', 'dash-list');
    rows.forEach(function (r) {
      var li = el('li');
      li.appendChild(el('b', null, r.name || '-'));
      li.appendChild(document.createTextNode(' · ' + (r.category || '') + ' · ' + money(r.amount) + ' · ' + (r.status || '') + ' · ' + dayText(r.created_at)));
      ul.appendChild(li);
    });
    dashDonations.appendChild(ul);
  }

  function renderAlerts(rows) {
    dashStats.innerHTML = '';
    dashProjects.innerHTML = '';
    dashDonations.innerHTML = '';
    if (!rows || !rows.length) { dashMessage('dash.empty'); return; }
    dashDonations.appendChild(el('h4', null, t('dash.alerts')));
    var ul = el('ul', 'dash-list');
    rows.forEach(function (a) {
      var li = el('li');
      li.appendChild(el('b', null, (a.cam || '') + ' — ' + (a.label || '')));
      li.appendChild(document.createTextNode(' · ' + dayText(a.created_at)));
      ul.appendChild(li);
    });
    dashDonations.appendChild(ul);
  }

  function loadDashboard() {
    if (!dashBox) return;
    var token = '', role = '';
    try { token = sessionStorage.getItem('bsm_token') || ''; role = sessionStorage.getItem('bsm_role') || ''; } catch (e) {}
    if (!token) return;
    dashBox.hidden = false;
    dashMessage('dash.loading');

    var isSecurity = role === 'security';
    var url = API_BASE + (isSecurity ? '/api/alerts?limit=20' : '/api/admin/summary');

    fetch(url, { headers: { Authorization: 'Bearer ' + token } })
      .then(function (r) {
        if (r.status === 401) throw new Error('auth');
        if (r.status === 403) throw new Error('forbidden');
        if (!r.ok) throw new Error('net');
        return r.json();
      })
      .then(function (d) {
        dashMessage('');
        if (isSecurity) { renderAlerts(d.alerts || []); return null; }
        renderSummary(d);
        return fetch(API_BASE + '/api/donations?limit=10', { headers: { Authorization: 'Bearer ' + token } })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (dd) { if (dd && dd.donations) renderDonations(dd.donations); })
          .catch(function () {});
      })
      .catch(function (err) {
        var m = err && err.message;
        dashMessage(m === 'auth' ? 'dash.errAuth' : (m === 'forbidden' ? 'dash.errForbidden' : 'dash.errNet'));
      });
  }

  var dashRetry = document.getElementById('dashRetry');
  if (dashRetry) dashRetry.addEventListener('click', loadDashboard);

  /* ---------- role-based panels (admin / accountant / prabandhak / security) ---------- */
  var editBox = document.getElementById('editBox');
  var reqBox = document.getElementById('reqBox');
  var pendBox = document.getElementById('pendBox');
  var salBox = document.getElementById('salBox');
  var roomBox = document.getElementById('roomBox');
  var annBox = document.getElementById('annBox');
  var camBox = document.getElementById('camBox');

  /* सुरक्षा कैमरा — स्ट्रीम और YOLOv8 सेवा (अभी ऐप में भी खाली हैं) */
  var SECURITY_STREAM_URL = '';
  var SECURITY_API_BASE = '';

  function authToken() { try { return sessionStorage.getItem('bsm_token') || ''; } catch (e) { return ''; } }
  function currentRole() { try { return sessionStorage.getItem('bsm_role') || ''; } catch (e) { return ''; } }

  function api(path, opts) {
    var o = opts || {};
    o.headers = Object.assign({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + authToken() }, o.headers || {});
    return fetch(API_BASE + path, o).then(function (r) {
      var ct = r.headers.get('content-type') || '';
      var body = ct.indexOf('json') >= 0 ? r.json() : Promise.resolve({});
      return body.then(function (d) { return { ok: r.ok, status: r.status, data: d || {} }; });
    });
  }

  function msgBox(id, key) { var n = document.getElementById(id); if (n) n.textContent = key ? t(key) : ''; }

  var EDIT_FIELDS = {
    projects: [['name', 'text'], ['spent', 'int'], ['target', 'int'], ['status', 'text']],
    staff: [['name', 'text'], ['dept', 'text'], ['salary', 'int']],
    lekha: [['month', 'text'], ['income', 'int'], ['expense', 'int'], ['status', 'text']]
  };
  var FIELD_LABEL = {
    name: 'edit.fName', spent: 'edit.fSpent', target: 'edit.fTarget', status: 'edit.fStatus',
    dept: 'edit.fDept', salary: 'edit.fSalary', month: 'edit.fMonth', income: 'edit.fIncome', expense: 'edit.fExpense'
  };
  var editEntity = 'projects';

  function loadEditList(keepMsg) {
    var list = document.getElementById('editList');
    if (!list) return;
    list.textContent = '';
    var form = document.getElementById('editForm');
    if (form) form.hidden = true;
    if (!keepMsg) msgBox('editMsg', '');
    api('/api/admin/' + editEntity).then(function (r) {
      if (!r.ok) throw new Error(r.status === 403 ? 'forbidden' : 'net');
      var rows = r.data[editEntity] || [];
      if (!rows.length) { list.appendChild(el('p', 'pay-sub', t('edit.empty'))); return; }
      rows.forEach(function (row) { list.appendChild(editRow(row)); });
    }).catch(function (e) { msgBox('editMsg', e.message === 'forbidden' ? 'dash.errForbidden' : 'dash.errNet'); });
  }

  function editRow(row) {
    var d = el('div', 'edit-row');
    var txt = el('span');
    EDIT_FIELDS[editEntity].forEach(function (f) {
      txt.appendChild(el('b', null, t(FIELD_LABEL[f[0]]) + ': '));
      txt.appendChild(document.createTextNode(String(row[f[0]] == null ? '' : row[f[0]]) + '   '));
    });
    d.appendChild(txt);
    var b = el('button', 'btn small', t('edit.change'));
    b.type = 'button';
    b.addEventListener('click', function () { openEditForm(row); });
    d.appendChild(b);
    return d;
  }

  function openEditForm(row) {
    var form = document.getElementById('editForm');
    form.textContent = '';
    form.hidden = false;
    EDIT_FIELDS[editEntity].forEach(function (f) {
      var wrap = el('div', 'pay-field');
      wrap.appendChild(el('label', null, t(FIELD_LABEL[f[0]])));
      var inp = document.createElement('input');
      inp.type = f[1] === 'int' ? 'number' : 'text';
      inp.name = f[0];
      inp.value = row ? (row[f[0]] == null ? '' : row[f[0]]) : '';
      if (f[1] === 'int') inp.min = '0';
      wrap.appendChild(inp);
      form.appendChild(wrap);
    });
    var save = el('button', 'btn primary', t('edit.save'));
    save.type = 'submit';
    form.appendChild(save);
    form.onsubmit = function (ev) {
      ev.preventDefault();
      var body = {};
      EDIT_FIELDS[editEntity].forEach(function (f) {
        var v = form.elements[f[0]].value;
        body[f[0]] = f[1] === 'int' ? Number(v) : v.trim();
      });
      var req = row
        ? api('/api/admin/' + editEntity + '/' + row.id, { method: 'PATCH', body: JSON.stringify(body) })
        : api('/api/admin/' + editEntity, { method: 'POST', body: JSON.stringify(body) });
      req.then(function (r) {
        if (!r.ok) throw new Error(r.status === 403 ? 'forbidden' : 'net');
        if (r.data.applied) msgBox('editMsg', 'edit.saved');
        else if (r.data.pending) msgBox('editMsg', 'edit.pending');
        else if (r.data.added) msgBox('editMsg', 'edit.added');
        loadEditList(true);
        loadRequests();
      }).catch(function (e) { msgBox('editMsg', e.message === 'forbidden' ? 'dash.errForbidden' : 'dash.errNet'); });
    };
  }

  function loadRequests() {
    var box = document.getElementById('reqList');
    if (!box) return;
    box.textContent = '';
    api('/api/admin/requests').then(function (r) {
      if (!r.ok) throw new Error('net');
      var list = r.data.requests || [];
      if (!list.length) { box.appendChild(el('p', 'pay-sub', t('req.empty'))); return; }
      var isAdmin = currentRole() === 'admin';
      list.forEach(function (q) {
        var d = el('div', 'edit-row');
        var txt = el('span');
        txt.appendChild(el('b', null, (q.entity || '') + ' #' + q.entity_id));
        var ch = q.changes || {};
        txt.appendChild(document.createTextNode(' — ' + Object.keys(ch).map(function (k) { return k + ': ' + ch[k]; }).join(', ') + ' · ' + (q.requested_role || '')));
        d.appendChild(txt);
        if (isAdmin) {
          var ok = el('button', 'btn small', t('req.approve')); ok.type = 'button';
          ok.addEventListener('click', function () { decideRequest(q.id, true); });
          var no = el('button', 'btn small', t('req.reject')); no.type = 'button';
          no.addEventListener('click', function () { decideRequest(q.id, false); });
          d.appendChild(ok); d.appendChild(no);
        } else {
          d.appendChild(el('span', 'pay-sub', t('req.wait')));
        }
        box.appendChild(d);
      });
    }).catch(function () { msgBox('reqMsg', 'dash.errNet'); });
  }

  function decideRequest(id, approve) {
    api('/api/admin/requests/' + id + (approve ? '/approve' : '/reject'), { method: 'POST', body: '{}' })
      .then(function (r) {
        if (!r.ok) throw new Error('net');
        msgBox('reqMsg', approve ? 'req.approved' : 'req.rejected');
        loadRequests();
        loadEditList(true);
      }).catch(function () { msgBox('reqMsg', 'dash.errNet'); });
  }

  function loadPending() {
    var box = document.getElementById('pendList');
    if (!box) return;
    box.textContent = '';
    api('/api/donations?status=pending_verification&limit=20').then(function (r) {
      if (!r.ok) throw new Error('net');
      var rows = r.data.donations || [];
      if (!rows.length) { box.appendChild(el('p', 'pay-sub', t('pend.empty'))); return; }
      rows.forEach(function (d) {
        var row = el('div', 'edit-row');
        row.appendChild(el('span', null, (d.name || '-') + ' · ' + (d.category || '') + ' · ' + money(d.amount) + ' · ' + (d.utr || '') + ' · ' + dayText(d.created_at)));
        var b = el('button', 'btn small', t('pend.approve')); b.type = 'button';
        b.addEventListener('click', function () {
          api('/api/donations/' + d.id + '/approve', { method: 'POST', body: '{}' }).then(function (x) {
            if (!x.ok) throw new Error('net');
            msgBox('pendMsg', 'pend.done'); loadPending();
          }).catch(function () { msgBox('pendMsg', 'dash.errNet'); });
        });
        row.appendChild(b);
        box.appendChild(row);
      });
    }).catch(function () { msgBox('pendMsg', 'dash.errNet'); });
  }

  function loadSalary() {
    var box = document.getElementById('salList');
    if (!box) return;
    box.textContent = '';
    api('/api/admin/salary').then(function (r) {
      if (!r.ok) throw new Error('net');
      (r.data.months || []).forEach(function (m) {
        var row = el('div', 'edit-row');
        row.appendChild(el('span', null, m.month + ' — ' + (m.paid ? t('sal.paid') : t('sal.due'))));
        var b = el('button', 'btn small', m.paid ? t('sal.markDue') : t('sal.markPaid')); b.type = 'button';
        b.addEventListener('click', function () {
          api('/api/admin/salary/' + m.month, { method: 'POST', body: JSON.stringify({ paid: !m.paid }) })
            .then(function (x) { if (!x.ok) throw new Error('net'); loadSalary(); })
            .catch(function () { msgBox('salMsg', 'dash.errNet'); });
        });
        row.appendChild(b);
        box.appendChild(row);
      });
    }).catch(function () { msgBox('salMsg', 'dash.errNet'); });
  }

  function loadRooms() {
    var box = document.getElementById('roomList');
    if (!box) return;
    box.textContent = '';
    api('/api/rooms').then(function (r) {
      if (!r.ok) throw new Error('net');
      (r.data.rooms || []).forEach(function (rm) {
        var row = el('div', 'edit-row');
        row.appendChild(el('span', null, (rm.name || ('#' + rm.id)) + ' — ' + (rm.available ? t('room.free') : t('room.occupied'))));
        if (!rm.available) {
          var b = el('button', 'btn small', t('room.release')); b.type = 'button';
          b.addEventListener('click', function () {
            api('/api/rooms/' + rm.id + '/release', { method: 'POST', body: '{}' })
              .then(function (x) { if (!x.ok) throw new Error('net'); msgBox('roomMsg', 'room.released'); loadRooms(); })
              .catch(function () { msgBox('roomMsg', 'dash.errNet'); });
          });
          row.appendChild(b);
        }
        box.appendChild(row);
      });
    }).catch(function () { msgBox('roomMsg', 'dash.errNet'); });
  }

  var annForm = document.getElementById('annForm');
  if (annForm) annForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = document.getElementById('annName').value.trim();
    var amount = document.getElementById('annAmount').value;
    var text = document.getElementById('annText').value.trim();
    if (name.length < 2) { msgBox('annMsg', 'ann.err'); return; }
    var body = { name: name };
    if (amount) body.amount = Number(amount);
    if (text) body.text = text;
    api('/api/announcements', { method: 'POST', body: JSON.stringify(body) }).then(function (r) {
      if (!r.ok) throw new Error('net');
      msgBox('annMsg', 'ann.done');
      annForm.reset();
    }).catch(function () { msgBox('annMsg', 'dash.errNet'); });
  });

  /* ---------- security camera view ---------- */
  var CAMS = [
    { id: '01', name: 'सिंह द्वार', sub: 'मुख्य प्रवेश' },
    { id: '02', name: 'गर्भगृह द्वार', sub: 'आंतरिक परिसर' },
    { id: '03', name: 'दान पेटिका क्षेत्र', sub: 'दान कक्ष' },
    { id: '04', name: 'धर्मशाला कॉरिडोर', sub: 'धर्मशाला' },
    { id: '05', name: 'अन्नदान रसोई', sub: 'रसोई क्षेत्र' },
    { id: '07', name: 'मगध द्वार', sub: 'परिसर बाहर मार्ग' }
  ];
  var aiTimer = null;

  function loadSecurityView() {
    var grid = document.getElementById('camGrid');
    if (!grid) return;
    grid.textContent = '';
    CAMS.forEach(function (c) {
      var tile = el('div', 'cam-tile');
      tile.appendChild(el('h4', null, c.name));
      tile.appendChild(el('div', 'cam-sub', c.sub + ' · CAM ' + c.id));
      var feed = el('div', 'cam-feed', SECURITY_STREAM_URL ? '…' : t('cam.noStream'));
      tile.appendChild(feed);
      var ai = el('div', 'cam-ai', SECURITY_API_BASE ? t('cam.scanning') : t('cam.noAi'));
      tile.appendChild(ai);
      grid.appendChild(tile);
    });

    api('/api/alerts?limit=20').then(function (r) {
      if (!r.ok) throw new Error('net');
      var rows = r.data.alerts || [];
      var box = document.getElementById('camAlerts');
      box.textContent = '';
      box.appendChild(el('h4', null, t('cam.alerts')));
      if (!rows.length) { box.appendChild(el('p', 'pay-sub', t('cam.noAlerts'))); return; }
      var ul = el('ul', 'dash-list');
      rows.forEach(function (a) {
        var li = el('li');
        li.appendChild(el('b', null, (a.cam || '') + ' — ' + (a.label || '')));
        li.appendChild(document.createTextNode(' · ' + (a.confidence || '') + '% · ' + dayText(a.created_at)));
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }).catch(function () { msgBox('camMsg', 'dash.errNet'); });

    if (SECURITY_API_BASE && !aiTimer) {
      aiTimer = setInterval(function () {
        var c = CAMS[Math.floor(Math.random() * CAMS.length)];
        fetch(SECURITY_API_BASE + '/detect', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cam: c.id })
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
          if (d && d.event) msgBox('camMsg', '');
        }).catch(function () {});
      }, 8000);
    }
  }

  function setupRoleUi(role) {
    var isEditor = role === 'admin' || role === 'accountant';
    var isAdmin = role === 'admin';
    if (editBox) editBox.hidden = !isEditor;
    if (reqBox) reqBox.hidden = !isEditor;
    if (pendBox) pendBox.hidden = !isEditor;
    if (salBox) salBox.hidden = !isEditor;
    if (roomBox) roomBox.hidden = !isEditor;
    if (annBox) annBox.hidden = !isEditor;
    if (camBox) camBox.hidden = role !== 'security';
    if (dashBox) dashBox.hidden = role === 'security';
    if (isEditor) {
      document.querySelectorAll('#editTabs .chip').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-entity') === editEntity);
      });
      loadEditList();
      loadRequests();
      loadPending();
      loadSalary();
      loadRooms();
    }
    if (role === 'security') loadSecurityView();
    if (!isAdmin && reqBox) { /* accountant sees the list read-only */ }
  }

  document.querySelectorAll('#editTabs .chip').forEach(function (b) {
    b.addEventListener('click', function () {
      editEntity = b.getAttribute('data-entity');
      document.querySelectorAll('#editTabs .chip').forEach(function (x) { x.classList.toggle('active', x === b); });
      loadEditList();
    });
  });
  var editAdd = document.getElementById('editAdd');
  if (editAdd) editAdd.addEventListener('click', function () { openEditForm(null); });

  /* ---------- active nav link ---------- */
  (function () {
    var here = (location.pathname.split('/').pop() || 'index.html');
    document.querySelectorAll('.nav a').forEach(function (a) {
      if (a.getAttribute('href') === here) a.classList.add('active');
    });
  })();

  /* ---------- bhajan media player (home page) ---------- */
  (function () {
    var box = document.getElementById("bhajanYt");
    if (!box) return;
    var songs = [
      { id: "S9d9w5VQMMQ", hi: "बाबा सिद्धनाथ की महिमा", en: "Baba Siddhnath ki Mahima",
        lyrHi: "जय बाबा सिद्धनाथ · हर हर महादेव · ॐ नमः शिवाय · बराबर पहाड़ के सिद्धेश्वर नाथ · जय बाबा सिद्धनाथ",
        lyrEn: "Jai Baba Siddhnath · Har Har Mahadev · Om Namah Shivay · Siddheshwar Nath of Barabar Hills · Jai Baba Siddhnath" },
      { id: "9WaMSgw8UyE", hi: "बाबा सिद्धेश्वर नाथ की कृपा", en: "Baba Sidheshwar Nath ki Kripa",
        lyrHi: "बाबा सिद्धेश्वर नाथ की कृपा · जय बाबा सिद्धनाथ · ॐ नमः शिवाय · हर हर महादेव · बाबा सिद्धेश्वर नाथ की कृपा",
        lyrEn: "Baba Sidheshwar Nath ki Kripa · Jai Baba Siddhnath · Om Namah Shivay · Har Har Mahadev · Baba Sidheshwar Nath ki Kripa" }
    ];
    var K_ON = "bsm-bhajan-on", K_IDX = "bsm-bhajan-idx", K_TIME = "bsm-bhajan-time";
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    var idx = 0;
    var savedIdx = parseInt(lsGet(K_IDX) || "0", 10);
    if (savedIdx >= 0 && savedIdx < songs.length) idx = savedIdx;
    var wantPlay = lsGet(K_ON) === "1";
    var startAt = parseFloat(lsGet(K_TIME) || "0") || 0;

    var player = null, ready = false, pendingUnmute = false;
    var nowEl = document.getElementById("bhajanNow");
    var playIco = document.getElementById("bhajanPlayIco");
    var muteIco = document.getElementById("bhajanMuteIco");
    var playBtn = document.getElementById("bhajanPlay");
    var muteBtn = document.getElementById("bhajanMute");
    var nextBtn = document.getElementById("bhajanNext");

    function setNow() {
      if (nowEl) nowEl.textContent = songs[idx][lang] || songs[idx].hi;
      var ly = document.getElementById("bhajanLyrics");
      if (ly) {
        var txt = lang === "en" ? (songs[idx].lyrEn || songs[idx].lyrHi) : songs[idx].lyrHi;
        ly.textContent = txt + "   ·   " + txt;
        ly.style.animation = "none";
        void ly.offsetWidth;
        ly.style.animation = "";
      }
    }
    function refreshIcons() {
      if (!player || !ready) return;
      var st = player.getPlayerState();
      if (playIco) playIco.textContent = (st === 1 || st === 3) ? "❚❚" : "▶";
      if (muteIco) muteIco.textContent = player.isMuted() ? "🔇" : "🔊";
    }
    function saveTime() {
      if (!player || !ready) return;
      try { lsSet(K_TIME, String(Math.floor(player.getCurrentTime() || 0))); } catch (e) {}
    }
    function nextSong() {
      idx = (idx + 1) % songs.length;
      lsSet(K_IDX, String(idx));
      lsSet(K_TIME, "0");
      setNow();
      if (player && ready) { player.loadVideoById(songs[idx].id); player.playVideo(); }
    }
    /* if the browser blocks sound autoplay, play muted and unmute on the first tap */
    function unlockOnGesture() {
      var evs = ["click", "touchstart", "keydown"];
      function go() {
        evs.forEach(function (n) { document.removeEventListener(n, go, true); });
        if (!player || !ready) return;
        if (pendingUnmute) { pendingUnmute = false; try { player.unMute(); player.playVideo(); } catch (e) {} }
        refreshIcons();
      }
      evs.forEach(function (n) { document.addEventListener(n, go, true); });
    }
    function tryResume() {
      if (!wantPlay || !ready) return;
      try {
        if (startAt > 1) player.seekTo(startAt, true);
        player.playVideo();
      } catch (e) {}
      setTimeout(function () {
        if (!ready) return;
        var st = player.getPlayerState();
        if (st !== 1 && st !== 3) {
          pendingUnmute = true;
          try { player.mute(); player.playVideo(); } catch (e) {}
          unlockOnGesture();
        }
        refreshIcons();
      }, 900);
    }
    function createPlayer() {
      if (player) return;
      player = new YT.Player("bhajanYt", {
        height: "120", width: "200", videoId: songs[idx].id,
        playerVars: { autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: function () { ready = true; setNow(); refreshIcons(); tryResume(); },
          onStateChange: function (e) {
            if (e.data === 1) lsSet(K_ON, "1");
            else if (e.data === 2) { lsSet(K_ON, "0"); saveTime(); }
            else if (e.data === 0) { lsSet(K_ON, "1"); nextSong(); }
            refreshIcons();
          }
        }
      });
    }
    if (window.YT && window.YT.Player) createPlayer();
    else {
      window.onYouTubeIframeAPIReady = createPlayer;
      var s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    }
    if (playBtn) playBtn.addEventListener("click", function () {
      if (!ready) return;
      var st = player.getPlayerState();
      if (st === 1) { player.pauseVideo(); lsSet(K_ON, "0"); saveTime(); }
      else { lsSet(K_ON, "1"); player.playVideo(); }
      setTimeout(refreshIcons, 200);
    });
    if (muteBtn) muteBtn.addEventListener("click", function () {
      if (!ready) return;
      if (player.isMuted()) player.unMute(); else player.mute();
      setTimeout(refreshIcons, 150);
    });
    if (nextBtn) nextBtn.addEventListener("click", nextSong);
    var lb = document.getElementById("langBtn");
    if (lb) lb.addEventListener("click", function () { setNow(); });
    window.addEventListener("beforeunload", saveTime);
    setInterval(function () { if (ready && player.getPlayerState() === 1) saveTime(); }, 5000);
  })();

  /* ---------- footer: copyright year + visitor count ---------- */
  (function () {
    var yr = document.getElementById("copyYear");
    if (yr) yr.textContent = String(new Date().getFullYear());
    var el = document.getElementById("visitCount");
    if (!el) return;
    var seen = false;
    try { seen = sessionStorage.getItem("bsm-visit") === "1"; } catch (e) {}
    var url = "https://bsm-visitors.babasidhhnathfoundation.workers.dev/" + (seen ? "" : "hit");
    try { sessionStorage.setItem("bsm-visit", "1"); } catch (e) {}
    fetch(url, { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) { el.textContent = Number(d.count || 0).toLocaleString("en-IN"); })
      .catch(function () { el.textContent = "—"; });
  })();

  /* ---------- home hero: date, time, weather (Barabar Pahad) ---------- */
  (function () {
    var dEl = document.getElementById("hwDate");
    if (!dEl) return;
    var tEl = document.getElementById("hwTime");
    var wEl = document.getElementById("hwWeather");
    var wDesc = {
      0: ["साफ़ आसमान", "clear sky"], 1: ["मुख्यतः साफ़", "mainly clear"], 2: ["आंशिक बादल", "partly cloudy"],
      3: ["बादल", "overcast"], 45: ["कोहरा", "fog"], 48: ["कोहरा", "fog"],
      51: ["बूँदाबाँदी", "light drizzle"], 53: ["बूँदाबाँदी", "drizzle"], 55: ["बूँदाबाँदी", "drizzle"],
      61: ["हल्की बारिश", "light rain"], 63: ["बारिश", "rain"], 65: ["तेज़ बारिश", "heavy rain"],
      66: ["जमी बारिश", "freezing rain"], 67: ["जमी बारिश", "freezing rain"],
      71: ["बर्फ़बारी", "snow"], 73: ["बर्फ़बारी", "snow"], 75: ["बर्फ़बारी", "snow"], 77: ["बर्फ़बारी", "snow"],
      80: ["बारिश की बौछारें", "rain showers"], 81: ["बारिश की बौछारें", "rain showers"], 82: ["तेज़ बौछारें", "heavy showers"],
      85: ["बर्फ़ की बौछारें", "snow showers"], 86: ["बर्फ़ की बौछारें", "snow showers"],
      95: ["आंधी-तूफ़ान", "thunderstorm"], 96: ["ओलों सहित तूफ़ान", "thunderstorm with hail"], 99: ["ओलों सहित तूफ़ान", "thunderstorm with hail"]
    };
    function pad(n) { return n < 10 ? "0" + n : "" + n; }
    function tick() {
      var now = new Date();
      var loc = lang === "hi" ? "hi-IN" : "en-IN";
      dEl.textContent = now.toLocaleDateString(loc, { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric" });
      if (tEl) tEl.textContent = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }) + " IST";
    }
    tick();
    setInterval(tick, 1000);
    var lb = document.getElementById("langBtn");
    if (lb) lb.addEventListener("click", tick);

    function showWeather(t, code, hum) {
      if (!wEl) return;
      var d = wDesc[code] || ["", ""];
      var name = lang === "hi" ? d[0] : d[1];
      wEl.textContent = Math.round(t) + "°C · " + name + (hum ? " · " + Math.round(hum) + "% नमी" : "");
    }
    fetch("https://api.open-meteo.com/v1/forecast?latitude=25.01&longitude=84.98&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Asia%2FKolkata")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var c = d && d.current;
        if (!c) return;
        window.__hwW = [c.temperature_2m, c.weather_code, c.relative_humidity_2m];
        showWeather(c.temperature_2m, c.weather_code, c.relative_humidity_2m);
      })
      .catch(function () { if (wEl) wEl.textContent = "—"; });
    if (lb) lb.addEventListener("click", function () { if (window.__hwW) showWeather(window.__hwW[0], window.__hwW[1], window.__hwW[2]); });
  })();

  apply(lang);
})();
