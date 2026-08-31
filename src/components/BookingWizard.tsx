import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Mail, Siren, X } from "lucide-react";
import { useLang } from "../i18n";
import type { Tri } from "../i18n";
import { lenisRef, useColomboTime } from "../lib/motion";
import { DOCTORS, EMAIL, TIME_SLOTS, WA_NUMBER, isSlotTaken } from "../data";
import type { BookingServiceId } from "./Services3DGrid";

const BOOK_SERVICES: { id: BookingServiceId; name: Tri; icon: JSX.Element }[] = [
  {
    id: "implants",
    name: { en: "Dental Implants", si: "දන්ත ඉම්ප්ලාන්ට්", ta: "பல் இம்ப்ளான்ட்கள்" },
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 6h18l-2 7H17z" /><path d="M18 13h12l-1.4 22c-.2 3-2 6-4.6 6s-4.4-3-4.6-6z" /><path d="M17.4 19h13.2M18.2 25h11.6M19 31h10" />
      </svg>
    ),
  },
  {
    id: "whitening",
    name: { en: "Laser Whitening", si: "ලේසර් සුදුකිරීම", ta: "லேசர் வெண்மையாக்கல்" },
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c-3.4 0-4.8 1.8-7.5 1.8-1.9 0-3.6-1.5-5.4.2-2.3 2.2-1.4 6.7.3 10.8 1.5 3.7 2.5 8.5 3.8 12.6.6 1.8 3 1.9 3.7.1 1.1-2.9 2-6.5 5.1-6.5s4 3.6 5.1 6.5c.7 1.8 3.1 1.7 3.7-.1 1.3-4 2.3-8.9 3.8-12.6.6-1.4 1-2.9 1.1-4.3" />
        <path d="M33 4l-6 10h6l-4 9 10-12h-6l4-7z" fill="currentColor" stroke="none" opacity="0.9" />
      </svg>
    ),
  },
  {
    id: "general",
    name: { en: "General & Cosmetic", si: "සාමාන්‍ය හා සෞන්දර්ය", ta: "பொது & அழகுசார்" },
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 6c-4.4 0-6.2 2.3-9.7 2.3-2.4 0-4.6-1.9-6.9.2-3 2.8-1.8 8.6.4 13.9 1.9 4.7 3.2 10.9 4.9 16.1.7 2.3 3.9 2.5 4.8.2 1.4-3.7 2.6-8.4 6.5-8.4s5.1 4.7 6.5 8.4c.9 2.3 4.1 2.1 4.8-.2 1.7-5.2 3-11.4 4.9-16.1 2.2-5.3 3.4-11.1.4-13.9-2.3-2.1-4.5-.2-6.9-.2C30.2 8.3 28.4 6 24 6z" />
      </svg>
    ),
  },
  {
    id: "emergency",
    name: { en: "Emergency Care", si: "හදිසි ප්‍රතිකාර", ta: "அவசர சிகிச்சை" },
    icon: <Siren className="h-7 w-7" />,
  },
];

const inputCls =
  "w-full rounded-xl border border-ink-800/15 bg-sand-50 px-4 py-3.5 text-sm font-semibold text-ink-900 placeholder:text-ink-700/35 outline-none transition-all focus:border-mint-600 focus:ring-4 focus:ring-mint-600/12";

function genRef() {
  return "SLD-" + Math.random().toString(36).slice(2, 6).toUpperCase();
}

