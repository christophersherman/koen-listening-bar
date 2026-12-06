import { AnimatePresence, motion } from "framer-motion";
import { Disc3, Pause, Play, Radio, Volume2, VolumeX } from "lucide-react";
import type { Pressing } from "../data/koen";

interface TurntableStageProps {
  pressings: Pressing[];
  active: Pressing;
  isPlaying: boolean;
  muted: boolean;
  onSelect: (pressing: Pressing) => void;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

const BARS = [0.4, 0.85, 0.55, 0.95, 0.65, 0.78, 0.45, 0.9, 0.6, 0.72, 0.5, 0.82];

export function TurntableStage({
  pressings,
  active,
  isPlaying,
  muted,
  onSelect,
  onTogglePlay,
  onToggleMute,
}: TurntableStageProps) {
  return (
    <div className="relative rounded-[28px] border border-[#f3ece1]/12 bg-gradient-to-b from-[#1b1713]/95 to-[#120f0c]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-8">
      {/* Subtle top brushed-brass hardware plate */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#f3ece1]/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: isPlaying ? active.accent : "#5a5248",
              boxShadow: isPlaying ? `0 0 12px ${active.accent}` : "none",
            }}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c9bca9]">
            Technics SP-10R · {isPlaying ? "Stylus Engaged" : "Cue Standby"}
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#9b8f7e]">
          <span>{active.rpm} RPM</span>
          <span className="text-[#f3ece1]/20">/</span>
          <span>{active.catalog}</span>
        </div>
      </div>

