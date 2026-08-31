import { useRef } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { ArrowUpRight, Sparkle } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal } from "../lib/motion";
import { SERVICES } from "../data";
import type { Service, ServiceId } from "../data";

/* hand-drawn inline icon set -------------------------------------- */
function ServiceIcon({ id }: { id: ServiceId }) {
  const common = "h-9 w-9";
  switch (id) {
    case "cosmetic": /* veneer shield + sparkle */
      return (
        <svg viewBox="0 0 48 48" className={common} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 6c-4.4 0-6.2 2.3-9.7 2.3-2.4 0-4.6-1.9-6.9.2-3 2.8-1.8 8.6.4 13.9 1.9 4.7 3.2 10.9 4.9 16.1.7 2.3 3.9 2.5 4.8.2 1.4-3.7 2.6-8.4 6.5-8.4s5.1 4.7 6.5 8.4c.9 2.3 4.1 2.1 4.8-.2 1.7-5.2 3-11.4 4.9-16.1 2.2-5.3 3.4-11.1.4-13.9-2.3-2.1-4.5-.2-6.9-.2C30.2 8.3 28.4 6 24 6z" />
          <path d="M35 13l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "implants": /* titanium screw */
      return (
        <svg viewBox="0 0 48 48" className={common} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6h18l-2 7H17z" />
          <path d="M18 13h12l-1.4 22c-.2 3-2 6-4.6 6s-4.4-3-4.6-6z" />
          <path d="M17.4 19h13.2M18.2 25h11.6M19 31h10" />
        </svg>
      );
    case "aligners": /* clear tray arc */
      return (
        <svg viewBox="0 0 48 48" className={common} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 30c0-9 7-16 16-16s16 7 16 16" />
          <path d="M13 30c0-6.5 4.8-11.5 11-11.5S35 23.5 35 30" strokeDasharray="4 4" />
          <path d="M8 30v4c0 2 2 3 4 3s4-1 4-3v-2.6M32 31.4V34c0 2 2 3 4 3s4-1 4-3v-4" />
        </svg>
      );
    case "whitening": /* tooth + laser bolt */
      return (
        <svg viewBox="0 0 48 48" className={common} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c-3.4 0-4.8 1.8-7.5 1.8-1.9 0-3.6-1.5-5.4.2-2.3 2.2-1.4 6.7.3 10.8 1.5 3.7 2.5 8.5 3.8 12.6.6 1.8 3 1.9 3.7.1 1.1-2.9 2-6.5 5.1-6.5s4 3.6 5.1 6.5c.7 1.8 3.1 1.7 3.7-.1 1.3-4 2.3-8.9 3.8-12.6.6-1.4 1-2.9 1.1-4.3" />
          <path d="M33 4l-6 10h6l-4 9 10-12h-6l4-7z" fill="currentColor" stroke="none" opacity="0.9" />
        </svg>
      );
    case "pediatric": /* small tooth + heart */
      return (
        <svg viewBox="0 0 48 48" className={common} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12c-3.2 0-4.5 1.7-7 1.7-1.8 0-3.3-1.4-5 .2-2.2 2-1.3 6.2.3 10 1.4 3.4 2.3 7.9 3.6 11.7.5 1.7 2.8 1.8 3.4.1 1-2.7 1.9-6 4.7-6s3.7 3.3 4.7 6c.6 1.7 2.9 1.6 3.4-.1 1.3-3.8 2.2-8.3 3.6-11.7 1.6-3.8 2.5-8 .3-10-1.7-1.6-3.2-.2-5-.2-2.5 0-3.8-1.7-7-1.7z" />
          <path d="M37 17c-1.8-2-5-1.6-6 .8-.8 2 .2 4 1.7 5.4 1.6 1.5 3.5 2.7 4.3 3.3.8-.6 2.7-1.8 4.3-3.3 1.5-1.4 2.5-3.4 1.7-5.4-1-2.4-4.2-2.8-6-.8z" fill="currentColor" stroke="none" opacity="0.9" />
        </svg>
      );
  }
}

export const BOOKING_MAP: Record<ServiceId, BookingServiceId> = {
  implants: "implants",
  whitening: "whitening",
  cosmetic: "general",
  aligners: "general",
  pediatric: "general",
};

const ACCENTS: Record<ServiceId, { text: string; chip: string; glow: string }> = {
  cosmetic: { text: "text-mint-300", chip: "border-mint-400/25 text-mint-300", glow: "bg-mint-500/12" },
  implants: { text: "text-gold-400", chip: "border-gold-400/25 text-gold-300", glow: "bg-gold-500/10" },
  aligners: { text: "text-mint-300", chip: "border-mint-400/25 text-mint-300", glow: "bg-mint-500/12" },
  whitening: { text: "text-gold-300", chip: "border-gold-400/25 text-gold-300", glow: "bg-gold-500/10" },
  pediatric: { text: "text-mint-400", chip: "border-mint-400/25 text-mint-300", glow: "bg-mint-500/12" },
};

export type BookingServiceId = "implants" | "whitening" | "general" | "emergency";

function TiltCard({ service, onBook }: { service: Service; onBook: (s: BookingServiceId) => void }) {
  const { t, L } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const a = ACCENTS[service.id];

  const onMove = (e: ReactMouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 11;
    el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(110,231,183,0.14), transparent 55%)`;
      glareRef.current.style.opacity = "1";
    }
  };

  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg)";
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="tilt-card group relative flex h-full flex-col rounded-3xl border border-diamond/10 bg-ink-900/70 p-7 backdrop-blur-sm"
    >
      <div ref={glareRef} className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300" />
      <div className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl ${a.glow}`} />

      <div className="tilt-inner flex items-start justify-between">
        <span className={`float-slow ${a.text}`} style={{ transform: "translateZ(46px)" }}>
          <ServiceIcon id={service.id} />
        </span>
        <span className="font-display text-4xl font-light italic text-diamond/12 transition-colors duration-300 group-hover:text-diamond/25">
          {service.index}
        </span>
      </div>

      <h3 className="tilt-inner font-display mt-6 text-[1.35rem] font-semibold leading-snug text-diamond" style={{ transform: "translateZ(34px)" }}>
        {L(service.name)}
      </h3>
      <p className="tilt-inner mt-3 text-sm leading-relaxed text-diamond/60" style={{ transform: "translateZ(26px)" }}>
        {L(service.desc)}
      </p>

      <div className="tilt-inner mt-5 flex flex-wrap gap-2" style={{ transform: "translateZ(30px)" }}>
        {service.tags.map((tag, i) => (
          <span key={i} className={`rounded-full border px-3 py-1 text-[11px] font-bold ${a.chip}`}>
            {L(tag)}
          </span>
        ))}
      </div>

      <div className="tilt-inner mt-auto flex items-center justify-between pt-7" style={{ transform: "translateZ(38px)" }}>
        <p className="font-display text-lg font-semibold italic text-gold-300">
          <span className="mr-1 text-[11px] font-body font-bold not-italic uppercase tracking-wider text-diamond/40">from</span>
          {service.from}
        </p>
        <button
          onClick={() => onBook(BOOKING_MAP[service.id])}
          className="inline-flex items-center gap-1.5 rounded-full border border-diamond/15 px-4 py-2.5 text-xs font-extrabold text-diamond/85 transition-all duration-300 hover:border-mint-400/60 hover:bg-mint-500/10 hover:text-mint-300"
        >
          {t("srv.cta")}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function Services3DGrid({
  onBook,
}: {
  onBook: (s: "implants" | "whitening" | "general" | "emergency") => void;
}) {
  const { t } = useLang();

  return (
    <section id="services" className="relative overflow-hidden bg-ink-950 py-24 text-diamond md:py-32">
      <div className="dark-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-mint-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-mint-400/25 bg-ink-900/70 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-mint-300">
                <Sparkle className="h-3.5 w-3.5" /> {t("srv.eyebrow")}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.03] tracking-tight md:text-6xl">
                {t("srv.title").split("—")[0]}
                <span className="italic text-mint-400">—{t("srv.title").split("—")[1]}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-diamond/60">{t("srv.sub")}</p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="font-display hidden text-7xl font-light italic text-diamond/8 lg:block">01–05</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={0.06 * i} className="h-full">
              <TiltCard service={s} onBook={onBook} />
            </Reveal>
          ))}

          {/* consultation filler card */}
          <Reveal delay={0.3} className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-mint-600 p-7 text-ink-950 transition-transform duration-300 hover:-translate-y-1.5">
              <svg viewBox="0 0 200 200" className="spin-slower pointer-events-none absolute -bottom-14 -right-14 h-52 w-52 fill-ink-950/10" aria-hidden="true">
                <path d="M100 18c-16 0-22 8-35 8s-18-7-26 1c-11 10-6 31 1 50 7 17 12 39 18 58 3 8 14 9 17 1 5-13 10-30 25-30s20 17 25 30c3 8 14 7 17-1 6-19 11-41 18-58 7-19 12-40 1-50-8-8-13-1-26-1s-19-8-35-8z" />
              </svg>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-950/60">06</p>
                <h3 className="font-display mt-4 text-[1.35rem] font-semibold leading-snug">{t("cta.title")}</h3>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-ink-950/70">{t("cta.sub")}</p>
              </div>
              <button
                onClick={() => onBook("general")}
                className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink-950 px-5 py-3 text-xs font-extrabold text-mint-300 transition-all duration-300 hover:gap-3.5 hover:bg-ink-900"
              >
                {t("cta.btn")}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
