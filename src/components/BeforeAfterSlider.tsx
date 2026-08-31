import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock4, Gem, ScanLine } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal } from "../lib/motion";
import { SCENARIOS } from "../data";
import type { ServiceId } from "../data";

export default function BeforeAfterSlider({ onBook }: { onBook: (s?: ServiceId) => void }) {
  const { t, L } = useLang();
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [pos, setPos] = useState(56);
  const [shineKey, setShineKey] = useState(0);
  const dragging = useRef(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  /* periodic idle shine sweep across the "after" side */
  useEffect(() => {
    const id = setInterval(() => setShineKey((k) => k + 1), 4600);
    return () => clearInterval(id);
  }, [scenarioId]);

  const setFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(97, Math.max(3, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section id="transform" className="relative overflow-hidden bg-sand-50 py-24 md:py-32">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-mint-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-gold-400/12 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-ink-800/15 bg-diamond px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-600">
                <ScanLine className="h-3.5 w-3.5 text-mint-600" /> {t("tr.eyebrow")}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.02] tracking-tight text-ink-900 md:text-6xl">
                {t("tr.title").split(".")[0]}.<span className="italic text-mint-600">{t("tr.title").split(".").slice(1).join(".")}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-700/75">{t("tr.sub")}</p>
            </Reveal>
          </div>

          {/* scenario tabs */}
          <Reveal delay={0.2}>
            <div className="flex flex-col gap-2">
              {SCENARIOS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setScenarioId(s.id);
                    setPos(56);
                    setShineKey((k) => k + 1);
                  }}
                  className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[13px] font-bold transition-all duration-300 ${
                    s.id === scenarioId
                      ? "border-ink-900 bg-ink-900 text-diamond shadow-lift"
                      : "border-ink-800/12 bg-diamond/70 text-ink-700 hover:border-ink-800/30"
                  }`}
                >
                  <span
                    className={`font-display text-lg italic ${s.id === scenarioId ? "text-mint-400" : "text-ink-800/30"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="max-w-56 leading-snug">{L(s.title)}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          {/* slider */}
          <Reveal delay={0.1}>
            <div
              ref={frameRef}
              className="relative aspect-[4/3] cursor-ew-resize select-none overflow-hidden rounded-[28px] border-4 border-diamond shadow-lift [touch-action:none]"
              onPointerDown={(e) => {
                dragging.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                setFromClientX(e.clientX);
              }}
              onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
              onPointerUp={() => {
                dragging.current = false;
                setShineKey((k) => k + 1);
              }}
              onPointerCancel={() => (dragging.current = false)}
            >
              {/* BEFORE (base layer) */}
              <img
                key={`b-${scenario.id}`}
                src={scenario.before}
                alt={`Before — ${L(scenario.problem)}`}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 z-20 rounded-full bg-ink-950/80 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-diamond backdrop-blur">
                {t("tr.before")}
              </span>

              {/* AFTER (clipped layer) */}
              <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
                <img
                  key={`a-${scenario.id}`}
                  src={scenario.after}
                  alt={`After — ${L(scenario.result)}`}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* shine sweep */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div
                    key={shineKey}
                    className="anim-shine absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                  />
                </div>
                <span className="absolute right-4 top-4 z-20 rounded-full bg-mint-500 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-ink-950">
                  {t("tr.after")}
                </span>
              </div>

              {/* divider + handle */}
              <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
                <div className="absolute inset-y-0 -left-px w-0.5 bg-diamond/95 shadow-[0_0_16px_rgba(248,250,252,0.9)]" />
              </div>
              <button
                role="slider"
                aria-label={t("tr.drag")}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") setPos((p) => Math.max(3, p - 4));
                  if (e.key === "ArrowRight") setPos((p) => Math.min(97, p + 4));
                }}
                className="absolute top-1/2 z-20 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-diamond bg-ink-950/85 text-diamond shadow-lift backdrop-blur transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
                style={{ left: `${pos}%` }}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" aria-hidden="true">
                  <path d="M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* drag hint */}
              <span className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-ink-950/70 px-4 py-1.5 text-[11px] font-bold tracking-wide text-diamond/90 backdrop-blur">
                {t("tr.drag")}
              </span>
            </div>
          </Reveal>

          {/* treatment dossier */}
          <Reveal delay={0.22}>
            <div className="flex h-full flex-col rounded-[28px] border border-ink-800/10 bg-diamond p-7 shadow-lift md:p-8">
              <p className="font-display text-2xl font-semibold italic leading-tight text-ink-900 md:text-[1.7rem]">
                {L(scenario.title)}
              </p>

              <dl className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-900 text-mint-400">
                    <ScanLine className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-700/50">{t("tr.problem")}</dt>
                    <dd className="mt-1 text-sm font-bold text-ink-900">{L(scenario.problem)}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-900 text-gold-400">
                    <Clock4 className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-700/50">{t("tr.time")}</dt>
                    <dd className="mt-1 text-sm font-bold text-ink-900">{L(scenario.time)}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-900 text-mint-300">
                    <Gem className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-700/50">{t("tr.shade")}</dt>
                    <dd className="mt-1 text-sm font-bold text-ink-900">{L(scenario.result)}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-auto pt-8">
                <button
                  onClick={() => onBook(scenario.serviceId)}
                  className="group flex w-full items-center justify-between rounded-2xl bg-mint-600 px-6 py-4.5 text-sm font-extrabold text-diamond transition-all duration-300 hover:bg-mint-500 hover:shadow-glow-mint"
                >
                  {t("srv.cta")}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
