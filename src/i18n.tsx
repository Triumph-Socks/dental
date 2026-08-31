import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "si" | "ta";

/** A string available in all three languages (used by data-driven content). */
export interface Tri {
  en: string;
  si: string;
  ta: string;
}

const en = {
  "nav.services": "Services",
  "nav.transform": "Transformations",
  "nav.clinic": "The Clinic",
  "nav.reviews": "Reviews",
  "nav.contact": "Contact",
  "nav.book": "Book a Visit",

  "hero.eyebrow": "Colombo 07 · Cosmetic & Surgical Dentistry",
  "hero.t1": "The science of a",
  "hero.t2": "radiant smile.",
  "hero.sub":
    "Sri Lanka Dentals blends Swiss-grade precision with island warmth — porcelain veneers, 3D-guided implants and painless laser care in the heart of Colombo.",
  "hero.cta2": "See Transformations",
  "hero.stat1": "12,400+ smiles transformed",
  "hero.stat2": "5.0 Google rating",
  "hero.stat3": "16 years of surgical excellence",
  "hero.cue": "Scroll to explore",
  "hero.anatomy": "Tap a point to explore tooth anatomy",
  "hero.reset": "Reset view",
  "layer.enamel": "Enamel",
  "layer.dentin": "Dentin",
  "layer.pulp": "Pulp",
  "layer.root": "Root",

  "mq.1": "Porcelain Veneers",
  "mq.2": "Dental Implants",
  "mq.3": "Invisible Aligners",
  "mq.4": "Laser Whitening",
  "mq.5": "Smile Design",
  "mq.6": "Pediatric Care",

  "srv.eyebrow": "What we do",
  "srv.title": "Five disciplines, one obsession — your smile.",
  "srv.sub":
    "Every treatment is planned digitally, executed under magnification and finished to international aesthetic standards.",
  "srv.cta": "Book this treatment",

  "tr.eyebrow": "Before & After",
  "tr.title": "Drag the line. Meet the new smile.",
  "tr.sub": "Real treatment plans from our Colombo clinic — drag the handle to compare.",
  "tr.before": "Before",
  "tr.after": "After",
  "tr.drag": "Drag to transform",
  "tr.time": "Treatment time",
  "tr.shade": "Result",
  "tr.problem": "Starting point",

  "cl.eyebrow": "The Clinic",
  "cl.title": "Island warmth, international standards.",
  "cl.sub":
    "Our Flower Road studio in Colombo 07 pairs hospital-grade sterilisation with the calm of a boutique spa — CBCT-guided surgery, soft-tissue lasers and a team that greets you by name.",
  "cl.tour": "Start 360° Virtual Tour",
  "cl.dragPan": "Drag to look around",
  "cl.badge": "Colombo 07 · Flower Road",

  "rv.eyebrow": "Patient Stories",
  "rv.title": "Rated 5.0 by the smiles we made.",
  "rv.sub": "Unedited words from patients across Sri Lanka and the world.",
  "rv.based": "Based on 486 verified Google reviews",
  "rv.verified": "Verified patient",
  "rv.overall": "Overall rating",

  "bk.title": "Book your visit",
  "bk.sub": "Four quick steps — confirmed on WhatsApp in minutes.",
  "bk.step1": "Service",
  "bk.step2": "Specialist",
  "bk.step3": "Date & Time",
  "bk.step4": "Your Details",
  "bk.anyDoc": "First available specialist",
  "bk.name": "Full name",
  "bk.phone": "WhatsApp / Phone",
  "bk.email": "Email",
  "bk.notes": "Notes (optional)",
  "bk.next": "Next",
  "bk.back": "Back",
  "bk.confirm": "Confirm Booking",
  "bk.tz": "All times shown in Sri Lanka Standard Time (GMT+5:30)",
  "bk.colomboNow": "Colombo time now",
  "bk.success": "You're almost smiling already.",
  "bk.successSub": "Tap below to send your booking — our care team confirms within 15 minutes, 9am–6pm SL time.",
  "bk.ref": "Booking reference",
  "bk.wa": "Send via WhatsApp",
  "bk.mail": "Send via Email",
  "bk.done": "Done",
  "bk.pickSlot": "Pick a date and a time slot",
  "bk.slotsTaken": "Taken slots are dimmed",

  "cta.title": "Your new smile begins with one visit.",
  "cta.sub": "Complimentary smile consultation with digital imaging — this month only.",
  "cta.btn": "Reserve My Consultation",

  "ft.tag":
    "Cosmetic & surgical dentistry in the heart of Colombo — where precision meets island hospitality.",
  "ft.quick": "Explore",
  "ft.contact": "Contact",
  "ft.hours": "Opening Hours",
  "ft.h1": "Mon – Sat · 9:00 – 18:00 (SL time)",
  "ft.h2": "Sunday · Emergency only",
  "ft.rights": "All rights reserved.",
  "ft.addr": "42 Flower Road, Colombo 07, Sri Lanka",
  "ft.made": "Crafted in Colombo",
};