      {/* Main Turntable Plinth + Tonearm */}
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,280px)_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[280px] select-none">
          {/* Machined plinth bevel */}
          <div className="absolute inset-0 rounded-full border border-[#f3ece1]/15 bg-[#0b0907] shadow-[inset_0_4px_24px_rgba(0,0,0,0.9),0_12px_36px_rgba(0,0,0,0.6)]" />

          {/* Strobe rim dots */}
          <div
            className="absolute inset-2 rounded-full border border-dashed border-[#c99652]/30"
            aria-hidden="true"
          />

          {/* Spinning vinyl platter */}
          <motion.div
            className="vinyl-grooves absolute inset-4 rounded-full shadow-[inset_0_0_24px_rgba(0,0,0,0.95)]"
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={
              isPlaying
                ? { repeat: Infinity, ease: "linear", duration: 6.5 }
                : { duration: 0.8, ease: "easeOut" }
            }
          >
            {/* Dynamic light sheen across vinyl grooves */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full opacity-40"
              style={{
                background:
                  "conic-gradient(from 35deg, transparent 0deg, rgba(243,236,225,0.22) 22deg, transparent 58deg, transparent 180deg, rgba(201,150,82,0.18) 210deg, transparent 255deg)",
              }}
            />

            {/* Center pressing label */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-[31%] flex flex-col items-center justify-center rounded-full border border-black/30 p-2 text-center shadow-inner"
                style={{ backgroundColor: active.labelBg, color: active.labelText }}
              >
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] opacity-80">
                  {active.label}
                </span>
                <span className="mt-0.5 font-serif text-sm font-semibold leading-tight">
                  {active.title}
                </span>
                <span className="font-mono text-[8px] opacity-75">{active.year}</span>
                {/* Brass spindle */}
                <span className="mt-1 h-2.5 w-2.5 rounded-full border border-[#d6c29f] bg-[#1a1612] shadow-sm" />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Articulated S-shaped brass tonearm */}
          <motion.svg
            viewBox="0 0 120 260"
            className="pointer-events-none absolute -right-2 -top-1 h-[94%] w-28 origin-[76%_18%] drop-shadow-[0_10px_14px_rgba(0,0,0,0.75)]"
            animate={{ rotate: isPlaying ? 21 : 3 }}
            transition={{ type: "spring", stiffness: 110, damping: 18 }}
            aria-hidden="true"
          >
            {/* Gimbal base */}
            <circle cx="91" cy="46" r="22" fill="#1e1a16" stroke="#c99652" strokeWidth="1.5" />
            <circle cx="91" cy="46" r="9" fill="#c99652" />
            {/* Counterweight */}
            <rect x="85" y="14" width="12" height="18" rx="3" fill="#3a332b" stroke="#8a7964" />
            {/* S-arm tube */}
            <path
              d="M91 56 C91 128, 72 156, 54 202"
              fill="none"
              stroke="url(#brassArm)"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            {/* Headshell & cartridge */}
            <g transform="translate(54 202) rotate(24)">
              <rect x="-6" y="-2" width="12" height="24" rx="2.5" fill="#231e19" stroke="#c99652" strokeWidth="1.2" />
              <rect x="-2" y="19" width="4" height="5" rx="1" fill="#e5c590" />
            </g>
            <defs>
              <linearGradient id="brassArm" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e5c590" />
                <stop offset="55%" stopColor="#b98642" />
                <stop offset="100%" stopColor="#8d6530" />
              </linearGradient>
            </defs>
          </motion.svg>
        </div>

        {/* Track info + live controls + acoustic visualizer */}
        <div className="flex flex-col justify-between gap-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c99652]">
              Now Spinning · {active.mood}
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#f8f3ea] sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-1 text-sm text-[#c9bca9]">
                  {active.artist} · <span className="text-[#9b8f7e]">{active.label}, {active.year}</span>
                </p>
                <p className="mt-3 font-mono text-xs text-[#9b8f7e]">{active.side}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#d7cbb9]/85">{active.notes}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Animated acoustic equalizer bars */}
          <div className="flex h-9 items-end gap-1.5 rounded-xl border border-[#f3ece1]/8 bg-[#0c0a08]/80 px-3.5 py-2">
            <Radio className="mr-1.5 h-3.5 w-3.5 shrink-0 text-[#c99652]" />
            <div className="flex flex-1 items-end gap-1">
              {BARS.map((height, idx) => (
                <motion.span
                  key={idx}
                  className="w-full rounded-full"
                  style={{ backgroundColor: active.accent }}
                  animate={
                    isPlaying && !muted
                      ? {
                          height: [`${Math.round(height * 16)}px`, `${Math.round(height * 22 + 2)}px`, "4px", `${Math.round(height * 18)}px`],
                          opacity: [0.65, 1, 0.55, 0.85],
                        }
                      : { height: "3px", opacity: 0.25 }
                  }
                  transition={
                    isPlaying && !muted
                      ? {
                          repeat: Infinity,
                          duration: 0.9 + (idx % 4) * 0.22,
                          ease: "easeInOut",
                          delay: idx * 0.06,
                        }
                      : { duration: 0.35 }
                  }
                />
              ))}
            </div>
            <span className="ml-2 font-mono text-[10px] text-[#9b8f7e]">{active.duration}</span>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#c99652] px-5 py-2.5 text-sm font-semibold text-[#120e0a] shadow-[0_8px_28px_rgba(201,150,82,0.3)] transition hover:bg-[#d8a764] active:scale-[0.98]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
              {isPlaying ? "Lift Tonearm" : "Drop Needle (Audio)"}
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? "Unmute room audio" : "Mute room audio"}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f3ece1]/15 bg-[#1b1713] px-4 py-2.5 text-xs font-medium text-[#d7cbb9] transition hover:border-[#c99652]/50 hover:text-[#f8f3ea]"
            >
              {muted ? <VolumeX className="h-4 w-4 text-[#b95335]" /> : <Volume2 className="h-4 w-4 text-[#c99652]" />}
              {muted ? "Muted" : "Tube Ambience"}
            </button>
          </div>
        </div>
      </div>

      {/* Tonight's Record Shelf */}
      <div className="mt-7 border-t border-[#f3ece1]/10 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9b8f7e]">
            Select Tonight’s Pressing
          </span>
          <span className="font-mono text-[11px] text-[#7c7265]">4 of 3,400 LP Library</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {pressings.map((item) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item)}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border p-3 text-left transition ${
                  selected
                    ? "border-[#c99652]/70 bg-[#221c16]"
                    : "border-[#f3ece1]/10 bg-[#14110e] hover:border-[#f3ece1]/25 hover:bg-[#1a1612]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.labelBg }}
                  />
                  <Disc3
                    className={`h-3.5 w-3.5 transition ${
                      selected ? "text-[#c99652]" : "text-[#6d6357] group-hover:text-[#c9bca9]"
                    }`}
                  />
                </div>
                <p className="mt-2.5 truncate font-serif text-base font-medium text-[#f5efe6]">
                  {item.title}
                </p>
                <p className="truncate text-[11px] text-[#9b8f7e]">{item.artist}</p>
                <p className="mt-1 font-mono text-[10px] text-[#7c7265]">{item.year}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
