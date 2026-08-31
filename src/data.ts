import type { Tri } from "./i18n";

export const IMG = {
  veneersBefore: "https://image.qwenlm.ai/generated-images/cda4384c-56d7-44c6-9b1b-c131a77c11b5/_result.png",
  veneersAfter: "https://image.qwenlm.ai/generated-images/16ec485c-650c-4fce-84b7-7497e40f892a/_result.png",
  implantBefore: "https://image.qwenlm.ai/generated-images/2b29fe83-8c41-4b34-9857-696cfdc68a88/_result.png",
  implantAfter: "https://image.qwenlm.ai/generated-images/b27de31b-c27b-4aa1-bcb5-113016b7720d/_result.png",
  alignersBefore: "https://image.qwenlm.ai/generated-images/25abd9f3-fcae-4293-b663-beb603887fbe/_result.png",
  alignersAfter: "https://image.qwenlm.ai/generated-images/12fa6947-a1fe-47cf-8b7a-3a5a7c90dade/_result.png",
  clinic: "https://image.qwenlm.ai/generated-images/86be74c8-a139-4e02-a3da-a9e63b303063/_result.png",
  tourPano: "https://image.qwenlm.ai/generated-images/31fba265-0f94-4ad8-8a78-a3f5343cd883/_result.png",
};

export type ServiceId = "cosmetic" | "implants" | "aligners" | "whitening" | "pediatric";

export interface Service {
  id: ServiceId;
  index: string;
  name: Tri;
  desc: Tri;
  from: string;
  tags: Tri[];
}