export default function BookingWizard({
  open,
  onClose,
  initialService,
}: {
  open: boolean;
  onClose: () => void;
  initialService: BookingServiceId | null;
}) {
  const { t, L, locale } = useLang();
  const colomboNow = useColomboTime();

  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [serviceId, setServiceId] = useState<BookingServiceId | null>(null);
  const [doctorId, setDoctorId] = useState<string>("");
  const [dateISO, setDateISO] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [tried, setTried] = useState(false);
  const [ref, setRef] = useState("");

  useEffect(() => {
    if (open) {
      setStep(0);
      setDone(false);
      setServiceId(initialService);
      setDoctorId("");
      setDateISO("");
      setSlot("");
      setForm({ name: "", phone: "", email: "", notes: "" });
      setTried(false);
      setRef("");
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
    }
    return () => {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [open, initialService]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const days = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const out: { iso: string; wd: string; day: number }[] = [];
    const d = new Date();
    for (let i = 1; i <= 18 && out.length < 12; i++) {
      const dd = new Date(d);
      dd.setDate(d.getDate() + i);
      if (dd.getDay() === 0) continue; // closed Sundays
      out.push({
        iso: `${dd.getFullYear()}-${String(dd.getMonth() + 1).padStart(2, "0")}-${String(dd.getDate()).padStart(2, "0")}`,
        wd: fmt.format(dd),
        day: dd.getDate(),
      });
    }
    return out;
  }, [locale, open]);

  const service = BOOK_SERVICES.find((s) => s.id === serviceId) ?? null;
  const doctor = DOCTORS.find((d) => d.id === doctorId) ?? null;

  const stepValid = [
    !!serviceId,
    true,
    !!dateISO && !!slot,
    form.name.trim().length > 1 && form.phone.trim().length > 6 && (!form.email || /.+@.+\..+/.test(form.email)),
  ][step];

  const next = () => {
    setTried(true);
    if (!stepValid) return;
    setTried(false);
    if (step < 3) {
      setStep(step + 1);
    } else {
      setRef(genRef());
      setDone(true);
    }
  };

  const message = [
    "Hello Sri Lanka Dentals! I'd like to book:",
    `Ref: ${ref}`,
    `Service: ${service?.name.en ?? ""}`,
    `Specialist: ${doctor ? doctor.name : "First available"}`,
    `Date: ${dateISO}`,
    `Time: ${slot} (SL time, GMT+5:30)`,
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email ? `Email: ${form.email}` : "",
    form.notes ? `Notes: ${form.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const stepLabels = [t("bk.step1"), t("bk.step2"), t("bk.step3"), t("bk.step4")];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[75] grid place-items-center overflow-y-auto bg-ink-950/90 p-3 backdrop-blur-md md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.93, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-[28px] bg-diamond text-ink-900 shadow-lift"
          >
            {/* header */}
            <div className="relative bg-ink-900 px-6 py-5 text-diamond md:px-8">
              <div className="pointer-events-none absolute -right-8 -top-14 h-40 w-40 rounded-full bg-mint-500/20 blur-3xl" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold italic">{t("bk.title")}</h3>
                  <p className="mt-1 text-[12px] font-semibold text-diamond/55">{t("bk.sub")}</p>
                </div>
                <button
                  onClick={onClose}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-diamond/15 text-diamond/70 transition-colors hover:border-mint-400/50 hover:text-mint-300"
                  aria-label="Close booking"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* step progress */}
              {!done && (
                <div className="mt-5 flex items-center gap-2">
                  {stepLabels.map((label, i) => (
                    <div key={i} className="flex flex-1 items-center gap-2">
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-extrabold transition-all duration-300 ${
                          i < step
                            ? "bg-mint-500 text-ink-950"
                            : i === step
                              ? "bg-diamond text-ink-900 shadow-[0_0_0_4px_rgba(16,185,129,0.35)]"
                              : "bg-diamond/12 text-diamond/45"
                        }`}
                      >
                        {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                      </span>
                      <span className={`hidden text-[11px] font-bold sm:block ${i === step ? "text-diamond" : "text-diamond/40"}`}>{label}</span>
                      {i < 3 && <span className={`h-px flex-1 ${i < step ? "bg-mint-500" : "bg-diamond/12"}`} />}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* body */}
            <div className="max-h-[62svh] overflow-y-auto px-6 py-6 md:px-8">
              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="py-4 text-center">
                    <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint-600/12">
                      <svg viewBox="0 0 48 48" className="h-11 w-11 fill-none stroke-mint-600" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 25l10 10 18-20" className="anim-check" />
                      </svg>
                    </span>
                    <h4 className="font-display mt-5 text-2xl font-semibold italic">{t("bk.success")}</h4>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-700/70">{t("bk.successSub")}</p>

                    <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink-800/15 bg-sand-50 px-5 py-2.5 text-sm font-extrabold tracking-wider">
                      {t("bk.ref")}: <span className="text-mint-700">{ref}</span>
                    </p>

                    <div className="mx-auto mt-6 max-w-sm space-y-2.5 rounded-2xl border border-ink-800/10 bg-sand-50 p-4 text-left text-[13px] font-semibold text-ink-800">
                      <p className="flex justify-between gap-4"><span className="text-ink-700/55">{t("bk.step1")}</span>{service ? L(service.name) : ""}</p>
                      <p className="flex justify-between gap-4"><span className="text-ink-700/55">{t("bk.step2")}</span>{doctor ? doctor.name : t("bk.anyDoc")}</p>
                      <p className="flex justify-between gap-4"><span className="text-ink-700/55">{t("bk.step3")}</span>{dateISO} · {slot}</p>
                    </div>

                    <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                      <a
                        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-6 py-3.5 text-sm font-extrabold text-diamond transition-all hover:-translate-y-0.5 hover:bg-[#0f7a41]"
                      >
                        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 3 4.7 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z" /></svg>
                        {t("bk.wa")}
                      </a>
                      <a
                        href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Booking ${ref} — Sri Lanka Dentals`)}&body=${encodeURIComponent(message)}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-800/20 px-6 py-3.5 text-sm font-extrabold text-ink-800 transition-all hover:border-mint-700 hover:text-mint-700"
                      >
                        <Mail className="h-4 w-4" /> {t("bk.mail")}
                      </a>
                      <button
                        onClick={onClose}
                        className="rounded-full bg-ink-900 px-6 py-3.5 text-sm font-extrabold text-diamond transition-colors hover:bg-ink-800"
                      >
                        {t("bk.done")}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 44 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -44 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* STEP 1 — service */}
                    {step === 0 && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {BOOK_SERVICES.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => setServiceId(s.id)}
                            className={`group flex items-center gap-4 rounded-2xl border-2 p-4.5 text-left transition-all duration-300 ${
                              serviceId === s.id
                                ? "border-mint-600 bg-mint-600/8 shadow-[0_0_0_4px_rgba(5,150,105,0.12)]"
                                : "border-ink-800/10 bg-sand-50 hover:border-ink-800/30"
                            }`}
                          >
                            <span className={`${serviceId === s.id ? "text-mint-700" : "text-ink-600"}`}>{s.icon}</span>
                            <span className="text-sm font-extrabold">{L(s.name)}</span>
                            {serviceId === s.id && <Check className="ml-auto h-4.5 w-4.5 shrink-0 text-mint-600" />}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* STEP 2 — specialist */}
                    {step === 1 && (
                      <div className="space-y-3">
                        <button
                          onClick={() => setDoctorId("")}
                          className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all ${
                            doctorId === "" ? "border-mint-600 bg-mint-600/8" : "border-ink-800/10 bg-sand-50 hover:border-ink-800/30"
                          }`}
                        >
                          <span className="grid h-12 w-12 place-items-center rounded-full bg-ink-900 font-display text-base italic text-mint-300">★</span>
                          <span>
                            <span className="block text-sm font-extrabold">{t("bk.anyDoc")}</span>
                            <span className="block text-[12px] font-semibold text-ink-700/55">fastest availability</span>
                          </span>
                          {doctorId === "" && <Check className="ml-auto h-4.5 w-4.5 text-mint-600" />}
                        </button>

                        {DOCTORS.map((d) => (
                          <button
                            key={d.id}
                            onClick={() => setDoctorId(d.id)}
                            className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all ${
                              doctorId === d.id ? "border-mint-600 bg-mint-600/8" : "border-ink-800/10 bg-sand-50 hover:border-ink-800/30"
                            }`}
                          >
                            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br ${d.hue} font-display text-base font-semibold italic text-diamond`}>
                              {d.initials}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-extrabold">{d.name}</span>
                              <span className="block truncate text-[12px] font-semibold text-ink-700/60">{L(d.role)}</span>
                              <span className="mt-1 block text-[11px] font-bold text-ink-700/45">{d.years} yrs · {d.langs}</span>
                            </span>
                            {doctorId === d.id && <Check className="ml-auto h-4.5 w-4.5 shrink-0 text-mint-600" />}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* STEP 3 — date & time */}
                    {step === 2 && (
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-ink-700/55">{t("bk.pickSlot")}</p>
                          <span className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-3.5 py-1.5 text-[11px] font-extrabold text-mint-300">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint-400" />
                            {t("bk.colomboNow")} · {colomboNow}
                          </span>
                        </div>

                        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
                          {days.map((d) => (
                            <button
                              key={d.iso}
                              onClick={() => {
                                setDateISO(d.iso);
                                setSlot("");
                              }}
                              className={`flex w-16 shrink-0 flex-col items-center rounded-2xl border-2 py-3 transition-all ${
                                dateISO === d.iso
                                  ? "border-mint-600 bg-ink-900 text-diamond shadow-glow-mint"
                                  : "border-ink-800/10 bg-sand-50 text-ink-800 hover:border-ink-800/30"
                              }`}
                            >
                              <span className={`text-[10px] font-extrabold uppercase ${dateISO === d.iso ? "text-mint-300" : "text-ink-700/45"}`}>{d.wd}</span>
                              <span className="font-display mt-0.5 text-xl font-semibold">{d.day}</span>
                            </button>
                          ))}
                        </div>

                        {dateISO ? (
                          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
                            {TIME_SLOTS.map((s) => {
                              const taken = isSlotTaken(dateISO, s);
                              return (
                                <button
                                  key={s}
                                  disabled={taken}
                                  onClick={() => setSlot(s)}
                                  className={`rounded-xl border-2 py-3 text-[13px] font-extrabold transition-all ${
                                    taken
                                      ? "cursor-not-allowed border-ink-800/6 bg-ink-800/5 text-ink-700/28 line-through"
                                      : slot === s
                                        ? "border-mint-600 bg-mint-600 text-diamond shadow-glow-mint"
                                        : "border-ink-800/10 bg-diamond text-ink-800 hover:border-mint-600/50"
                                  }`}
                                >
                                  {s}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="mt-4 grid h-36 place-items-center rounded-2xl border-2 border-dashed border-ink-800/15 text-center">
                            <div className="text-ink-700/50">
                              <CalendarDays className="mx-auto h-7 w-7" />
                              <p className="mt-2 text-[13px] font-bold">{t("bk.pickSlot")}</p>
                            </div>
                          </div>
                        )}

                        <p className="mt-4 flex items-center justify-between gap-3 text-[11px] font-bold text-ink-700/50">
                          <span>{t("bk.tz")}</span>
                          <span>{t("bk.slotsTaken")}</span>
                        </p>
                      </div>
                    )}

                    {/* STEP 4 — details */}
                    {step === 3 && (
                      <div className="space-y-4">
                        <div>
                          <label className="mb-1.5 block text-[12px] font-extrabold uppercase tracking-wider text-ink-700/60">{t("bk.name")} *</label>
                          <input
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Nimali Silva"
                            className={`${inputCls} ${tried && form.name.trim().length < 2 ? "border-rose-400 ring-4 ring-rose-400/15" : ""}`}
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[12px] font-extrabold uppercase tracking-wider text-ink-700/60">{t("bk.phone")} *</label>
                          <input
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+94 7X XXX XXXX"
                            inputMode="tel"
                            className={`${inputCls} ${tried && form.phone.trim().length < 7 ? "border-rose-400 ring-4 ring-rose-400/15" : ""}`}
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[12px] font-extrabold uppercase tracking-wider text-ink-700/60">{t("bk.email")}</label>
                          <input
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@email.com"
                            inputMode="email"
                            className={`${inputCls} ${tried && form.email && !/.+@.+\..+/.test(form.email) ? "border-rose-400 ring-4 ring-rose-400/15" : ""}`}
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[12px] font-extrabold uppercase tracking-wider text-ink-700/60">{t("bk.notes")}</label>
                          <textarea
                            value={form.notes}
                            onChange={(e) => setForm({ ...form, notes: e.target.value })}
                            rows={3}
                            className={`${inputCls} resize-none`}
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* footer nav */}
            {!done && (
              <div className="flex items-center justify-between gap-3 border-t border-ink-800/10 bg-sand-50 px-6 py-4 md:px-8">
                <button
                  onClick={() => (step === 0 ? onClose() : setStep(step - 1))}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-800/15 px-5 py-3 text-[13px] font-extrabold text-ink-700 transition-colors hover:border-ink-800/40"
                >
                  <ArrowLeft className="h-4 w-4" /> {step === 0 ? "—" : t("bk.back")}
                </button>
                <button
                  onClick={next}
                  disabled={!stepValid}
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-3 text-[13px] font-extrabold transition-all duration-300 ${
                    stepValid
                      ? "bg-mint-600 text-diamond hover:-translate-y-0.5 hover:bg-mint-500 hover:shadow-glow-mint"
                      : "cursor-not-allowed bg-ink-800/10 text-ink-700/35"
                  }`}
                >
                  {step === 3 ? t("bk.confirm") : t("bk.next")} {step === 3 ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
