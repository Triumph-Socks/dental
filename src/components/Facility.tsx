import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, MoveHorizontal, Play, X } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal } from "../lib/motion";
import { CLINIC_STATS, IMG } from "../data";

const TOUR_STOPS = [
  { left: "16%", top: "40%", label: "3D CBCT Imaging Suite" },
  { left: "48%", top: "28%", label: "Operatory 03 · Surgery" },
  { left: "78%", top: "46%", label: "Sterilisation Bay" },
];

function TourModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();
  const [x, setX] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const viewRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const drag = useRef({ on: false, startX: 0, baseX: 0 });

  const getMax = () =>
    imgRef.current && viewRef.current ? Math.max(0, imgRef.current.offsetWidth - viewRef.current.clientWidth) : 0;

  /* gentle auto-pan until the visitor grabs it */
  useEffect(() => {
    if (!open || interacted) return;
    let raf = 0;
    const tick = (tm: number) => {
      setX(-(0.5 + 0.5 * Math.sin(tm * 0.00022)) * getMax());
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, interacted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setInteracted(false);
      setX(0);
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-ink-950/92 p-3 backdrop-blur-md md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 26, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 18, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl overflow-hidden rounded-[26px] border border-mint-400/20 bg-ink-900 shadow-lift"
          >
            <div className="flex items-center justify-between gap-4 border-b border-diamond/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-mint-500/15 text-mint-300">
                  <Play className="h-4 w-4 fill-current" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold italic text-diamond">360° Virtual Tour</p>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-diamond/45">{t("cl.badge")}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full border border-diamond/15 text-diamond/70 transition-colors hover:border-mint-400/50 hover:text-mint-300"
                aria-label="Close tour"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div
              ref={viewRef}
              className="relative h-[46svh] cursor-grab overflow-hidden active:cursor-grabbing md:h-[56svh]"
              style={{ touchAction: "pan-y" }}
              onPointerDown={(e) => {
                setInteracted(true);
                drag.current = { on: true, startX: e.clientX, baseX: x };
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!drag.current.on) return;
                const nx = drag.current.baseX + (e.clientX - drag.current.startX);
                setX(Math.min(0, Math.max(-getMax(), nx)));
              }}
              onPointerUp={() => (drag.current.on = false)}
              onPointerCancel={() => (drag.current.on = false)}
            >
              <img
                ref={imgRef}
                src={IMG.tourPano}
                alt="Panoramic view of the Sri Lanka Dentals operatory suite"
                draggable={false}
                className="max-w-none select-none"
                style={{ height: "145%", transform: `translate(${x}px, -15.5%)`, willChange: "transform" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-ink-950/25" />

              {TOUR_STOPS.map((s, i) => (
                <div key={i} className="group absolute" style={{ left: s.left, top: s.top }}>
                  <span className="hotspot-dot hotspot-ring active" />
                  <span className="hotspot-label absolute left-8 top-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between px-5 py-3.5 text-[12px] font-bold text-diamond/55">
              <span className="inline-flex items-center gap-2">
                <MoveHorizontal className="h-4 w-4 text-mint-400" /> {t("cl.dragPan")}
              </span>
              <span className="hidden sm:inline">Flower Road · Colombo 07</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Facility() {
  const { t, L } = useLang();
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <section id="clinic" className="relative overflow-hidden bg-sand-50 py-24 md:py-32">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-24 h-[30rem] w-[30rem] rounded-full bg-mint-500/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* image side */}
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 -rotate-2 rounded-[34px] border-2 border-gold-400/40" />
              <div className="relative overflow-hidden rounded-[30px] shadow-lift">
                <img src={IMG.clinic} alt="Sri Lanka Dentals clinic interior, Colombo 07" className="kenburns h-[26rem] w-full object-cover md:h-[34rem]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-ink-950/75 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-diamond backdrop-blur">
                  <MapPin className="h-3.5 w-3.5 text-mint-400" /> {t("cl.badge")}
                </span>

                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-xl font-semibold italic text-diamond md:text-2xl">{t("cl.title")}</p>
                  <button
                    onClick={() => setTourOpen(true)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-mint-500 py-3 pl-4 pr-5 text-[13px] font-extrabold text-ink-950 transition-all duration-300 hover:bg-mint-400 hover:shadow-glow-mint"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-ink-950/15 transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-3 w-3 fill-current" />
                    </span>
                    {t("cl.tour")}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* copy side */}
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-ink-800/15 bg-diamond px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-ink-600">
                <span className="h-1.5 w-1.5 rounded-full bg-mint-500" /> {t("cl.eyebrow")}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.03] tracking-tight text-ink-900 md:text-5xl">
                {t("cl.title").split(",")[0]},<span className="italic text-mint-700">{t("cl.title").split(",").slice(1).join(",")}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-700/80">{t("cl.sub")}</p>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {CLINIC_STATS.map((s, i) => (
                <Reveal key={i} delay={0.1 + i * 0.07}>
                  <div className="group h-full rounded-2xl border border-ink-800/10 bg-diamond p-5 transition-all duration-300 hover:-translate-y-1 hover:border-mint-600/30 hover:shadow-lift">
                    <p className="flex items-center gap-2 text-sm font-extrabold text-ink-900">
                      <svg viewBox="0 0 16 16" className="h-3 w-3 fill-mint-600" aria-hidden="true">
                        <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16 6.2 9.8 0 8l6.2-1.8z" />
                      </svg>
                      {L(s.title)}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink-700/65">{L(s.desc)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <TourModal open={tourOpen} onClose={() => setTourOpen(false)} />
    </section>
  );
}