export const SERVICES: Service[] = [
  {
    id: "cosmetic",
    index: "01",
    name: {
      en: "Cosmetic Dentistry",
      si: "සෞන්දර්ය දන්ත වෛද්‍ය විද්‍යාව",
      ta: "அழகுசார் பல் மருத்துவம்",
    },
    desc: {
      en: "Hand-layered porcelain veneers and digital smile design, tailored to your facial geometry.",
      si: "ඔබේ මුහුණේ ජ්‍යාමිතියට ගැළපෙන අතින් නිර්මිත පෝසිලේන් වෙනියර් සහ ඩිජිටල් සිනහව නිර්මාණය.",
      ta: "உங்கள் முக வடிவவியலுக்கு ஏற்ப கையால் அடுக்கப்பட்ட பீங்கான் வெனியர்கள் மற்றும் டிஜிட்டல் புன்னகை வடிவமைப்பு.",
    },
    from: "LKR 45,000",
    tags: [
      { en: "Veneers", si: "වෙනියර්", ta: "வெனியர்கள்" },
      { en: "Smile Design", si: "සිනහව නිර්මාණය", ta: "புன்னகை வடிவமைப்பு" },
    ],
  },
  {
    id: "implants",
    index: "02",
    name: {
      en: "Dental Implants & Oral Surgery",
      si: "දන්ත ඉම්ප්ලාන්ට් සහ මුඛ ශල්‍ය",
      ta: "பல் இம்ப்ளான்ட்கள் & வாய்வழி அறுவை",
    },
    desc: {
      en: "Titanium implants placed with 3D CBCT-guided precision — from single crowns to full-arch restorations.",
      si: "3D CBCT මගින් මෙහෙයවෙන නිරවද්‍යතාවයෙන් ටයිටේනියම් ඉම්ප්ලාන්ට් — තනි කිරුළු සිට සම්පූර්ණ පේළි දක්වා.",
      ta: "3D CBCT வழிகாட்டுதலுடன் டைட்டானியம் இம்ப்ளான்ட்கள் — ஒற்றை கிரீடங்கள் முதல் முழு வளைவு வரை.",
    },
    from: "LKR 185,000",
    tags: [
      { en: "CBCT Guided", si: "CBCT මෙහෙයවුම්", ta: "CBCT வழிகாட்டல்" },
      { en: "Full Arch", si: "සම්පූර්ණ පේළි", ta: "முழு வளைவு" },
    ],
  },
  {
    id: "aligners",
    index: "03",
    name: {
      en: "Invisible Aligners & Orthodontics",
      si: "නොපෙනෙන පෙළගැසීම් සහ දන්ත සැකසුම්",
      ta: "கண்ணுக்குத்தெரியாத அலைனர்கள் & ஆர்த்தோ",
    },
    desc: {
      en: "Clear aligner therapy that straightens discreetly — monitored remotely from anywhere in the world.",
      si: "රහසිගතව දත් පෙළගැස්වෙන පැහැදිලි පෙළගැසීම් — ලොව කොතැන සිට වුවද දුරස්ථව නිරීක්ෂණය කෙරේ.",
      ta: "விவேகமாக பற்களை நேராக்கும் தெளிவான அலைனர்கள் — உலகின் எங்கிருந்தும் தொலைநோக்கு கண்காணிப்பு.",
    },
    from: "LKR 320,000",
    tags: [
      { en: "Clear Aligners", si: "පැහැදිලි පෙළගැසීම්", ta: "தெளிவான அலைனர்கள்" },
      { en: "Remote Monitoring", si: "දුරස්ථ නිරීක්ෂණය", ta: "தொலை கண்காணிப்பு" },
    ],
  },
  {
    id: "whitening",
    index: "04",
    name: {
      en: "Laser Whitening & Cleaning",
      si: "ලේසර් සුදුකිරීම සහ පිරිසිදු කිරීම",
      ta: "லேசர் வெண்மையாக்கல் & சுத்தப்படுத்துதல்",
    },
    desc: {
      en: "Painless soft-tissue laser scaling and in-chair whitening that lifts stains up to eight shades.",
      si: "වේදනා රහිත ලේසර් පිරිසිදු කිරීම සහ ස්ථර අටක් දක්වා කැලැල් ඉවත් කරන සුදු කිරීම.",
      ta: "வலியற்ற லேசர் சுத்தப்படுத்துதல் மற்றும் எட்டு நிழல்கள் வரை கறைகளை நீக்கும் வெண்மையாக்கல்.",
    },
    from: "LKR 18,500",
    tags: [
      { en: "Soft-Tissue Laser", si: "මෘදු පටක ලේසර්", ta: "மென் திசு லேசர்" },
      { en: "+8 Shades", si: "ස්ථර +8", ta: "+8 நிழல்கள்" },
    ],
  },
  {
    id: "pediatric",
    index: "05",
    name: {
      en: "Pediatric & General Dental Care",
      si: "ළමා සහ සාමාන්‍ය දන්ත සත්කාර",
      ta: "குழந்தை & பொது பல் பராமரிப்பு",
    },
    desc: {
      en: "Gentle, fear-free care for every age — fillings, fissure sealants and lifelong hygiene habits.",
      si: "සියලු වයස් සඳහා මෘදු, බිය රහිත සත්කාර — පුරවණ, සිල්ටන්ට් සහ ජීවිතකාලීන සෞඛ්‍ය පුරුදු.",
      ta: "எல்லா வயதினருக்கும் மென்மையான, பயமற்ற பராமரிப்பு — நிரப்புகள், சீலண்டுகள் மற்றும் ஆயுள் சுகாதாரம்.",
    },
    from: "LKR 6,500",
    tags: [
      { en: "Fear-Free", si: "බිය රහිත", ta: "பயமற்றது" },
      { en: "All Ages", si: "සියලු වයස්", ta: "எல்லா வயது" },
    ],
  },
];

