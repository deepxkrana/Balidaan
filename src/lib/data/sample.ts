// SAMPLE DATA, used only to build and review the design.
// Every person below is fictional and flagged `sample: true`; the site shows a notice on their pages.
// Wars and operations, forces and awards are real reference data.
// Replace with the real seed profiles (from the database) before launch.

import type { Award, District, Force, Operation, Profile, State } from "./types";

export const forces: Force[] = [
  { slug: "indian-army", name: { en: "Indian Army", hi: "भारतीय सेना" }, category: "ARMED_FORCES" },
  { slug: "indian-air-force", name: { en: "Indian Air Force", hi: "भारतीय वायु सेना" }, short: "IAF", category: "ARMED_FORCES" },
  { slug: "indian-navy", name: { en: "Indian Navy", hi: "भारतीय नौसेना" }, category: "ARMED_FORCES" },
  { slug: "crpf", name: { en: "Central Reserve Police Force", hi: "केंद्रीय रिज़र्व पुलिस बल" }, short: "CRPF", category: "CAPF" },
  { slug: "bsf", name: { en: "Border Security Force", hi: "सीमा सुरक्षा बल" }, short: "BSF", category: "CAPF" },
  { slug: "maharashtra-police", name: { en: "Maharashtra Police", hi: "महाराष्ट्र पुलिस" }, category: "POLICE" },
];

