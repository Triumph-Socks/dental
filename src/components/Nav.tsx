import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LANG_LABELS, useLang } from "../i18n";
import type { Lang } from "../i18n";
import { scrollToId } from "../lib/motion";

const LINKS = [
  { id: "services", key: "nav.services" },
  { id: "transform", key: "nav.transform" },
  { id: "clinic", key: "nav.clinic" },
  { id: "reviews", key: "nav.reviews" },
  { id: "contact", key: "nav.contact" },
] as const;

export function ToothLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="var(--color-ink-800)" />
      <path
        d="M32 12c-5 0-7 2.6-11 2.6S15.6 12 13 14.4c-3.4 3.2-2 9.8.4 15.8 2.2 5.4 3.6 12.4 5.6 18.4.8 2.6 4.4 2.8 5.4.2 1.6-4.2 3-9.6 7.6-9.6s6 5.4 7.6 9.6c1 2.6 4.6 2.4 5.4-.2 2-6 3.4-13 5.6-18.4 2.4-6 3.8-12.6.4-15.8C49.4 12 44.4 14.6 43 14.6S37 12 32 12z"
        fill="#f8fafc"
      />
      <path d="M20 20c-1.6 2.4-1.8 5.4-.6 8.6" stroke="var(--color-mint-400)" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function Nav({ onBook }: { onBook: () => void }) {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-mint-400/10 bg-ink-950/85 shadow-[0_10px_40px_-18px_rgba(2,18,27,0.9)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:h-[72px] md:px-6">
        <button onClick={() => go("top")} className="group flex items-center gap-2.5" aria-label="Sri Lanka Dentals — home">
          <ToothLogo className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
          <span className="font-display text-lg font-semibold leading-none text-diamond">
            Sri Lanka <em className="italic text-mint-400">Dentals</em>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="relative rounded-full px-3.5 py-2 text-[13px] font-semibold tracking-wide text-diamond/70 transition-colors hover:text-diamond after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-mint-400 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {t(l.key)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center rounded-full border border-diamond/15 p-0.5 sm:flex">
            {(Object.keys(LANG_LABELS) as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition-all duration-300 ${
                  lang === l ? "bg-mint-500 text-ink-950 shadow-[0_0_18px_rgba(16,185,129,0.45)]" : "text-diamond/60 hover:text-diamond"
                }`}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>

          <button
            onClick={onBook}
            className="group hidden items-center gap-1.5 rounded-full bg-mint-500 px-4.5 py-2.5 text-[13px] font-extrabold text-ink-950 transition-all duration-300 hover:bg-mint-400 hover:shadow-glow-mint md:inline-flex"
          >
            {t("nav.book")}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-diamond/15 text-diamond lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-diamond/10 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-diamond/85 transition-colors hover:bg-mint-500/10 hover:text-mint-300"
                >
                  {t(l.key)}
                </button>
              ))}
              <div className="flex items-center gap-2 px-4 pt-2">
                {(Object.keys(LANG_LABELS) as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      lang === l ? "bg-mint-500 text-ink-950" : "border border-diamond/15 text-diamond/70"
                    }`}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  setOpen(false);
                  onBook();
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-mint-500 px-4 py-3.5 text-sm font-extrabold text-ink-950"
              >
                {t("nav.book")} <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