export interface Scenario {
  id: string;
  serviceId: ServiceId;
  title: Tri;
  problem: Tri;
  time: Tri;
  result: Tri;
  before: string;
  after: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "veneers",
    serviceId: "cosmetic",
    title: {
      en: "Porcelain Veneers + Laser Whitening",
      si: "පෝසිලේන් වෙනියර් + ලේසර් සුදුකිරීම",
      ta: "பீங்கான் வெனியர்கள் + லேசர் வெண்மையாக்கல்",
    },
    problem: {
      en: "Yellowed & misaligned teeth",
      si: "කහ පැහැති, අක්‍රමවත් දත්",
      ta: "மஞ்சள் & கோணிய பற்கள்",
    },
    time: { en: "2 visits · 10 days", si: "හමුවීම් 2 · දින 10", ta: "2 வருகைகள் · 10 நாட்கள்" },
    result: { en: "+8 shades brighter", si: "ස්ථර 8කින් දීප්තිමත්", ta: "8 நிழல்கள் அதிக பிரகாசம்" },
    before: IMG.veneersBefore,
    after: IMG.veneersAfter,
  },
  {
    id: "implant",
    serviceId: "implants",
    title: {
      en: "Single-Tooth Implant Restoration",
      si: "තනි දතක ඉම්ප්ලාන්ට් ප්‍රතිස්ථාපනය",
      ta: "ஒற்றை பல் இம்ப்ளான்ட் மறுசீரமைப்பு",
    },
    problem: {
      en: "Missing tooth & visible gap",
      si: "මගහැරුණු දතක් සහ පරතරය",
      ta: "விடுபட்ட பல் & இடைவெளி",
    },
    time: { en: "1-day surgery + crown", si: "දින 1 ශල්‍යය + කිරුළ", ta: "1 நாள் அறுவை + கிரீடம்" },
    result: { en: "Indistinguishable crown", si: "වෙන්කර හඳුනාගත නොහැකි කිරුළ", ta: "வேறுபடுத்த முடியாத கிரீடம்" },
    before: IMG.implantBefore,
    after: IMG.implantAfter,
  },
  {
    id: "aligners",
    serviceId: "aligners",
    title: {
      en: "Invisible Clear Aligner Therapy",
      si: "නොපෙනෙන පෙළගැසීම් ප්‍රතිකාරය",
      ta: "கண்ணுக்குத்தெரியாத அலைனர் சிகிச்சை",
    },
    problem: {
      en: "Crowded, overlapping bite",
      si: "තදබද, අතිච්ඡාදන පේළිය",
      ta: "நெரிசலான, மேற்பொருந்திய பற்கள்",
    },
    time: { en: "9 months · 22 trays", si: "මාස 9 · ට්‍රේ 22", ta: "9 மாதங்கள் · 22 டிரேக்கள்" },
    result: { en: "Fully aligned arch", si: "සම්පූර්ණයෙන් පෙළගැසුණු පේළිය", ta: "முழுமையாக சீரமைந்த வளைவு" },
    before: IMG.alignersBefore,
    after: IMG.alignersAfter,
  },
];

export interface Doctor {
  id: string;
  name: string;
  role: Tri;
  years: number;
  langs: string;
  initials: string;
  hue: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: "perera",
    name: "Dr. Sanduni Perera",
    role: {
      en: "Cosmetic Dentistry & Prosthodontics",
      si: "සෞන්දර්ය දන්ත හා ප්‍රතිස්ථාපන විශේෂඥ",
      ta: "அழகுசார் பல் & செயற்கை பல் நிபுணர்",
    },
    years: 14,
    langs: "සිංහල · English",
    initials: "SP",
    hue: "from-mint-500 to-mint-700",
  },
  {
    id: "jayasinghe",
    name: "Dr. Ravi Jayasinghe",
    role: {
      en: "Implant Surgeon & Oral Surgery",
      si: "ඉම්ප්ලාන්ට් ශල්‍ය හා මුඛ ශල්‍ය විශේෂඥ",
      ta: "இம்ப்ளான்ட் அறுவை & வாய்வழி அறுவை நிபுணர்",
    },
    years: 16,
    langs: "தமிழ் · English",
    initials: "RJ",
    hue: "from-gold-400 to-gold-600",
  },
  {
    id: "fernando",
    name: "Dr. Nimali Fernando",
    role: {
      en: "Orthodontics & Clear Aligners",
      si: "දන්ත සැකසුම් සහ පෙළගැසීම් විශේෂඥ",
      ta: "ஆர்த்தோடான்டிக்ஸ் & அலைனர் நிபுணர்",
    },
    years: 11,
    langs: "සිංහල · தமிழ் · English",
    initials: "NF",
    hue: "from-ink-500 to-ink-700",
  },
];

