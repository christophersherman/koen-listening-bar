export interface Pressing {
  id: string;
  catalog: string;
  title: string;
  artist: string;
  label: string;
  year: number;
  side: string;
  rpm: "33⅓" | "45";
  duration: string;
  mood: string;
  notes: string;
  accent: string;
  labelBg: string;
  labelText: string;
  /** Warm jazz chord voicing frequencies (Hz) for the Web Audio room synthesizer */
  chordHz: number[];
}

export interface MenuItem {
  id: string;
  category: "espresso" | "pours" | "plates";
  name: string;
  subtitle: string;
  price: number;
  description: string;
  tags: string[];
  profile: {
    body: number;
    acidity: number;
    aroma: number;
    finish: number;
  };
}

export interface ListeningZone {
  id: string;
  name: string;
  subtitle: string;
  seats: string;
  acoustics: string;
  spl: string;
  description: string;
  slots: string[];
}

export const PRESSINGS: Pressing[] = [
  {
    id: "scenery",
    catalog: "PA-7148 · JPN 1ST",
    title: "Scenery",
    artist: "Ryo Fukui",
    label: "Trio Records",
    year: 1976,
    side: "Side A · Track 02 — Early Summer",
    rpm: "33⅓",
    duration: "10:42",
    mood: "Warm Modal Piano Trio",
    notes: "Sapporo late-night swing. Crisp cymbal decay across Altec horn tweeters.",
    accent: "#c99652",
    labelBg: "#b95335",
    labelText: "#f8f2e8",
    chordHz: [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  },
  {
    id: "green",
    catalog: "28MJ-3535 · JPN",
    title: "Green",
    artist: "Hiroshi Yoshimura",
    label: "S-Tone / Light in the Attic",
    year: 1986,
    side: "Side A · Track 01 — Creek",
    rpm: "33⅓",
    duration: "06:24",
    mood: "Kankyō Ongaku Ambient",
    notes: "Morning cedar and damp moss rendered on FM keys. Ideal with washed Ethiopian pour-over.",
    accent: "#7ea180",
    labelBg: "#314938",
    labelText: "#eaf2e8",
    chordHz: [146.83, 220.0, 277.18, 329.63, 415.3], // Dmaj9#11
  },
  {
    id: "debby",
    catalog: "RLP-399 · MONO",
    title: "Waltz for Debby",
    artist: "Bill Evans Trio",
    label: "Riverside · Village Vanguard",
    year: 1961,
    side: "Side A · Track 01 — My Foolish Heart",
    rpm: "33⅓",
    duration: "04:56",
    mood: "Intimate Live Club Jazz",
    notes: "Clinking glassware in 1961 New York meets our Portland listening floor. Deep upright bass presence.",
    accent: "#d4a66a",
    labelBg: "#213653",
    labelText: "#f5efe6",
    chordHz: [196.0, 246.94, 293.66, 369.99, 440.0], // Gmaj9
  },
  {
    id: "karma",
    catalog: "AS-9181 · STEREO",
    title: "Karma",
    artist: "Pharoah Sanders",
    label: "Impulse!",
    year: 1969,
    side: "Side A · The Creator Has a Master Plan",
    rpm: "33⅓",
    duration: "32:48",
    mood: "Spiritual Tenor & Harp",
    notes: "Reserved for after 9 PM. McIntosh tube warmth opens up the overtones without edge.",
    accent: "#d16b47",
    labelBg: "#c44d26",
    labelText: "#16110d",
    chordHz: [164.81, 207.65, 246.94, 311.13, 369.99], // Emaj9
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "yirgacheffe",
    category: "espresso",
    name: "Gedeb Halo Beriti Pour-Over",
    subtitle: "Ethiopia · Washed · Kalita Wave 185",
    price: 7.5,
    description:
      "White peach, jasmine blossom, and bergamot tea brewed to order at 93°C in handmade stoneware.",
    tags: ["Single Origin", "Light Roast"],
    profile: { body: 48, acidity: 86, aroma: 94, finish: 82 },
  },
  {
    id: "hojicha-cortado",
    category: "espresso",
    name: "Smoked Hōjicha Espresso Cortado",
    subtitle: "Uji Roasted Green Tea · Double Ristretto",
    price: 6.5,
    description:
      "Slow-roasted Kyoto stem tea whisked into velvety oat or Jersey whole milk under a syrupy double shot.",
    tags: ["House Signature", "Oat Available"],
    profile: { body: 84, acidity: 38, aroma: 88, finish: 90 },
  },
  {
    id: "black-sesame-tonic",
    category: "espresso",
    name: "Yuzu & Black Sesame Espresso Tonic",
    subtitle: "Cold-pulled Gesha · Fever-Tree Botanical",
    price: 7.0,
    description:
      "Bright Japanese citrus oil over crystal clear hand-cut ice, finished with toasted sesame mist.",
    tags: ["Iced", "Citrus"],
    profile: { body: 54, acidity: 90, aroma: 82, finish: 78 },
  },
  {
    id: "hinoki-highball",
    category: "pours",
    name: "Hinoki & White Plum Highball",
    subtitle: "Japanese Whisky · Clarified Ume · High-Pressure Soda",
    price: 16.0,
    description:
      "Chilled to -2°C, poured over a single hand-carved spear with aromatic cedar mist and crisp effervescence.",
    tags: ["Signature", "Crisp"],
    profile: { body: 58, acidity: 72, aroma: 96, finish: 88 },
  },
  {
    id: "amaro-espresso",
    category: "pours",
    name: "Midnight Velvet Amaro",
    subtitle: "Braulio · Cold Drip Concentrate · Demerara",
    price: 15.0,
    description:
      "Alpine herbs meet 18-hour Kyoto slow-drip coffee. Bitter, resinous, built for Side B after 10 PM.",
    tags: ["Low-ABV", "Digestif"],
    profile: { body: 92, acidity: 40, aroma: 85, finish: 95 },
  },
  {
    id: "genmaicha-zero",
    category: "pours",
    name: "Toasted Rice & Fig Leaf Spritz",
    subtitle: "Zero-Proof · Cold-Steeped Genmaicha · Verjus",
    price: 12.0,
    description:
      "Savory popped brown rice tea balanced with Willamette Valley green grape verjus and wild fig leaf.",
    tags: ["Zero-Proof", "Botanical"],
    profile: { body: 52, acidity: 78, aroma: 90, finish: 84 },
  },
  {
    id: "shokupan-toast",
    category: "plates",
    name: "Thick-Cut Milk Bread & Cultured Butter",
    subtitle: "Whipped Miso Honey · Flaky Jacobsen Sea Salt",
    price: 11.0,
    description:
      "House-baked Hokkaido shokupan toasted over binchotan charcoal until blistered on the crust and cloud-soft inside.",
    tags: ["Vegetarian", "Warm"],
    profile: { body: 88, acidity: 32, aroma: 92, finish: 86 },
  },
  {
    id: "tinned-mackerel",
    category: "plates",
    name: "Smoked Sardines & Pickled Daikon",
    subtitle: "Galician Conservas · Shiso Oil · Sourdough",
    price: 15.0,
    description:
      "Served in the tin with crisp rice crackers, charred lemon, and bright yuzu-kosho butter.",
    tags: ["Shareable", "Savory"],
    profile: { body: 82, acidity: 68, aroma: 80, finish: 88 },
  },
  {
    id: "matcha-terrine",
    category: "plates",
    name: "Ceremonial Matcha Chocolate Terrine",
    subtitle: "Valrhona Ivoire · First-Harvest Uji Matcha",
    price: 10.5,
    description:
      "Dense, chilled silk ganache dusted with bittersweet green tea powder and crushed toasted buckwheat.",
    tags: ["Gluten-Free", "Sweet"],
    profile: { body: 95, acidity: 28, aroma: 86, finish: 94 },
  },
];

export const LISTENING_ZONES: ListeningZone[] = [
  {
    id: "horn-floor",
    name: "Altec A7 Main Floor",
    subtitle: "Center Acoustic Sweet Spot · 3.8m from Horns",
    seats: "2–4 guests",
    acoustics: "Direct coaxial imaging · Whispered conversation",
    spl: "74 dB warm",
    description:
      "Low walnut lounge chairs angled directly into our restored 1972 Altec Lansing Voice of the Theatre horns.",
    slots: ["6:30 PM", "7:45 PM", "9:00 PM", "10:15 PM"],
  },
  {
    id: "vinyl-counter",
    name: "Cedar Turntable Counter",
    subtitle: "Front Row · Dual Technics SP-10R Console",
    seats: "1–2 guests",
    acoustics: "Near-field warmth · Watch every needle drop",
    spl: "72 dB balanced",
    description:
      "Eight solid hinoki counter seats facing the selector booth and espresso bar. Request pressings from the 3,400-record wall.",
    slots: ["6:00 PM", "7:15 PM", "8:30 PM", "9:45 PM"],
  },
  {
    id: "alcove-booth",
    name: "Timber Alcove Booth",
    subtitle: "Rear Acoustic Diffuser Wall · Intimate Seating",
    seats: "2–6 guests",
    acoustics: "Full bass pocket · Conversation friendly",
    spl: "68 dB relaxed",
    description:
      "Sunken oiled-oak banquettes beneath slatted acoustic cedar ribs. Ideal for long evenings and tasting flights.",
    slots: ["6:30 PM", "8:00 PM", "9:30 PM"],
  },
];
