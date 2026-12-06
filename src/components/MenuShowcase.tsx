import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Plus, Sparkles, UtensilsCrossed, Wine } from "lucide-react";
import { useState } from "react";
import type { MenuItem } from "../data/koen";

interface MenuShowcaseProps {
  items: MenuItem[];
  onAdd: (item: MenuItem) => void;
  trayQuantities: Record<string, number>;
}

const CATEGORIES = [
  { id: "espresso" as const, label: "Morning Espresso", hours: "8 AM – 4 PM", icon: Coffee },
  { id: "pours" as const, label: "Evening Pours", hours: "5 PM – Late", icon: Wine },
  { id: "plates" as const, label: "Small Plates", hours: "All Day", icon: UtensilsCrossed },
];

export function MenuShowcase({ items, onAdd, trayQuantities }: MenuShowcaseProps) {
  const [category, setCategory] = useState<MenuItem["category"]>("espresso");
  const [selectedId, setSelectedId] = useState<string>(items[0].id);

  const visible = items.filter((item) => item.category === category);
  const activeItem = visible.find((item) => item.id === selectedId) ?? visible[0];

  return (
    <section id="menu" className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c99652]">
            02 · Tasting Program
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#f8f3ea] sm:text-5xl">
            Daylight pour-overs. Midnight spirits.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#b9ab98]">
          Click any pour or plate to inspect its sensory profile, or build a tasting flight tray to
          have waiting at your listening seat.
        </p>
      </div>

      {/* Shared-element Framer Motion tab bar */}
      <div className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-[#f3ece1]/10 bg-[#15120e] p-1.5">
        {CATEGORIES.map((tab) => {
          const Icon = tab.icon;
          const isActive = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCategory(tab.id);
                const first = items.find((i) => i.category === tab.id);
                if (first) setSelectedId(first.id);
              }}
              className={`relative flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive ? "text-[#14100b]" : "text-[#c9bca9] hover:text-[#f8f3ea]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="koen-menu-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#f3ece1]"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{tab.label}</span>
              <span
                className={`relative z-10 hidden font-mono text-[10px] sm:inline ${
                  isActive ? "text-[#5d5143]" : "text-[#7d7265]"
                }`}
              >
                {tab.hours}
              </span>
            </button>
          );
        })}
      </div>

      {/* Menu grid + live sensory profile card */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="grid gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid gap-4"
            >
              {visible.map((item) => {
                const isSelected = activeItem?.id === item.id;
                const qty = trayQuantities[item.id] ?? 0;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`group cursor-pointer rounded-2xl border p-5 transition ${
                      isSelected
                        ? "border-[#c99652]/65 bg-[#1b1612] shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                        : "border-[#f3ece1]/10 bg-[#14110d]/90 hover:border-[#f3ece1]/25"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif text-2xl font-medium text-[#f8f3ea]">
                            {item.name}
                          </h3>
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#f3ece1]/12 bg-[#0e0c0a] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#b9ab98]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="mt-1 font-mono text-xs text-[#c99652]">{item.subtitle}</p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#c9bca9]/85">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-3">
                        <span className="font-mono text-base font-medium text-[#f8f3ea]">
                          ${item.price.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAdd(item);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c99652]/50 bg-[#c99652]/12 px-3.5 py-1.5 text-xs font-medium text-[#e9c892] transition hover:bg-[#c99652] hover:text-[#14100b]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          {qty > 0 ? `In Tray (${qty})` : "Add to Tray"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sticky Sensory Tasting Inspector */}
        {activeItem && (
          <div className="h-fit rounded-3xl border border-[#f3ece1]/12 bg-gradient-to-b from-[#1a1511] to-[#120f0c] p-6 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#c99652]">
              <Sparkles className="h-3.5 w-3.5" />
              Sensory Profile
            </div>
            <h3 className="mt-3 font-serif text-3xl font-medium text-[#f8f3ea]">
              {activeItem.name}
            </h3>
            <p className="mt-1 text-xs text-[#9b8f7e]">{activeItem.subtitle}</p>

            <div className="mt-6 space-y-4">
              {(
                [
                  ["Body & Texture", activeItem.profile.body],
                  ["Brightness & Lift", activeItem.profile.acidity],
                  ["Aromatic Depth", activeItem.profile.aroma],
                  ["Lingering Finish", activeItem.profile.finish],
                ] as const
              ).map(([label, score]) => (
                <div key={label}>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#c9bca9]">{label}</span>
                    <span className="text-[#c99652]">{score}/100</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#2a231c]">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#b95335] to-[#d9a862]"
                      initial={false}
                      animate={{ width: `${score}%` }}
                      transition={{ type: "spring", stiffness: 220, damping: 26 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-[#f3ece1]/8 bg-[#0e0c0a]/80 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b8f7e]">
                Selector Pairing Note
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#d7cbb9]/85">
                {activeItem.category === "espresso"
                  ? "Best enjoyed during our morning ambient sets (Hiroshi Yoshimura, Midori Takada) at 68 dB."
                  : activeItem.category === "pours"
                    ? "Poured over hand-cut crystal ice to minimize glass clink during quiet piano trios."
                    : "Plated on warm stoneware with linen napkins so service stays whisper-quiet on the floor."}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
