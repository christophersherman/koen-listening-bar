import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  Disc3,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { vinylSynth } from "./audio/vinylSynth";
import { AcousticReservations } from "./components/AcousticReservations";
import { MenuShowcase } from "./components/MenuShowcase";
import { TurntableStage } from "./components/TurntableStage";
import { LISTENING_ZONES, MENU_ITEMS, type MenuItem, PRESSINGS, type Pressing } from "./data/koen";

const HARDWARE_SPECS = [
  { label: "Horn System", value: "1972 Altec Lansing A7-500" },
  { label: "Amplification", value: "Dual McIntosh MC275 Tube" },
  { label: "Turntables", value: "Technics SP-10R · Ortofon SPU" },
  { label: "Espresso", value: "La Marzocco Linea PB · Kalita" },
];

export function App() {
  const [activePressing, setActivePressing] = useState<Pressing>(PRESSINGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);
  const [tray, setTray] = useState<Record<string, number>>({});

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    return () => {
      vinylSynth.stop();
    };
  }, []);

  function handleSelectPressing(next: Pressing) {
    setActivePressing(next);
    if (isPlaying) {
      vinylSynth.switchChord(next.chordHz);
    }
  }

  function handleTogglePlay() {
    if (isPlaying) {
      vinylSynth.stop();
      setIsPlaying(false);
    } else {
      vinylSynth.setVolume(muted ? 0 : 0.28);
      vinylSynth.start(activePressing.chordHz);
      setIsPlaying(true);
    }
  }

  function handleToggleMute() {
    const nextMuted = !muted;
    setMuted(nextMuted);
    vinylSynth.setVolume(nextMuted ? 0 : 0.28);
  }

  function addToTray(item: MenuItem) {
    setTray((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }));
  }

  function updateTrayQty(id: string, delta: number) {
    setTray((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  const trayEntries = useMemo(
    () =>
      Object.entries(tray)
        .map(([id, qty]) => {
          const item = MENU_ITEMS.find((m) => m.id === id);
          return item ? { item, qty } : null;
        })
        .filter((e): e is { item: MenuItem; qty: number } => Boolean(e)),
    [tray],
  );

  const trayCount = trayEntries.reduce((sum, e) => sum + e.qty, 0);
  const traySubtotal = trayEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
  const traySummary = trayEntries.map((e) => `${e.qty}× ${e.item.name}`).join(", ");

  return (
    <div className="relative min-h-screen bg-[#0e0c0a] text-[#f3ece1]">
      <div className="grain-overlay" aria-hidden="true" />

      {/* Top scroll-progress brass hairline */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#b95335] via-[#c99652] to-[#f3ece1]"
        style={{ scaleX }}
      />

      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#f3ece1]/8 bg-[#0e0c0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#f8f3ea]">
              KŌEN
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b8f7e] sm:inline">
              Listening Room · Portland
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-[#c9bca9] md:flex">
            <a href="#turntable" className="transition hover:text-[#f8f3ea]">
              Pressings
            </a>
            <a href="#menu" className="transition hover:text-[#f8f3ea]">
              Menu
            </a>
            <a href="#reserve" className="transition hover:text-[#f8f3ea]">
              Reserve
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-[#f3ece1]/14 bg-[#17130f] px-3.5 py-1.5 font-mono text-[11px] text-[#d7cbb9] transition hover:border-[#c99652]/60 sm:inline-flex"
            >
              <Disc3 className={`h-3.5 w-3.5 text-[#c99652] ${isPlaying ? "animate-spin" : ""}`} />
              <span className="max-w-[110px] truncate">{activePressing.title}</span>
            </button>

            <button
              type="button"
              onClick={() => setTrayOpen(true)}
              className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c99652]/40 bg-[#c99652]/12 px-4 py-1.5 text-xs font-medium text-[#e9c892] transition hover:bg-[#c99652] hover:text-[#120e0a]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Tray</span>
              {trayCount > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f3ece1] px-1 font-mono text-[10px] font-semibold text-[#120e0a]">
                  {trayCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero + Interactive Turntable */}
      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c99652]/30 bg-[#c99652]/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e5c590]">
                <MapPin className="h-3 w-3" />
                418 SE Alder St · Open Daily 8 AM – Midnight
              </div>

              <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.03] tracking-tight text-[#f8f3ea] sm:text-6xl lg:text-[68px]">
                Analog warmth,{" "}
                <span className="italic text-[#c99652]">poured slowly.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#c9bca9]">
                A Japanese-inspired jazz kissa in Southeast Portland. Single-origin Kalita
                pour-overs through the afternoon; rare Tokyo first pressings, low-ABV highballs,
                and tube-driven Altec horn acoustics after dusk.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f3ece1] px-6 py-3.5 text-sm font-semibold text-[#120e0a] transition hover:bg-white"
                >
                  Reserve a Listening Seat
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f3ece1]/20 px-6 py-3.5 text-sm font-medium text-[#f3ece1] transition hover:border-[#c99652]"
                >
                  Explore Menu
                </a>
              </div>

              {/* Acoustic hardware strip */}
              <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#f3ece1]/10 pt-6">
                {HARDWARE_SPECS.map((spec) => (
                  <div key={spec.label}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d8173]">
                      {spec.label}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#e7dccb]">{spec.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              id="turntable"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <TurntableStage
                pressings={PRESSINGS}
                active={activePressing}
                isPlaying={isPlaying}
                muted={muted}
                onSelect={handleSelectPressing}
                onTogglePlay={handleTogglePlay}
                onToggleMute={handleToggleMute}
              />
            </motion.div>
          </div>
        </section>

        {/* Philosophy Band */}
        <section className="border-y border-[#f3ece1]/8 bg-[#13100d]/70">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Full Sides Only",
                copy: "Our selectors play complete vinyl sides from start to finish — never algorithms, never playlists.",
              },
              {
                num: "02",
                title: "Hand-Carved Acoustics",
                copy: "Slatted Oregon cedar walls and wool bass traps keep the room warm at 72 dB with zero ear fatigue.",
              },
              {
                num: "03",
                title: "Built on React + Vite",
                copy: "Compiled automatically from GitHub by Tinyworks + Depot.dev into fast edge-served static assets.",
              },
            ].map((item) => (
              <div key={item.num} className="space-y-2">
                <span className="font-mono text-xs text-[#c99652]">{item.num}</span>
                <h2 className="font-serif text-2xl font-medium text-[#f8f3ea]">{item.title}</h2>
                <p className="text-sm leading-relaxed text-[#b9ab98]">{item.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Menu + Sensory Inspector */}
        <MenuShowcase items={MENU_ITEMS} onAdd={addToTray} trayQuantities={tray} />

        {/* Interactive Acoustic Floor Map + Reservation Form */}
        <AcousticReservations zones={LISTENING_ZONES} traySummary={traySummary} />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#f3ece1]/10 bg-[#0b0907]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-2xl tracking-[0.14em] text-[#f8f3ea]">KŌEN</p>
            <p className="mt-1 font-mono text-xs text-[#8d8173]">
              418 SE Alder St, Portland, OR · Espresso 8 AM–4 PM · Vinyl Bar 5 PM–12 AM
            </p>
          </div>
          <p className="font-mono text-[11px] text-[#7c7265]">
            React 19 · Vite 6 · Tailwind v4 · Framer Motion · Hosted on Tinyworks
          </p>
        </div>
      </footer>

      {/* Slide-over Table Tasting Flight Tray */}
      <AnimatePresence>
        {trayOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTrayOpen(false)}
              className="fixed inset-0 z-40 bg-black/65 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col border-l border-[#f3ece1]/12 bg-[#14110e] p-6 shadow-2xl"
              aria-label="Table tasting tray"
            >
              <div className="flex items-center justify-between border-b border-[#f3ece1]/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c99652]">
                    Table Flight Tray
                  </p>
                  <h2 className="mt-1 font-serif text-2xl text-[#f8f3ea]">Your Selection</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setTrayOpen(false)}
                  aria-label="Close tray"
                  className="cursor-pointer rounded-full border border-[#f3ece1]/15 p-2 text-[#c9bca9] transition hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
                {trayEntries.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#f3ece1]/15 p-8 text-center">
                    <p className="font-serif text-xl text-[#d7cbb9]">Your tray is empty.</p>
                    <p className="mt-1.5 text-xs text-[#8d8173]">
                      Add pour-overs, highballs, or small plates to attach them to your seat
                      reservation.
                    </p>
                  </div>
                ) : (
                  trayEntries.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#f3ece1]/10 bg-[#1b1612] p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg text-[#f8f3ea]">{item.name}</p>
                        <p className="font-mono text-xs text-[#c99652]">
                          ${(item.price * qty).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateTrayQty(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                          className="cursor-pointer rounded-full border border-[#f3ece1]/15 p-1.5 text-[#c9bca9] hover:border-[#c99652]"
                        >
                          {qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                        </button>
                        <span className="w-6 text-center font-mono text-xs">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateTrayQty(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                          className="cursor-pointer rounded-full border border-[#f3ece1]/15 p-1.5 text-[#c9bca9] hover:border-[#c99652]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {trayEntries.length > 0 && (
                <div className="mt-4 border-t border-[#f3ece1]/10 pt-4">
                  <div className="mb-4 flex items-center justify-between font-mono text-sm">
                    <span className="text-[#9b8f7e]">ESTIMATED TAB</span>
                    <span className="text-lg font-medium text-[#f8f3ea]">
                      ${traySubtotal.toFixed(2)}
                    </span>
                  </div>
                  <a
                    href="#reserve"
                    onClick={() => setTrayOpen(false)}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#c99652] px-5 py-3 text-sm font-semibold text-[#120e0a] transition hover:bg-[#d8a764]"
                  >
                    Attach Tray to Seat Reservation
                  </a>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
