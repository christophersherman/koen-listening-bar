import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, Headphones, Users } from "lucide-react";
import { type FormEvent, useState } from "react";
import type { ListeningZone } from "../data/koen";

interface AcousticReservationsProps {
  zones: ListeningZone[];
  traySummary: string;
}

export function AcousticReservations({ zones, traySummary }: AcousticReservationsProps) {
  const [selectedZone, setSelectedZone] = useState<ListeningZone>(zones[0]);
  const [slot, setSlot] = useState<string>(zones[0].slots[1]);
  const [guests, setGuests] = useState<number>(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{ code: string; delivered: boolean } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);

    const details = [
      `Zone: ${selectedZone.name}`,
      `Time: ${slot}`,
      `Guests: ${guests}`,
      traySummary ? `Pre-selected Tray: ${traySummary}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    let delivered = false;
    try {
      // Posts to Tinyworks' built-in managed form endpoint when hosted on Tinyworks
      const res = await fetch("/_tw/form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: details,
        }),
      });
      delivered = res.ok;
    } catch {
      delivered = false;
    } finally {
      setSubmitting(false);
    }

    const code = `KN-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setSubmitted({ code, delivered });
  }

  return (
    <section id="reserve" className="mx-auto max-w-6xl px-6 py-24">
      <div className="rounded-[32px] border border-[#f3ece1]/12 bg-gradient-to-b from-[#181410] to-[#110e0b] p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c99652]">
              03 · Acoustic Seating
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#f8f3ea] sm:text-5xl">
              Reserve your listening zone.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#b9ab98]">
            Choose where you sit relative to our restored 1972 Altec Lansing A7 horns. Every seat
            is held for 2 hours.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Interactive Room Acoustic Map + Zone Selector */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#f3ece1]/10 bg-[#0d0b09] p-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b8f7e]">
                <span>Floor Acoustic Dispersion Map</span>
                <span className="text-[#c99652]">{selectedZone.spl}</span>
              </div>
              <svg viewBox="0 0 460 220" className="h-auto w-full" role="img" aria-label="Listening room acoustic map">
                {/* Architectural floor grid */}
                <rect x="8" y="8" width="444" height="204" rx="14" fill="#13100d" stroke="#f3ece1" strokeOpacity="0.1" />
                {/* Left & Right Altec A7 Horn Speakers */}
                <rect x="26" y="24" width="38" height="26" rx="4" fill="#2c2219" stroke="#c99652" strokeWidth="1.4" />
                <text x="45" y="40" textAnchor="middle" fill="#e5c590" fontSize="8" fontFamily="monospace">
                  A7-L
                </text>
                <rect x="396" y="24" width="38" height="26" rx="4" fill="#2c2219" stroke="#c99652" strokeWidth="1.4" />
                <text x="415" y="40" textAnchor="middle" fill="#e5c590" fontSize="8" fontFamily="monospace">
                  A7-R
                </text>

                {/* Animated acoustic dispersion arcs */}
                <motion.path
                  d="M 62 52 Q 230 140 398 52"
                  fill="none"
                  stroke="#c99652"
                  strokeDasharray="4 4"
                  animate={{ strokeOpacity: selectedZone.id === "horn-floor" ? [0.3, 0.85, 0.3] : 0.2 }}
                  transition={{ repeat: Infinity, duration: 2.8 }}
                />
                <motion.path
                  d="M 54 54 Q 230 186 406 54"
                  fill="none"
                  stroke="#c99652"
                  strokeDasharray="3 5"
                  animate={{ strokeOpacity: selectedZone.id === "alcove-booth" ? [0.25, 0.7, 0.25] : 0.14 }}
                  transition={{ repeat: Infinity, duration: 3.4 }}
                />

                {/* Clickable Zone 1: Cedar Counter (center top between horns) */}
                <g
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedZone(zones[1]);
                    setSlot(zones[1].slots[0]);
                  }}
                >
                  <rect
                    x="130"
                    y="24"
                    width="200"
                    height="36"
                    rx="8"
                    fill={selectedZone.id === "vinyl-counter" ? "rgba(201,150,82,0.22)" : "rgba(243,236,225,0.04)"}
                    stroke={selectedZone.id === "vinyl-counter" ? "#c99652" : "rgba(243,236,225,0.18)"}
                    strokeWidth={selectedZone.id === "vinyl-counter" ? 2 : 1}
                  />
                  <text x="230" y="46" textAnchor="middle" fill="#f3ece1" fontSize="10" fontFamily="monospace">
                    CEDAR TURNTABLE COUNTER
                  </text>
                </g>

                {/* Clickable Zone 2: Altec Main Floor */}
                <g
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedZone(zones[0]);
                    setSlot(zones[0].slots[0]);
                  }}
                >
                  <rect
                    x="105"
                    y="80"
                    width="250"
                    height="58"
                    rx="10"
                    fill={selectedZone.id === "horn-floor" ? "rgba(201,150,82,0.22)" : "rgba(243,236,225,0.04)"}
                    stroke={selectedZone.id === "horn-floor" ? "#c99652" : "rgba(243,236,225,0.18)"}
                    strokeWidth={selectedZone.id === "horn-floor" ? 2 : 1}
                  />
                  <text x="230" y="106" textAnchor="middle" fill="#f3ece1" fontSize="11" fontFamily="monospace">
                    ALTEC A7 MAIN FLOOR
                  </text>
                  <text x="230" y="123" textAnchor="middle" fill="#c99652" fontSize="9" fontFamily="monospace">
                    ★ ACOUSTIC SWEET SPOT
                  </text>
                </g>

                {/* Clickable Zone 3: Timber Alcove Booth */}
                <g
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedZone(zones[2]);
                    setSlot(zones[2].slots[0]);
                  }}
                >
                  <rect
                    x="74"
                    y="156"
                    width="312"
                    height="40"
                    rx="10"
                    fill={selectedZone.id === "alcove-booth" ? "rgba(201,150,82,0.22)" : "rgba(243,236,225,0.04)"}
                    stroke={selectedZone.id === "alcove-booth" ? "#c99652" : "rgba(243,236,225,0.18)"}
                    strokeWidth={selectedZone.id === "alcove-booth" ? 2 : 1}
                  />
                  <text x="230" y="180" textAnchor="middle" fill="#f3ece1" fontSize="10" fontFamily="monospace">
                    TIMBER ALCOVE BOOTHS · CONVERSATION ZONE
                  </text>
                </g>
              </svg>
            </div>

            <div className="grid gap-2.5">
              {zones.map((zone) => {
                const active = zone.id === selectedZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => {
                      setSelectedZone(zone);
                      setSlot(zone.slots[0]);
                    }}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[#c99652]/70 bg-[#201a14]"
                        : "border-[#f3ece1]/10 bg-[#14110d] hover:border-[#f3ece1]/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-xl font-medium text-[#f8f3ea]">
                        {zone.name}
                      </span>
                      <span className="font-mono text-[11px] text-[#c99652]">{zone.seats}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#9b8f7e]">{zone.acoustics}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#d7cbb9]/80">
                      {zone.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reservation Form */}
          <div className="rounded-2xl border border-[#f3ece1]/10 bg-[#120f0c] p-6">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col justify-between gap-6 py-4"
              >
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#7ea180]/40 bg-[#7ea180]/15 px-3 py-1 font-mono text-xs text-[#b5d6b7]">
                    <CheckCircle2 className="h-4 w-4" />
                    Seat Request Received
                  </div>
                  <h3 className="mt-4 font-serif text-3xl text-[#f8f3ea]">
                    We’ll hold your seat, {name}.
                  </h3>
                  <p className="mt-2 text-sm text-[#c9bca9]">
                    {submitted.delivered
                      ? "Your booking request has been logged in our Tinyworks inbox. Confirmation arrives shortly."
                      : "Preview reservation generated. Once published on Tinyworks, requests route directly into the managed inbox."}
                  </p>

                  <div className="mt-6 space-y-2.5 rounded-2xl border border-[#c99652]/30 bg-[#1a1510] p-5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#9b8f7e]">PASS CODE</span>
                      <span className="text-[#e5c590]">{submitted.code}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9b8f7e]">ZONE</span>
                      <span className="text-[#f3ece1]">{selectedZone.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9b8f7e]">SEATING</span>
                      <span className="text-[#f3ece1]">
                        Tonight · {slot} · {guests} guests
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="cursor-pointer rounded-full border border-[#f3ece1]/20 px-5 py-2.5 text-sm text-[#f3ece1] transition hover:border-[#c99652]"
                >
                  Make another reservation
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#f3ece1]/10 pb-3">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#c99652]">
                    <Headphones className="h-3.5 w-3.5" />
                    {selectedZone.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#9b8f7e]">Tonight</span>
                </div>

                {/* Party size */}
                <div>
                  <label className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9b8f7e]">
                    <Users className="h-3.5 w-3.5" /> Party Size
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        className={`cursor-pointer rounded-xl border py-2 font-mono text-xs transition ${
                          guests === count
                            ? "border-[#c99652] bg-[#c99652]/18 text-[#f8f3ea]"
                            : "border-[#f3ece1]/12 bg-[#17130f] text-[#b9ab98] hover:border-[#f3ece1]/25"
                        }`}
                      >
                        {count} {count === 1 ? "Guest" : "Guests"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time slots */}
                <div>
                  <label className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#9b8f7e]">
                    <Clock className="h-3.5 w-3.5" /> Available Sets
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedZone.slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                          slot === s
                            ? "border-[#f3ece1] bg-[#f3ece1] text-[#14100b]"
                            : "border-[#f3ece1]/15 bg-[#17130f] text-[#d7cbb9] hover:border-[#c99652]/60"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9b8f7e]">
                      Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Kenji Sato"
                      className="w-full rounded-xl border border-[#f3ece1]/15 bg-[#0c0a08] px-3.5 py-2.5 text-sm text-[#f3ece1] placeholder-[#6c6256] outline-none transition focus:border-[#c99652]"
                    />
                  </div>
                  <div>
                    <label htmlFor="res-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9b8f7e]">
                      Email
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="kenji@studio.co"
                      className="w-full rounded-xl border border-[#f3ece1]/15 bg-[#0c0a08] px-3.5 py-2.5 text-sm text-[#f3ece1] placeholder-[#6c6256] outline-none transition focus:border-[#c99652]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="res-notes" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9b8f7e]">
                    Vinyl Request or Notes (Optional)
                  </label>
                  <input
                    id="res-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Celebrating an anniversary, love Bill Evans…"
                    className="w-full rounded-xl border border-[#f3ece1]/15 bg-[#0c0a08] px-3.5 py-2.5 text-sm text-[#f3ece1] placeholder-[#6c6256] outline-none transition focus:border-[#c99652]"
                  />
                </div>

                {traySummary && (
                  <div className="rounded-xl border border-[#c99652]/30 bg-[#c99652]/10 px-3.5 py-2.5 font-mono text-[11px] text-[#e5c590]">
                    Pre-selected table tray attached: {traySummary}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f3ece1] px-6 py-3.5 text-sm font-semibold text-[#120e0a] transition hover:bg-white disabled:opacity-60"
                >
                  <Calendar className="h-4 w-4" />
                  {submitting ? "Requesting seat…" : `Request ${slot} · ${selectedZone.name}`}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