const si: typeof en = {
  "nav.services": "සේවාවන්",
  "nav.transform": "පරිවර්තන",
  "nav.clinic": "සායනය",
  "nav.reviews": "අත්දැකීම්",
  "nav.contact": "සම්බන්ධ වන්න",
  "nav.book": "වේලාවක් වෙන්කරගන්න",

  "hero.eyebrow": "කොළඹ 07 · සෞන්දර්ය හා ශල්‍ය දන්ත වෛද්‍ය විද්‍යාව",
  "hero.t1": "දීප්තිමත් සිනහවක",
  "hero.t2": "විද්‍යාව.",
  "hero.sub":
    "ශ්‍රී ලංකා ඩෙන්ටල්ස් ජාත්‍යන්තර නිරවද්‍යතාවය ලාංකික උණුසුම සමඟ මුසු කරයි — වෙනියර්, 3D ඉම්ප්ලාන්ට් සහ වේදනා රහිත ලේසර් ප්‍රතිකාර කොළඹ මැද.",
  "hero.cta2": "පරිවර්තන බලන්න",
  "hero.stat1": "සිනහවන් 12,400+ක්",
  "hero.stat2": "Google ශ්‍රේණිගත 5.0",
  "hero.stat3": "වසර 16ක ශල්‍ය විශිෂ්ටතාව",
  "hero.cue": "පහළට යන්න",
  "hero.anatomy": "දත් ව්‍යුහය ගවේෂණයට ලක්ෂ්‍යයක් තට්ටු කරන්න",
  "hero.reset": "යළි පිහිටුවන්න",
  "layer.enamel": "එනමෙල්",
  "layer.dentin": "ඩෙන්ටින්",
  "layer.pulp": "පල්පය",
  "layer.root": "මුල",

  "mq.1": "පෝසිලේන් වෙනියර්",
  "mq.2": "දන්ත ඉම්ප්ලාන්ට්",
  "mq.3": "නොපෙනෙන පෙළගැසීම්",
  "mq.4": "ලේසර් සුදුකිරීම",
  "mq.5": "සිනහව නිර්මාණය",
  "mq.6": "ළමා සත්කාර",

  "srv.eyebrow": "අපි කරන දේ",
  "srv.title": "විෂයයන් පහක්, එකම උනන්දුවක් — ඔබේ සිනහව.",
  "srv.sub": "සෑම ප්‍රතිකාරයක්ම ඩිජිටල් ලෙස සැලසුම් කර ජාත්‍යන්තර සෞන්දර්ය ප්‍රමිතීන්ට අනුව නිම කෙරේ.",
  "srv.cta": "මෙම ප්‍රතිකාරය වෙන්කරගන්න",

  "tr.eyebrow": "පෙර සහ පසු",
  "tr.title": "රේඛාව අදින්න. නව සිනහව හමුවන්න.",
  "tr.sub": "අපගේ කොළඹ සායනයේ සැබෑ ප්‍රතිකාර — සංසන්දනයට අදින්න.",
  "tr.before": "පෙර",
  "tr.after": "පසු",
  "tr.drag": "පරිවර්තනයට අදින්න",
  "tr.time": "ප්‍රතිකාර කාලය",
  "tr.shade": "ප්‍රතිඵලය",
  "tr.problem": "ආරම්භක තත්ත්වය",

  "cl.eyebrow": "සායනය",
  "cl.title": "ලාංකික උණුසුම, ජාත්‍යන්තර ප්‍රමිතීන්.",
  "cl.sub":
    "කොළඹ 07 ෆ්ලවර් රෝඩ් සායනය රෝහල් ප්‍රමිතියේ විෂබීජහරණය සමඟ සුවපහසු අත්දැකීමක් ලබා දේ — CBCT මගින් මෙහෙයවෙන ශල්‍ය, ලේසර් සහ ඔබේ නමින් පිළිගන්නා කණ්ඩායමක්.",
  "cl.tour": "360° අතථ්‍ය සංචාරය අරඹන්න",
  "cl.dragPan": "අවට බැලීමට අදින්න",
  "cl.badge": "කොළඹ 07 · ෆ්ලවර් රෝඩ්",

  "rv.eyebrow": "රෝගීන්ගේ කථා",
  "rv.title": "අප නිර්මාණය කළ සිනහවන්ගෙන් 5.0ක්.",
  "rv.sub": "ශ්‍රී ලංකාව පුරා සහ ලොව සිටින රෝගීන්ගේ සැබෑ වචන.",
  "rv.based": "සත්‍යාපිත Google සමාලෝචන 486ක පදනමින්",
  "rv.verified": "සත්‍යාපිත රෝගියෙක්",
  "rv.overall": "සමස්ත ශ්‍රේණිගතය",

  "bk.title": "ඔබේ හමුව වෙන්කරගන්න",
  "bk.sub": "පියවර හතරක් — විනාඩි කිහිපයකින් WhatsApp හරහා තහවුරු.",
  "bk.step1": "සේවාව",
  "bk.step2": "විශේෂඥ",
  "bk.step3": "දිනය සහ වේලාව",
  "bk.step4": "ඔබේ විස්තර",
  "bk.anyDoc": "පළමු ලැබෙන විශේෂඥ",
  "bk.name": "සම්පූර්ණ නම",
  "bk.phone": "WhatsApp / දුරකථන",
  "bk.email": "ඊමේල්",
  "bk.notes": "සටහන් (විකල්පීය)",
  "bk.next": "ඉදිරියට",
  "bk.back": "ආපසු",
  "bk.confirm": "වෙන්කිරීම තහවුරු කරන්න",
  "bk.tz": "සියලු වේලා ශ්‍රී ලංකා සම්මත වේලාවෙන් (GMT+5:30)",
  "bk.colomboNow": "දැන් කොළඹ වේලාව",
  "bk.success": "ඔබ දැනටමත් සිනාසෙනවා වගේ.",
  "bk.successSub": "ඔබේ වෙන්කිරීම යැවීමට පහත තට්ටු කරන්න — අපගේ කණ්ඩායම විනාඩි 15කදී තහවුරු කරයි.",
  "bk.ref": "වෙන්කිරීමේ යොමුව",
  "bk.wa": "WhatsApp හරහා යවන්න",
  "bk.mail": "ඊමේල් හරහා යවන්න",
  "bk.done": "අවසන්",
  "bk.pickSlot": "දිනයක් සහ වේලාවක් තෝරන්න",
  "bk.slotsTaken": "වෙන් වූ වේලා අඳුරු කර ඇත",

  "cta.title": "ඔබේ නව සිනහව ඇරඹෙන්නේ එක් හමුවකින්.",
  "cta.sub": "ඩිජිටල් ප්‍රතිබිම්බ සමඟ නොමිලේ සිනහව උපදේශනයක් — මෙම මාසයේ පමණි.",
  "cta.btn": "මගේ උපදේශනය වෙන්කරගන්න",

  "ft.tag": "කොළඹ මැද සෞන්දර්ය හා ශල්‍ය දන්ත වෛද්‍ය විද්‍යාව — නිරවද්‍යතාවය ලාංකික ආතිථ්‍යය සමඟ.",
  "ft.quick": "ගවේෂණය",
  "ft.contact": "සම්බන්ධතා",
  "ft.hours": "විවෘත වේලා",
  "ft.h1": "සඳු – සෙන · 9:00 – 18:00",
  "ft.h2": "ඉරිදා · හදිසි පමණි",
  "ft.rights": "සියලු හිමිකම් ඇවිරිණි.",
  "ft.addr": "42 ෆ්ලවර් රෝඩ්, කොළඹ 07",
  "ft.made": "කොළඹ නිර්මාණය කළා",
};