export interface Review {
  name: string;
  treatment: Tri;
  quote: Tri;
  date: string;
  initials: string;
  hue: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Chamari Wickramasinghe",
    treatment: { en: "Porcelain Veneers", si: "පෝසිලේන් වෙනියර්", ta: "பீங்கான் வெனியர்கள்" },
    quote: {
      en: "I flew in from Melbourne for veneers and stayed for the care. Dr. Perera showed me my new smile digitally before touching a single tooth. Absolutely flawless.",
      si: "මම වෙනියර් සඳහා මෙල්බර්න් සිට පැමිණියෙමි. ඩොක්ටර් පෙරේරා එක් දතක්වත් ස්පර්ශ කිරීමට පෙර ඩිජිටල් ලෙස මගේ නව සිනහව පෙන්වූවා.",
      ta: "வெனியர்களுக்காக மெல்போர்னிலிருந்து வந்தேன். டாக்டர் பெரேரா ஒரு பல்லைத் தொடும் முன்பே என் புதிய புன்னகையை டிஜிட்டலாக காட்டினார்.",
    },
    date: "2 weeks ago",
    initials: "CW",
    hue: "bg-mint-600",
  },
  {
    name: "Aravind Kumar",
    treatment: { en: "Full-Arch Implants", si: "සම්පූර්ණ පේළි ඉම්ප්ලාන්ට්", ta: "முழு வளைவு இம்ப்ளான்ட்கள்" },
    quote: {
      en: "Six implants, zero pain — I genuinely didn't believe the laser claim until I sat in that chair. The 3D scan planning felt like science fiction.",
      si: "ඉම්ප්ලාන්ට් හයක්, වේදනාවක් නැහැ. ලේසර් ප්‍රතිකාරය ගැන මම ඇත්තටම විශ්වාස කළේ නැහැ. 3D සැලසුම විද්‍යා ප්‍රබන්ධයක් වගේ.",
      ta: "ஆறு இம்ப்ளான்ட்கள், வலி இல்லை — லேசர் கூற்றை அந்த நாற்காலியில் அமரும் வரை நம்பவில்லை. 3D திட்டமிடல் அறிவியல் புனைகதை போல.",
    },
    date: "1 month ago",
    initials: "AK",
    hue: "bg-gold-600",
  },
  {
    name: "Dilini Rathnayake",
    treatment: { en: "Invisible Aligners", si: "නොපෙනෙන පෙළගැසීම්", ta: "கண்ணுக்குத்தெரியாத அலைனர்கள்" },
    quote: {
      en: "Nine months of aligners monitored over video calls while I worked in Dubai. My teeth are straighter than my friends who did braces for two years.",
      si: "මම ඩුබායිහි සිටින අතරතුර වීඩියෝ ඇමතුම් හරහා නිරීක්ෂණය කළ මාස නවයක පෙළගැසීම්. මගේ දත් දැන් වසර දෙකක් බ්‍රේස් පැළඳි මිතුරන්ටත් වඩා කෙලින්.",
      ta: "துபாயில் வேலை செய்யும்போது வீடியோ அழைப்புகள் மூலம் கண்காணிக்கப்பட்ட ஒன்பது மாத அலைனர்கள். என் பற்கள் இரண்டு ஆண்டு பிரேஸ்களை விட நேராக உள்ளன.",
    },
    date: "3 weeks ago",
    initials: "DR",
    hue: "bg-ink-600",
  },
  {
    name: "Sanath & Family",
    treatment: { en: "Pediatric Care", si: "ළමා සත්කාර", ta: "குழந்தை பராமரிப்பு" },
    quote: {
      en: "Our six-year-old asks to visit the dentist. That sentence alone should tell you everything about this team's patience and warmth.",
      si: "අපේ හැවිරිදි දරුවා දන්ත වෛද්‍යවරයා ළඟට යන්න ඉල්ලනවා. ඒ වාක්‍යයම මේ කණ්ඩායමේ ඉවසීම සහ උණුසුම ගැන සියල්ල කියනවා.",
      ta: "எங்கள் ஆறு வயது குழந்தை பல் மருத்துவரிடம் செல்ல கேட்கிறது. அந்த வார்த்தையே இந்த குழுவின் பொறுமையை சொல்கிறது.",
    },
    date: "2 months ago",
    initials: "SF",
    hue: "bg-mint-700",
  },
  {
    name: "Fathima Rizna",
    treatment: { en: "Laser Whitening", si: "ලේසර් සුදුකිරීම", ta: "லேசர் வெண்மையாக்கல்" },
    quote: {
      en: "Eight shades whiter in one sitting before my wedding. The clinic itself feels like a five-star lounge — tea, orchids and zero clinical smell.",
      si: "මගේ මංගල්‍යයට පෙර එක් වරකින් ස්ථර අටකින් සුදු වුණා. සායනය තරු පහේ ලවුන්ජ් එකක් වගේ — තේ, ඕකිඩ් සහ වෛද්‍ය ගඳක් නැහැ.",
      ta: "என் திருமணத்திற்கு முன் ஒரே அமர்வில் எட்டு நிழல்கள் வெண்மை. மருத்துவமனையே ஐந்து நட்சத்திர லவுஞ்ஜ் போல — தேநீர், ஆர்க்கிட், மருத்துவ வாசனை இல்லை.",
    },
    date: "1 week ago",
    initials: "FR",
    hue: "bg-gold-500",
  },
  {
    name: "Marcus Tan",
    treatment: { en: "Smile Design", si: "සිනහව නිර්මාණය", ta: "புன்னகை வடிவமைப்பு" },
    quote: {
      en: "As a dental tourism patient from Singapore, I compared five countries. Colombo won on technology, honesty of planning and price — by a mile.",
      si: "සිංගප්පූරුවෙන් පැමිණි දන්ත සංචාරක රෝගියෙක් ලෙස රටවල් පහක් සංසන්දනය කළා. තාක්ෂණය, සැලසුම් අවංකභාවය සහ මිල ගණන් අතින් කොළඹ දිනුවා.",
      ta: "சிங்கப்பூரிலிருந்து வந்த பல் சுற்றுலா நோயாளியாக ஐந்து நாடுகளை ஒப்பிட்டேன். தொழில்நுட்பம், நேர்மை மற்றும் விலையில் கொழும்பு வென்றது.",
    },
    date: "3 months ago",
    initials: "MT",
    hue: "bg-ink-500",
  },
];