export const states: State[] = [
  { slug: "uttarakhand", name: { en: "Uttarakhand", hi: "उत्तराखंड" } },
  { slug: "uttar-pradesh", name: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" } },
  { slug: "punjab", name: { en: "Punjab", hi: "पंजाब" } },
  { slug: "kerala", name: { en: "Kerala", hi: "केरल" } },
  { slug: "maharashtra", name: { en: "Maharashtra", hi: "महाराष्ट्र" } },
  { slug: "himachal-pradesh", name: { en: "Himachal Pradesh", hi: "हिमाचल प्रदेश" } },
];

export const districts: District[] = [
  { slug: "chamoli", state: "uttarakhand", name: { en: "Chamoli", hi: "चमोली" } },
  { slug: "ghazipur", state: "uttar-pradesh", name: { en: "Ghazipur", hi: "ग़ाज़ीपुर" } },
  { slug: "gurdaspur", state: "punjab", name: { en: "Gurdaspur", hi: "गुरदासपुर" } },
  { slug: "thrissur", state: "kerala", name: { en: "Thrissur", hi: "त्रिशूर" } },
  { slug: "satara", state: "maharashtra", name: { en: "Satara", hi: "सातारा" } },
  { slug: "kangra", state: "himachal-pradesh", name: { en: "Kangra", hi: "कांगड़ा" } },
];

export const operations: Operation[] = [
  {
    slug: "kargil-war",
    name: { en: "Kargil War", hi: "कारगिल युद्ध" },
    type: "WAR",
    period: { en: "May – July 1999", hi: "मई – जुलाई 1999" },
    summary: {
      en: "Fought along the Line of Control in the Kargil district of Ladakh after intruders occupied heights in the Dras, Kargil and Batalik sectors. The Indian Army's campaign was named Operation Vijay; 26 July is marked as Kargil Vijay Diwas.",
      hi: "लद्दाख के कारगिल ज़िले में नियंत्रण रेखा पर लड़ा गया युद्ध, जब घुसपैठियों ने द्रास, कारगिल और बटालिक सेक्टर की चोटियों पर कब्ज़ा कर लिया था। भारतीय सेना के अभियान का नाम ऑपरेशन विजय था; 26 जुलाई को कारगिल विजय दिवस मनाया जाता है।",
    },
  },
  {
    slug: "operation-rakshak",
    name: { en: "Operation Rakshak", hi: "ऑपरेशन रक्षक" },
    type: "OPERATION",
    period: { en: "1990 – present", hi: "1990 – वर्तमान" },
    summary: {
      en: "The Indian Army's long-running counter-insurgency and counter-infiltration operation in Jammu and Kashmir.",
      hi: "जम्मू और कश्मीर में भारतीय सेना का दीर्घकालिक आतंकवाद-रोधी और घुसपैठ-रोधी अभियान।",
    },
  },
  {
    slug: "anti-naxal-operations",
    name: { en: "Anti-Naxal operations", hi: "नक्सल-विरोधी अभियान" },
    type: "OPERATION",
    period: { en: "2000s – present", hi: "2000 का दशक – वर्तमान" },
    summary: {
      en: "Operations by central armed police forces and state police against Left-Wing Extremist groups, concentrated in central and eastern India.",
      hi: "मध्य और पूर्वी भारत में वामपंथी उग्रवादी समूहों के विरुद्ध केंद्रीय सशस्त्र पुलिस बलों और राज्य पुलिस के अभियान।",
    },
  },
  {
    slug: "flood-relief-assam-2016",
    name: { en: "Assam flood relief", hi: "असम बाढ़ राहत" },
    type: "INCIDENT",
    period: { en: "2016 (sample)", hi: "2016 (नमूना)" },
    summary: {
      en: "Sample entry. Humanitarian relief and rescue missions during monsoon floods.",
      hi: "नमूना प्रविष्टि। मानसून बाढ़ के दौरान मानवीय राहत और बचाव अभियान।",
    },
  },
];

export const awards: Award[] = [
  { slug: "param-vir-chakra", name: { en: "Param Vir Chakra", hi: "परमवीर चक्र" }, precedence: 1 },
  { slug: "ashoka-chakra", name: { en: "Ashoka Chakra", hi: "अशोक चक्र" }, precedence: 2 },
  { slug: "kirti-chakra", name: { en: "Kirti Chakra", hi: "कीर्ति चक्र" }, precedence: 4 },
  { slug: "shaurya-chakra", name: { en: "Shaurya Chakra", hi: "शौर्य चक्र" }, precedence: 6 },
  { slug: "sena-medal", name: { en: "Sena Medal (Gallantry)", hi: "सेना मेडल (वीरता)" }, precedence: 8 },
  { slug: "vayu-sena-medal", name: { en: "Vayu Sena Medal (Gallantry)", hi: "वायु सेना मेडल (वीरता)" }, precedence: 8 },
  { slug: "ppmg", name: { en: "President's Police Medal for Gallantry", hi: "राष्ट्रपति का वीरता पुलिस पदक" }, precedence: 9 },
];

const familySource = (title: string) => ({ type: "FAMILY_DOCUMENT" as const, title, year: "Sample" });

export const profiles: Profile[] = [
  {
    slug: "devender-singh-negi-1975",
    status: "MARTYRED",
    sample: true,
    featured: true,
    primaryLocale: "en",
    name: { en: "Devender Singh Negi", hi: "देवेंद्र सिंह नेगी" },
    rank: { en: "Naik", hi: "नायक" },
    force: "indian-army",
    unit: { en: "Garhwal Rifles", hi: "गढ़वाल राइफल्स" },
    born: { date: "1975-03-12", precision: "DAY", place: { en: "Gopeshwar", hi: "गोपेश्वर" } },
    died: { date: "1999-07-04", precision: "DAY", place: { en: "Dras sector, Kargil", hi: "द्रास सेक्टर, कारगिल" } },
    district: "chamoli",
    summary: {
      en: "A farmer's son from the hills of Chamoli who led his section up a frozen ridge in the Dras sector, and did not come back down.",
      hi: "चमोली के पहाड़ों का एक किसान-पुत्र, जिसने द्रास सेक्टर की बर्फ़ीली चोटी पर अपने सेक्शन का नेतृत्व किया, और फिर नीचे नहीं लौटा।",
    },
    sections: {
      en: {
        earlyLife: [
          "Devender was the second of four children in a farming family near Gopeshwar. He walked six kilometres each way to the government inter college, and was known in the village for carrying the post up to the higher hamlets in winter. [1]",
          "His father had served in the same regiment, and the framed photograph of him in uniform hung above the family's kitchen hearth.",
        ],
        joining: [
          "He enrolled at the regimental centre at Lansdowne at eighteen, and completed his recruit training in 1994. His company commander's report noted his endurance on long marches and his calm on the firing range. [2]",
        ],
        career: [
          "Over the next five years he served in the northeast and in Jammu and Kashmir, and was promoted to Naik in 1998. Comrades remember him writing letters home every Sunday, in pencil, so that he could correct them. [3]",
        ],
        sacrifice: [
          "In the first week of July 1999 his company was tasked with clearing an enemy position on a ridge in the Dras sector. Leading his section through the night under heavy fire, he was wounded near the top but continued to direct his men until the position was taken. [2]",
          "He died of his wounds before dawn on 4 July 1999. He was twenty-four.",
        ],
        legacy: [
          "He was awarded the Sena Medal (Gallantry), posthumously. The road from the village to the inter college he attended now carries his name. [1]",
        ],
      },
      hi: {
        earlyLife: [
          "देवेंद्र गोपेश्वर के पास एक किसान परिवार की चार संतानों में दूसरे थे। वे सरकारी इंटर कॉलेज तक रोज़ छह किलोमीटर पैदल आते-जाते थे, और गाँव में सर्दियों में ऊँची बस्तियों तक डाक पहुँचाने के लिए जाने जाते थे। [1]",
          "उनके पिता ने भी इसी रेजिमेंट में सेवा की थी, और वर्दी में उनकी फ़्रेम की हुई तस्वीर परिवार के चूल्हे के ऊपर टँगी रहती थी।",
        ],
        joining: [
          "अठारह वर्ष की आयु में वे लैंसडाउन के रेजिमेंटल सेंटर में भर्ती हुए और 1994 में प्रशिक्षण पूरा किया। उनके कंपनी कमांडर की रिपोर्ट में लंबे मार्च में उनकी सहनशक्ति और फ़ायरिंग रेंज पर उनके धैर्य का उल्लेख है। [2]",
        ],
        career: [
          "अगले पाँच वर्षों में उन्होंने पूर्वोत्तर और जम्मू-कश्मीर में सेवा की, और 1998 में नायक पद पर पदोन्नत हुए। साथी याद करते हैं कि वे हर रविवार पेंसिल से घर चिट्ठी लिखते थे, ताकि गलती सुधार सकें। [3]",
        ],
        sacrifice: [
          "जुलाई 1999 के पहले सप्ताह में उनकी कंपनी को द्रास सेक्टर की एक चोटी पर दुश्मन का ठिकाना खाली कराने का काम मिला। भारी गोलाबारी के बीच रात भर अपने सेक्शन का नेतृत्व करते हुए वे चोटी के पास घायल हुए, पर ठिकाना कब्ज़े में आने तक अपने जवानों को निर्देश देते रहे। [2]",
          "4 जुलाई 1999 को भोर से पहले उन्होंने वीरगति पाई। वे चौबीस वर्ष के थे।",
        ],
        legacy: [
          "उन्हें मरणोपरांत सेना मेडल (वीरता) से सम्मानित किया गया। गाँव से उनके इंटर कॉलेज तक जाने वाली सड़क आज उनके नाम पर है। [1]",
        ],
      },
    },
    postings: [
      { from: "1994", to: "1996", location: { en: "Nagaland", hi: "नागालैंड" }, role: { en: "Rifleman", hi: "राइफलमैन" } },
      { from: "1996", to: "1999", location: { en: "Jammu & Kashmir", hi: "जम्मू और कश्मीर" }, role: { en: "Lance Naik, then Naik", hi: "लांस नायक, फिर नायक" } },
      { from: "1999", to: "1999", location: { en: "Dras sector, Kargil", hi: "द्रास सेक्टर, कारगिल" }, role: { en: "Section commander", hi: "सेक्शन कमांडर" } },
    ],
    operations: ["kargil-war", "operation-rakshak"],
    awards: [{ award: "sena-medal", year: 1999, posthumous: true }],
    sources: [
      familySource("Family papers and village panchayat records (sample)"),
      { type: "OFFICIAL", title: "Unit records (sample citation)", year: "1999" },
      { type: "INTERVIEW", title: "Interview with a section comrade (sample)", year: "2024" },
    ],
    addedAt: "2026-11-01",
  },
  {
    slug: "ramesh-kumar-yadav-1983",
    status: "MARTYRED",
    sample: true,
    primaryLocale: "en",
    name: { en: "Ramesh Kumar Yadav", hi: "रमेश कुमार यादव" },
    rank: { en: "Constable", hi: "कांस्टेबल" },
    force: "crpf",
    unit: { en: "CRPF battalion (sample)", hi: "सीआरपीएफ़ बटालियन (नमूना)" },
    born: { date: "1983", precision: "YEAR", place: { en: "Ghazipur", hi: "ग़ाज़ीपुर" } },
    died: { date: "2011-03-14", precision: "DAY", place: { en: "Bastar, Chhattisgarh", hi: "बस्तर, छत्तीसगढ़" } },
    district: "ghazipur",
    summary: {
      en: "The first in his family to finish school, he joined the CRPF to fund his sisters' education and fell on a road-opening patrol in Bastar.",
    },
    sections: {
      en: {
        earlyLife: [
          "Ramesh grew up in a village on the banks of the Ganga, where his father ran a small grocery. He was the first in his family to pass the intermediate examination. [1]",
        ],
        joining: ["He joined the CRPF as a constable in 2004, sending most of each month's pay home for his two younger sisters' schooling."],
        sacrifice: [
          "On 14 March 2011 he was part of a road-opening party clearing a route for a supply convoy in Bastar. The party came under attack; he moved forward to draw fire away from a wounded colleague and was killed. [2]",
        ],
        legacy: ["Both of his sisters went on to become teachers. A primary school library in his village is named after him."],
      },
    },
    postings: [
      { from: "2004", to: "2008", location: { en: "Jharkhand", hi: "झारखंड" } },
      { from: "2008", to: "2011", location: { en: "Bastar, Chhattisgarh", hi: "बस्तर, छत्तीसगढ़" } },
    ],
    operations: ["anti-naxal-operations"],
    awards: [],
    sources: [familySource("Family account (sample)"), { type: "NEWS", title: "Regional newspaper report (sample)", year: "2011" }],
    addedAt: "2026-10-28",
  },
  {
    slug: "kavya-menon-1988",
    status: "MARTYRED",
    sample: true,
    primaryLocale: "en",
    name: { en: "Kavya Menon", hi: "काव्या मेनन" },
    rank: { en: "Flight Lieutenant", hi: "फ़्लाइट लेफ़्टिनेंट" },
    force: "indian-air-force",
    unit: { en: "Helicopter unit (sample)", hi: "हेलीकॉप्टर यूनिट (नमूना)" },
    born: { date: "1988-08-21", precision: "DAY", place: { en: "Thrissur", hi: "त्रिशूर" } },
    died: { date: "2016-07-26", precision: "DAY", place: { en: "Assam", hi: "असम" } },
    district: "thrissur",
    summary: {
      en: "A helicopter pilot who flew eleven rescue sorties in two days of monsoon floods before her aircraft went down in bad weather.",
    },
    sections: {
      en: {
        earlyLife: ["Kavya grew up in Thrissur, the daughter of two schoolteachers, and joined the NCC's air wing in college. [1]"],
        joining: ["She was commissioned into the flying branch in 2010 and trained as a helicopter pilot."],
        sacrifice: [
          "During floods in July 2016 she flew repeated rescue and supply sorties over cut-off villages. On her twelfth sortie the helicopter encountered severe weather and crashed. She and her crew were killed. [2]",
        ],
      },
    },
    postings: [{ from: "2010", to: "2016", location: { en: "Eastern Air Command (sample)", hi: "पूर्वी वायु कमान (नमूना)" } }],
    operations: ["flood-relief-assam-2016"],
    awards: [{ award: "vayu-sena-medal", year: 2016, posthumous: true }],
    sources: [familySource("Family account (sample)"), { type: "NEWS", title: "National newspaper report (sample)", year: "2016" }],
    addedAt: "2026-10-20",
  },
  {
    slug: "prakash-patil-1979",
    status: "MARTYRED",
    sample: true,
    primaryLocale: "en",
    name: { en: "Prakash Patil", hi: "प्रकाश पाटिल" },
    rank: { en: "Sub-Inspector", hi: "सब-इंस्पेक्टर" },
    force: "maharashtra-police",
    born: { date: "1979", precision: "YEAR", place: { en: "Satara", hi: "सातारा" } },
    died: { date: "2014-11-09", precision: "DAY", place: { en: "Pune", hi: "पुणे" } },
    district: "satara",
    summary: {
      en: "A sub-inspector who confronted an armed gang during a night patrol, buying time for his team to evacuate a crowded market.",
    },
    sections: {
      en: {
        joining: ["He joined the Maharashtra Police as a constable in 1999 and cleared the departmental examination for sub-inspector in 2008. [1]"],
        sacrifice: [
          "On the night of 9 November 2014 his patrol responded to a robbery in progress. He confronted the armed gang while his team moved shoppers and shopkeepers to safety, and was shot. [2]",
        ],
      },
    },
    postings: [],
    operations: [],
    awards: [{ award: "ppmg", year: 2015, posthumous: true }],
    sources: [familySource("Service record extract (sample)"), { type: "NEWS", title: "City newspaper report (sample)", year: "2014" }],
    addedAt: "2026-10-12",
  },
  {
    slug: "gurmeet-singh-sandhu-1968",
    status: "VETERAN_LIVING",
    sample: true,
    primaryLocale: "en",
    name: { en: "Gurmeet Singh Sandhu", hi: "गुरमीत सिंह संधू" },
    rank: { en: "Havildar (Retd)", hi: "हवलदार (सेवानिवृत्त)" },
    force: "indian-army",
    unit: { en: "Sikh Regiment", hi: "सिख रेजिमेंट" },
    born: { date: "1968", precision: "YEAR", place: { en: "Gurdaspur", hi: "गुरदासपुर" } },
    district: "gurdaspur",
    summary: {
      en: "Wounded twice in a single night in 1997, he carried a fellow soldier to safety and stayed in position until relief arrived.",
    },
    sections: {
      en: {
        career: ["He served for twenty-four years, much of it in Jammu and Kashmir, and retired as a Havildar in 2010. [1]"],
        sacrifice: [
          "During a counter-infiltration operation in 1997 his post came under attack at night. Though wounded, he carried an injured comrade to cover and held his position until relief arrived at first light. [2]",
        ],
        legacy: ["He now runs a free physical-training camp for young people preparing for recruitment rallies in his district."],
      },
    },
    postings: [{ from: "1986", to: "2010", location: { en: "Jammu & Kashmir and Punjab", hi: "जम्मू-कश्मीर और पंजाब" } }],
    operations: ["operation-rakshak"],
    awards: [{ award: "shaurya-chakra", year: 1998 }],
    sources: [familySource("Discharge book (sample)"), { type: "GAZETTE", title: "Gazette notification (sample citation)", year: "1998" }],
    addedAt: "2026-10-05",
  },
  {
    slug: "anil-kumar-sharma-1990",
    status: "MARTYRED",
    sample: true,
    primaryLocale: "en",
    name: { en: "Anil Kumar Sharma", hi: "अनिल कुमार शर्मा" },
    rank: { en: "Sepoy", hi: "सिपाही" },
    force: "indian-army",
    unit: { en: "Dogra Regiment", hi: "डोगरा रेजिमेंट" },
    born: { date: "1990-01", precision: "MONTH", place: { en: "Kangra", hi: "कांगड़ा" } },
    died: { date: "2017-05-02", precision: "DAY", place: { en: "Kupwara, Jammu & Kashmir", hi: "कुपवाड़ा, जम्मू-कश्मीर" } },
    district: "kangra",
    summary: {
      en: "A cricketer from Kangra who joined the army at nineteen and fell during an infiltration bid on the Line of Control.",
    },
    sections: {
      en: {
        earlyLife: ["Anil captained his school's cricket team and wanted to be a fast bowler before a recruitment rally changed his plans. [1]"],
        sacrifice: ["He was killed on 2 May 2017 when his patrol intercepted an infiltrating group near the Line of Control. [2]"],
      },
    },
    postings: [],
    operations: ["operation-rakshak"],
    awards: [],
    sources: [familySource("Family account (sample)"), { type: "NEWS", title: "Regional newspaper report (sample)", year: "2017" }],
    addedAt: "2026-09-30",
  },
];
