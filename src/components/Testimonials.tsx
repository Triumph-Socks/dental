import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeCheck, Star } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal } from "../lib/motion";
import { REVIEWS } from "../data";

const BARS = [
  { stars: 5, pct: 94 },
  { stars: 4, pct: 5 },
  { stars: 3, pct: 1 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.6z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-6-2.1-6.9-5.1l-3.9 3C3.1 21.3 7.2 24 12 24z" />
      <path fill="#FBBC05" d="M5.1 14.3c-.3-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3l-3.9-3C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l3.9-3z" />
      <path fill="#EA4335" d="M12 4.7c2.3 0 3.8 1 4.7 1.8l3.4-3.3C18 1.2 15.2 0 12 0 7.2 0 3.1 2.7 1.2 6.7l3.9 3c.9-3 3.7-5 6.9-5z" />
    </svg>
  );
}

export default function Testimonials() {
  const { t, L } = useLang();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  const review = REVIEWS[index];

  return (
    <section id="reviews" className="relative overflow-hidden bg-ink-950 py-24 text-diamond md:py-32">
      <div className="dark-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-32 top-10 h-[32rem] w-[32rem] rounded-full bg-mint-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-gold-500/7 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-mint-400/25 bg-ink-900/70 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-mint-300">
              <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" /> {t("rv.eyebrow")}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.03] tracking-tight md:text-6xl">
              {t("rv.title").split("5.0")[0]}<span className="italic text-gold-400">5.0</span>
              {t("rv.title").split("5.0")[1]}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-4 text-[15px] text-diamond/60">{t("rv.sub")}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* rating summary */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-[28px] border border-diamond/10 bg-ink-900/70 p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-diamond"><GoogleG /></span>
                <div>
                  <p className="text-sm font-extrabold">Google Reviews</p>
                  <p className="text-[11px] font-semibold text-diamond/50">{t("rv.based")}</p>
                </div>
              </div>

              <div className="mt-7 flex items-end gap-4">
                <p className="font-display text-7xl font-semibold leading-none text-diamond">5.0</p>
                <div className="pb-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <p className="mt-1.5 text-[11px] font-bold uppercase tracking-widest text-diamond/45">{t("rv.overall")}</p>
                </div>
              </div>

              <div className="mt-7 space-y-2.5">
                {BARS.map((b) => (
                  <div key={b.stars} className="flex items-center gap-3">
                    <span className="w-3 text-right text-xs font-bold text-diamond/60">{b.stars}</span>
                    <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-diamond/8">
                      <div className="anim-bar h-full rounded-full bg-gradient-to-r from-mint-500 to-mint-300" style={{ width: `${b.pct}%` }} />
                    </div>
                    <span className="w-9 text-right text-xs font-bold text-diamond/50">{b.pct}%</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex gap-2.5 pt-8">
                <button
                  onClick={() => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-diamond/15 text-diamond/70 transition-all hover:border-mint-400/60 hover:text-mint-300"
                  aria-label="Previous review"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIndex((i) => (i + 1) % REVIEWS.length)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-diamond/15 text-diamond/70 transition-all hover:border-mint-400/60 hover:text-mint-300"
                  aria-label="Next review"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="ml-2 flex items-center gap-1.5">
                  {REVIEWS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      aria-label={`Review ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-400 ${i === index ? "w-6 bg-mint-400" : "w-1.5 bg-diamond/25 hover:bg-diamond/50"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* carousel */}
          <Reveal delay={0.2}>
            <div
              className="relative h-full overflow-hidden rounded-[28px] border border-diamond/10 bg-gradient-to-br from-ink-800 to-ink-900 p-8 md:p-10"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <svg viewBox="0 0 48 48" className="absolute right-8 top-8 h-14 w-14 fill-mint-400/12" aria-hidden="true">
                <path d="M14 10c-5 2-9 7-9 15v13h14V24h-8c0-6 2-9 6-11zm22 0c-5 2-9 7-9 15v13h14V24h-8c0-6 2-9 6-11z" />
              </svg>

              <AnimatePresence mode="wait">
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, x: 54 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -54 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col"
                >
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>

                  <blockquote className="font-display mt-6 text-xl font-medium italic leading-relaxed text-diamond md:text-[1.65rem]">
                    “{L(review.quote)}”
                  </blockquote>

                  <figcaption className="mt-auto flex flex-wrap items-center gap-4 pt-9">
                    <span className={`grid h-13 w-13 shrink-0 place-items-center rounded-full ${review.hue} font-display text-lg font-semibold italic text-diamond ring-2 ring-diamond/20`}>
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-sm font-extrabold">
                        {review.name}
                        <BadgeCheck className="h-4 w-4 shrink-0 text-mint-400" />
                      </p>
                      <p className="text-[12px] font-semibold text-diamond/55">
                        {L(review.treatment)} · {review.date}
                      </p>
                    </div>
                    <span className="ml-auto rounded-full border border-mint-400/25 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-mint-300">
                      {t("rv.verified")}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
