import { useEffect, useRef, useState } from "react";
import type { ReactNode, CSSProperties } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const lenisRef: { current: Lenis | null } = { current: null };

export function initLenis(): () => void {
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenisRef.current = lenis;
  lenis.on("scroll", () => ScrollTrigger.update());

  let rafId = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(rafId);
    lenis.destroy();
    lenisRef.current = null;
  };
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisRef.current) {
    lenisRef.current.scrollTo(el, { offset: -64, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "span" | "li" | "figure";
  style?: CSSProperties;
}

/** Scroll-triggered reveal (GSAP ScrollTrigger, fires once). */
export function Reveal({ children, className, delay = 0, y = 34, as = "div", style }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tween = gsap.fromTo(
      el,
      { y, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.95,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [y, delay]);

  const Tag = as;
  return (
    // @ts-expect-error polymorphic ref
    <Tag ref={ref} className={className} style={{ visibility: "hidden", ...style }}>
      {children}
    </Tag>
  );
}

const colomboFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Colombo",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** Live Sri Lanka Standard Time clock (GMT+5:30). */
export function useColomboTime(): string {
  const [time, setTime] = useState(() => colomboFmt.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(colomboFmt.format(new Date())), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/** 0..1 page scroll progress, rAF-throttled. */
export function useScrollProgress(): number {
  const [p, setP] = useState(0);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}