const ta: typeof en = {
  "nav.services": "சேவைகள்",
  "nav.transform": "மாற்றங்கள்",
  "nav.clinic": "மருத்துவமனை",
  "nav.reviews": "விமர்சனங்கள்",
  "nav.contact": "தொடர்பு",
  "nav.book": "சந்திப்பைப் பதிவு செய்ய",

  "hero.eyebrow": "கொழும்பு 07 · அழகுசார் & அறுவை பல் மருத்துவம்",
  "hero.t1": "ஒளிரும் புன்னகையின்",
  "hero.t2": "அறிவியல்.",
  "hero.sub":
    "ஸ்ரீ லங்கா டெண்டல்ஸ் சர்வதேச துல்லியத்துடன் இலங்கையின் வெப்பமான வரவேற்பை இணைக்கிறது — வெனியர்கள், 3D இம்ப்ளான்ட்கள் மற்றும் வலியற்ற லேசர் சிகிச்சை கொழும்பின் மையத்தில்.",
  "hero.cta2": "மாற்றங்களைப் பாருங்கள்",
  "hero.stat1": "12,400+ புன்னகைகள்",
  "hero.stat2": "5.0 Google மதிப்பீடு",
  "hero.stat3": "16 ஆண்டுகள் அறுவை சிறப்பு",
  "hero.cue": "கீழே உருட்டவும்",
  "hero.anatomy": "பல் அமைப்பை ஆராய ஒரு புள்ளியைத் தட்டவும்",
  "hero.reset": "மீட்டமைக்க",
  "layer.enamel": "எனாமல்",
  "layer.dentin": "டென்டின்",
  "layer.pulp": "பல்ப்",
  "layer.root": "வேர்",

  "mq.1": "பீங்கான் வெனியர்கள்",
  "mq.2": "பல் இம்ப்ளான்ட்கள்",
  "mq.3": "கண்ணுக்குத்தெரியாத அலைனர்கள்",
  "mq.4": "லேசர் வெண்மையாக்கல்",
  "mq.5": "புன்னகை வடிவமைப்பு",
  "mq.6": "குழந்தை பராமரிப்பு",

  "srv.eyebrow": "நாங்கள் செய்வது",
  "srv.title": "ஐந்து துறைகள், ஒரே ஆர்வம் — உங்கள் புன்னகை.",
  "srv.sub": "ஒவ்வொரு சிகிச்சையும் டிஜிட்டல் முறையில் திட்டமிடப்பட்டு சர்வதேச அழகியல் தரத்தில் முடிக்கப்படுகிறது.",
  "srv.cta": "இந்த சிகிச்சையை முன்பதிவு செய்ய",

  "tr.eyebrow": "முன் & பின்",
  "tr.title": "கோட்டை இழுங்கள். புதிய புன்னகையை சந்தியுங்கள்.",
  "tr.sub": "எங்கள் கொழும்பு மருத்துவமனையின் உண்மையான சிகிச்சைகள் — ஒப்பிட இழுக்கவும்.",
  "tr.before": "முன்",
  "tr.after": "பின்",
  "tr.drag": "மாற்ற இழுக்கவும்",
  "tr.time": "சிகிச்சை காலம்",
  "tr.shade": "முடிவு",
  "tr.problem": "தொடக்க நிலை",

  "cl.eyebrow": "மருத்துவமனை",
  "cl.title": "இலங்கையின் வெப்பம், சர்வதேச தரம்.",
  "cl.sub":
    "கொழும்பு 07 ஃப்ளவர் ரோடு மையம் மருத்துவமனை தர கிருமிநீக்கத்துடன் வசதியான அனுபவத்தை அளிக்கிறது — CBCT வழிகாட்டும் அறுவை, லேசர் சிகிச்சை மற்றும் உங்கள் பெயரில் வரவேற்கும் குழு.",
  "cl.tour": "360° மெய்நிகர் சுற்றுப்பயணம்",
  "cl.dragPan": "சுற்றி பார்க்க இழுக்கவும்",
  "cl.badge": "கொழும்பு 07 · ஃப்ளவர் ரோடு",

  "rv.eyebrow": "நோயாளி கதைகள்",
  "rv.title": "நாங்கள் உருவாக்கிய புன்னகைகளால் 5.0.",
  "rv.sub": "இலங்கை முழுவதும் உலகெங்கும் உள்ள நோயாளிகளின் உண்மையான வார்த்தைகள்.",
  "rv.based": "486 சரிபார்க்கப்பட்ட Google மதிப்புரைகளின் அடிப்படையில்",
  "rv.verified": "சரிபார்க்கப்பட்ட நோயாளி",
  "rv.overall": "ஒட்டுமொத்த மதிப்பீடு",

  "bk.title": "உங்கள் வருகையை முன்பதிவு செய்யவும்",
  "bk.sub": "நான்கு எளிய படிகள் — நிமிடங்களில் WhatsApp இல் உறுதி.",
  "bk.step1": "சிகிச்சை",
  "bk.step2": "மருத்துவர்",
  "bk.step3": "தேதி & நேரம்",
  "bk.step4": "உங்கள் விவரங்கள்",
  "bk.anyDoc": "முதல் கிடைக்கும் மருத்துவர்",
  "bk.name": "முழு பெயர்",
  "bk.phone": "WhatsApp / தொலைபேசி",
  "bk.email": "மின்னஞ்சல்",
  "bk.notes": "குறிப்புகள் (விருப்பம்)",
  "bk.next": "அடுத்து",
  "bk.back": "பின்",
  "bk.confirm": "முன்பதிவை உறுதிசெய்யவும்",
  "bk.tz": "அனைத்து நேரங்களும் இலங்கை நேரத்தில் (GMT+5:30)",
  "bk.colomboNow": "இப்போது கொழும்பு நேரம்",
  "bk.success": "நீங்கள் ஏற்கனவே புன்னகைக்கிறீர்கள்.",
  "bk.successSub": "உங்கள் முன்பதிவை அனுப்ப கீழே தட்டவும் — எங்கள் குழு 15 நிமிடங்களில் உறுதிப்படுத்தும்.",
  "bk.ref": "முன்பதிவு குறியீடு",
  "bk.wa": "WhatsApp வழியாக அனுப்ப",
  "bk.mail": "மின்னஞ்சல் வழியாக அனுப்ப",
  "bk.done": "முடிந்தது",
  "bk.pickSlot": "தேதி மற்றும் நேரத்தைத் தேர்வு செய்யவும்",
  "bk.slotsTaken": "பதிவான நேரங்கள் மங்கலாக உள்ளன",

  "cta.title": "உங்கள் புதிய புன்னகை ஒரே வருகையில் தொடங்குகிறது.",
  "cta.sub": "டிஜிட்டல் இமேஜிங் உடன் இலவச புன்னகை ஆலோசனை — இந்த மாதம் மட்டும்.",
  "cta.btn": "என் ஆலோசனையை முன்பதிவு செய்ய",

  "ft.tag": "கொழும்பின் மையத்தில் அழகுசார் & அறுவை பல் மருத்துவம் — துல்லியமும் இலங்கை விருந்தோம்பலும்.",
  "ft.quick": "ஆராய",
  "ft.contact": "தொடர்பு",
  "ft.hours": "திறந்த நேரம்",
  "ft.h1": "திங்கள் – சனி · 9:00 – 18:00",
  "ft.h2": "ஞாயிறு · அவசரம் மட்டும்",
  "ft.rights": "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  "ft.addr": "42 ஃப்ளவர் ரோடு, கொழும்பு 07",
  "ft.made": "கொழும்பில் உருவாக்கப்பட்டது",
};

export type DictKey = keyof typeof en;

const dicts: Record<Lang, Record<DictKey, string>> = { en, si, ta };

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: DictKey) => string;
  L: (tri: Tri) => string;
  locale: string;
}

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const t = useCallback((key: DictKey) => dicts[lang][key] ?? en[key], [lang]);
  const L = useCallback((tri: Tri) => tri[lang] || tri.en, [lang]);
  const locale = lang === "en" ? "en-GB" : lang === "si" ? "si-LK" : "ta-LK";

  const value = useMemo(
    () => ({ lang, setLang, t, L, locale }),
    [lang, t, L, locale]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}

export const LANG_LABELS: Record<Lang, string> = {
  en: "EN",
  si: "සිං",
  ta: "தமிழ்",
};
