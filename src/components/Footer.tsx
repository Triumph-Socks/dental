import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal, scrollToId, useColomboTime } from "../lib/motion";
import { EMAIL, PHONE_DISPLAY, WA_NUMBER } from "../data";
import { ToothLogo } from "./Nav";

export default function Footer({ onBook }: { onBook: () => void }) {
  const { t } = useLang();
  const colomboNow = useColomboTime();
  const year = new Date().getFullYear();

  const quick: { id: string; key: "nav.services" | "nav.transform" | "nav.clinic" | "nav.reviews" }[] = [
    { id: "services", key: "nav.services" },
    { id: "transform", key: "nav.transform" },
    { id: "clinic", key: "nav.clinic" },
    { id: "reviews", key: "nav.reviews" },
  ];

  return (
    <>
      {/* CTA band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 py-20 text-diamond md:py-28">
        <div className="dark-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint-600/14 blur-[110px]" />
        <svg
          viewBox="0 0 200 200"
          className="spin-slower pointer-events-none absolute -right-16 -top-16 h-64 w-64 fill-none stroke-mint-400/14 md:h-80 md:w-80"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M100 18c-16 0-22 8-35 8s-18-7-26 1c-11 10-6 31 1 50 7 17 12 39 18 58 3 8 14 9 17 1 5-13 10-30 25-30s20 17 25 30c3 8 14 7 17-1 6-19 11-41 18-58 7-19 12-40 1-50-8-8-13-1-26-1s-19-8-35-8z" />
        </svg>

        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
              {t("cta.title").split(".")[0]}.<span className="italic text-mint-400">{t("cta.title").split(".").slice(1).join(".")}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] text-diamond/65">{t("cta.sub")}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onBook}
                className="group inline-flex items-center gap-2.5 rounded-full bg-mint-500 px-8 py-4.5 text-sm font-extrabold text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-mint-400 hover:shadow-glow-mint"
              >
                {t("cta.btn")}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="wa-bob inline-flex items-center gap-2.5 rounded-full border border-diamond/20 px-8 py-4.5 text-sm font-extrabold text-diamond/85 transition-colors hover:border-mint-400/60 hover:text-mint-300"
              >
                <MessageCircle className="h-4.5 w-4.5 text-mint-400" /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* footer */}
      <footer id="contact" className="relative border-t border-mint-400/10 bg-ink-950 py-16 text-diamond">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <ToothLogo className="h-10 w-10" />
                <span className="font-display text-xl font-semibold">
                  Sri Lanka <em className="italic text-mint-400">Dentals</em>
                </span>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-diamond/55">{t("ft.tag")}</p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-diamond/12 px-4 py-2 text-[11px] font-extrabold tracking-wider text-diamond/60">
                <span className="relative flex h-2 w-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-mint-400 opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-mint-400" />
                </span>
                COLOMBO · {colomboNow} · GMT+5:30
              </div>
            </div>

            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-mint-400">{t("ft.quick")}</p>
              <ul className="mt-5 space-y-3">
                {quick.map((q) => (
                  <li key={q.id}>
                    <button
                      onClick={() => scrollToId(q.id)}
                      className="group inline-flex items-center gap-2 text-sm font-bold text-diamond/65 transition-colors hover:text-mint-300"
                    >
                      <span className="h-px w-4 bg-diamond/25 transition-all duration-300 group-hover:w-6 group-hover:bg-mint-400" />
                      {t(q.key)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-mint-400">{t("ft.contact")}</p>
              <ul className="mt-5 space-y-3.5 text-sm font-semibold text-diamond/65">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mint-400" /> {t("ft.addr")}
                </li>
                <li>
                  <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-mint-300">
                    <Phone className="h-4 w-4 shrink-0 text-mint-400" /> {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 transition-colors hover:text-mint-300">
                    <Mail className="h-4 w-4 shrink-0 text-mint-400" /> {EMAIL}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-mint-400">{t("ft.hours")}</p>
              <ul className="mt-5 space-y-3.5 text-sm font-semibold text-diamond/65">
                <li className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-mint-400" /> {t("ft.h1")}
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" /> {t("ft.h2")}
                </li>
              </ul>
              <button
                onClick={onBook}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-mint-500 px-5 py-3 text-[13px] font-extrabold text-ink-950 transition-all hover:bg-mint-400 hover:shadow-glow-mint"
              >
                {t("nav.book")} <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-diamond/8 pt-7 text-[12px] font-semibold text-diamond/40">
            <p>© {year} Sri Lanka Dentals. {t("ft.rights")}</p>
            <p className="inline-flex items-center gap-2">
              <svg viewBox="0 0 16 16" className="h-3 w-3 fill-mint-500" aria-hidden="true">
                <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16 6.2 9.8 0 8l6.2-1.8z" />
              </svg>
              {t("ft.made")}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
