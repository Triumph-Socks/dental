import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { LangProvider } from "./i18n";
import { initLenis, useScrollProgress } from "./lib/motion";
import { WA_NUMBER } from "./data";
import type { ServiceId } from "./data";
import Nav, { ToothLogo } from "./components/Nav";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import Services3DGrid, { BOOKING_MAP } from "./components/Services3DGrid";
import type { BookingServiceId } from "./components/Services3DGrid";
import Facility from "./components/Facility";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import BookingWizard from "./components/BookingWizard";

const Hero3DScene = lazy(() => import("./components/Hero3DScene"));

function ProgressBar() {
  const progress = useScrollProgress();
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
      <div
        className="h-full origin-left bg-gradient-to-r from-mint-600 via-mint-400 to-gold-400"
        style={{ transform: `scaleX(${progress})`, willChange: "transform" }}
      />
    </div>
  );
}

function HeroFallback() {
  return (
    <section className="grid min-h-[100svh] place-items-center bg-ink-950">
      <div className="flex flex-col items-center gap-4">
        <span className="anim-pop"><ToothLogo className="h-14 w-14" /></span>
        <span className="h-1 w-28 overflow-hidden rounded-full bg-diamond/10">
          <span className="block h-full w-1/2 animate-pulse rounded-full bg-mint-400" />
        </span>
      </div>
    </section>
  );
}

function AppShell() {
  const [booking, setBooking] = useState<{ open: boolean; service: BookingServiceId | null }>({
    open: false,
    service: null,
  });

  const openBooking = useCallback((s?: BookingServiceId) => {
    setBooking({ open: true, service: s ?? null });
  }, []);

  const openBookingFromService = useCallback(
    (s?: ServiceId) => openBooking(s ? BOOKING_MAP[s] : undefined),
    [openBooking]
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    return initLenis();
  }, []);

  return (
    <div className="min-h-screen">
      <ProgressBar />
      <Nav onBook={() => openBooking()} />

      <main>
        <Suspense fallback={<HeroFallback />}>
          <Hero3DScene onBook={openBookingFromService} />
        </Suspense>
        <BeforeAfterSlider onBook={openBookingFromService} />
        <Services3DGrid onBook={openBooking} />
        <Facility />
        <Testimonials />
      </main>

      <Footer onBook={() => openBooking()} />

      <BookingWizard
        open={booking.open}
        initialService={booking.service}
        onClose={() => setBooking((b) => ({ ...b, open: false }))}
      />

      {/* floating WhatsApp */}
      <a
        href={`https://wa.me/${WA_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa-bob fixed bottom-5 right-5 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#128C4B] text-diamond shadow-[0_14px_36px_-10px_rgba(18,140,75,0.65)] transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="h-5.5 w-5.5" />
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-diamond bg-mint-400" />
      </a>
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <AppShell />
    </LangProvider>
  );
}