export const CLINIC_STATS: { title: Tri; desc: Tri }[] = [
  {
    title: { en: "3D CBCT Scanning", si: "3D CBCT ස්කෑන්", ta: "3D CBCT ஸ்கேன்" },
    desc: {
      en: "Implant planning measured in microns",
      si: "මයික්‍රෝන වලින් මනින ඉම්ප්ලාන්ට් සැලසුම්",
      ta: "மைக்ரான்களில் அளவிடும் இம்ப்ளான்ட் திட்டம்",
    },
  },
  {
    title: { en: "Soft-Tissue Laser", si: "මෘදු පටක ලේසර්", ta: "மென் திசு லேசர்" },
    desc: {
      en: "Painless, suture-free treatments",
      si: "වේදනා රහිත, මැහුම් රහිත ප්‍රතිකාර",
      ta: "வலியற்ற, தையல் இல்லாத சிகிச்சை",
    },
  },
  {
    title: { en: "ISO-Grade Sterilisation", si: "ISO ප්‍රමිති විෂබීජහරණය", ta: "ISO தர கிருமிநீக்கம்" },
    desc: {
      en: "Hospital-level infection control",
      si: "රෝහල් මට්ටමේ ආසාදන පාලනය",
      ta: "மருத்துவமனை நிலை தொற்று கட்டுப்பாடு",
    },
  },
  {
    title: { en: "Digital Smile Studio", si: "ඩිජිටල් සිනහව ස්ටුඩියෝ", ta: "டிஜிட்டல் புன்னகை ஸ்டுடியோ" },
    desc: {
      en: "Preview your smile before treatment",
      si: "ප්‍රතිකාරයට පෙර ඔබේ සිනහව නරඹන්න",
      ta: "சிகிச்சைக்கு முன் உங்கள் புன்னகையை பார்க்கவும்",
    },
  },
];

export const TIME_SLOTS = [
  "09:00", "09:45", "10:30", "11:15", "12:00",
  "14:00", "14:45", "15:30", "16:15", "17:00",
];

export const PHONE_DISPLAY = "+94 77 123 4567";
export const WA_NUMBER = "94771234567";
export const EMAIL = "care@srilankadentals.lk";

/** Deterministic pseudo-random slot availability. */
export function isSlotTaken(dateISO: string, slot: string): boolean {
  let h = 0;
  const s = dateISO + slot;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 4 === 0;
}
