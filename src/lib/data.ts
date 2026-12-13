import { photos, type Photo } from "./images";

/* ───────────────────────── Collections & products ───────────────────────── */

export const categories = [
  { slug: "roses", name: "Artificial Roses", short: "Roses" },
  { slug: "orchids", name: "Artificial Orchids", short: "Orchids" },
  { slug: "marigolds", name: "Artificial Marigolds", short: "Marigolds" },
  { slug: "jasmine", name: "Artificial Jasmine", short: "Jasmine" },
  { slug: "garlands", name: "Wedding Flower Garlands", short: "Garlands" },
  { slug: "bouquets", name: "Floral Bouquets", short: "Bouquets" },
  { slug: "hanging", name: "Hanging Flower Decorations", short: "Hanging" },
  { slug: "backdrops", name: "Floral Backdrops", short: "Backdrops" },
  { slug: "strings", name: "Decorative Flower Strings", short: "Strings" },
  { slug: "custom", name: "Custom Floral Arrangements", short: "Custom" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export type Product = {
  id: string;
  name: string;
  category: CategorySlug;
  description: string;
  details: string[];
  moq: string;
  photo: Photo;
  tag?: string;
};

export const products: Product[] = [
  {
    id: "crimson-velvet-rose",
    name: "Crimson Velvet Rose Stems",
    category: "roses",
    description: "Real-touch velvet petals with hand-painted depth, wired stems you can bend into any arrangement.",
    details: ["60 cm stem", "Real-touch finish", "12 colourways"],
    moq: "From 50 stems",
    photo: photos.roseDark,
    tag: "Bestseller",
  },
  {
    id: "ruby-rose-wall",
    name: "Ruby Rose Wall Panels",
    category: "roses",
    description: "Interlocking 60 × 40 cm panels densely packed with roses for photo walls and stage fronts.",
    details: ["Interlocking panels", "UV-stable dye", "Reusable"],
    moq: "From 10 panels",
    photo: photos.rosesRedBed,
  },
  {
    id: "dewdrop-rose-heads",
    name: "Dew-Kissed Rose Heads",
    category: "roses",
    description: "Loose rose heads with resin dew detail for urli bowls, table scatter and flower rangoli.",
    details: ["8 cm heads", "Resin dew detail", "Floats on water"],
    moq: "From 200 heads",
    photo: photos.roseMacro,
  },
  {
    id: "ivory-phalaenopsis",
    name: "Ivory Phalaenopsis Cascade",
    category: "orchids",
    description: "Lifelike moth orchid sprays with latex petals and natural colour veining for luxe centrepieces.",
    details: ["9 blooms per stem", "Latex real-touch", "Bendable spray"],
    moq: "From 24 stems",
    photo: photos.orchidWhite,
    tag: "Premium",
  },
  {
    id: "blush-vein-orchid",
    name: "Blush Vein Orchid Spray",
    category: "orchids",
    description: "White orchids blushed with orchid-pink throats — our most requested reception-table stem.",
    details: ["Soft blush centres", "Weighted base option", "Gift boxed"],
    moq: "From 24 stems",
    photo: photos.orchidBlush,
  },
  {
    id: "genda-loose-heads",
    name: "Genda Phool Heads & Ladis",
    category: "marigolds",
    description: "Saffron and lemon marigolds in loose heads and pre-strung ladis that never brown or shed.",
    details: ["Saffron & lemon", "Pre-strung or loose", "Weatherproof"],
    moq: "From 100 strands",
    photo: photos.marigoldTexture,
    tag: "Haldi favourite",
  },
  {
    id: "mogra-veni",
    name: "Mogra Veni Strings",
    category: "jasmine",
    description: "Delicate jasmine strings with saffron accents for hair veni, pillars and doorway drapes.",
    details: ["1.5 m strings", "Soft-foam buds", "Ivory & saffron"],
    moq: "From 50 strings",
    photo: photos.jasmineString,
  },
  {
    id: "varmala-set",
    name: "Varmala & Jaimala Sets",
    category: "garlands",
    description: "Matching bride-and-groom garlands built to order in rose, jasmine, orchid or marigold.",
    details: ["Made to order", "Matched pair", "Keepsake box"],
    moq: "From 1 pair",
    photo: photos.jasmineMarket,
    tag: "Made to order",
  },
  {
    id: "toran-drop-garlands",
    name: "Toran Drop Garlands",
    category: "garlands",
    description: "Full, layered marigold drops for entrances, ceilings and haldi backdrops — up to 3 m long.",
    details: ["Up to 3 m drops", "Layered fullness", "Hook-ready tops"],
    moq: "From 25 drops",
    photo: photos.marigoldHanging,
  },
  {
    id: "peach-bridal-bouquet",
    name: "Peach Blush Bridal Bouquet",
    category: "bouquets",
    description: "A round bridal posy of peach garden roses and baby's breath that stays perfect for photos.",
    details: ["28 cm diameter", "Satin-wrapped handle", "Keepsake ready"],
    moq: "From 1 piece",
    photo: photos.bouquetPeach,
  },
  {
    id: "ivory-peony-hand-tied",
    name: "Ivory Peony Hand-tied",
    category: "bouquets",
    description: "Paper-wrapped peony and rose bouquets for welcome gifting and bridesmaids.",
    details: ["Kraft or silk wrap", "Custom ribbon", "Gift tags"],
    moq: "From 10 pieces",
    photo: photos.bouquetWrapped,
  },
  {
    id: "sunset-ranunculus",
    name: "Sunset Ranunculus Bouquet",
    category: "bouquets",
    description: "Coral, apricot and thistle — a modern hand-tied bouquet for sangeet and cocktail nights.",
    details: ["Coral palette", "Thistle accents", "Vase-ready"],
    moq: "From 5 pieces",
    photo: photos.bouquetOrange,
  },
  {
    id: "garden-tablescape",
    name: "Garden Tablescape Bouquet",
    category: "bouquets",
    description: "A lush low arrangement of ivory roses, peach blooms and greenery for long banquet tables.",
    details: ["Low profile", "Eucalyptus greens", "Reusable foam base"],
    moq: "From 6 pieces",
    photo: photos.bouquetGarden,
  },
  {
    id: "ceiling-chandelier-drape",
    name: "Floral Chandelier & Ceiling Drape",
    category: "hanging",
    description: "Suspended floral rings, wisteria cascades and sheer drapes that transform any ceiling.",
    details: ["1–3 m rings", "Wisteria cascades", "Rigging guidance"],
    moq: "Per venue",
    photo: photos.barnReception,
    tag: "Statement",
  },
  {
    id: "pavilion-backdrop",
    name: "Pavilion Floral Backdrop",
    category: "backdrops",
    description: "Modular flower walls, arch fronts and pavilion garlands designed to your stage dimensions.",
    details: ["Modular frames", "Any palette", "Install support"],
    moq: "Per stage",
    photo: photos.gazeboFloral,
  },
  {
    id: "aisle-pillar-arrangements",
    name: "Aisle Pillar Arrangements",
    category: "backdrops",
    description: "Tall rose domes on gold or acrylic stands to line the walk to the mandap.",
    details: ["1.2 m stands", "Rose domes", "Hire or buy"],
    moq: "From 8 stands",
    photo: photos.aisleFloral,
  },
  {
    id: "marigold-rose-ladi",
    name: "Marigold & Rose Ladi Strings",
    category: "strings",
    description: "Alternating marigold and rose strings for railings, staircases and car decoration.",
    details: ["1.5 m & 3 m", "Mixed or single tone", "Tie-ready ends"],
    moq: "From 100 strings",
    photo: photos.marigoldStrands,
  },
  {
    id: "bespoke-lily",
    name: "Bespoke Exotic Stems",
    category: "custom",
    description: "Lilies, anthuriums and exotic stems sourced to match your invitation palette.",
    details: ["Colour matched", "Exotic varieties", "Sample before bulk"],
    moq: "On request",
    photo: photos.lilyStem,
  },
  {
    id: "noir-statement",
    name: "Noir Statement Arrangement",
    category: "custom",
    description: "Dramatic jewel-toned arrangements for cocktail nights, lounges and luxury retail windows.",
    details: ["Jewel tones", "Sculpted forms", "Designer-led"],
    moq: "On request",
    photo: photos.floralNoir,
  },
  {
    id: "blush-dahlia",
    name: "Blush Dahlia Heads",
    category: "custom",
    description: "Oversized dahlias for flower walls, cake styling and floating installations.",
    details: ["14 cm heads", "Blush & ivory", "Mix with roses"],
    moq: "From 50 heads",
    photo: photos.dahliaBlush,
  },
];

/* ───────────────────────── Occasions ───────────────────────── */

export type Occasion = {
  slug: string;
  name: string;
  kicker: string;
  description: string;
  highlights: string[];
  photo: Photo;
  detail: Photo;
};

export const occasions: Occasion[] = [
  {
    slug: "wedding-ceremony",
    name: "Wedding Ceremonies",
    kicker: "Vows in full bloom",
    description:
      "From the baraat entrance to the final pheras, we dress every frame of the ceremony — aisle pillars, entrance torans, varmala garlands and couple seating — in florals that look fresh from the first ritual to the last photograph.",
    highlights: ["Aisle & entrance florals", "Varmala garlands", "Couple seating décor"],
    photo: photos.aisleFloral,
    detail: photos.ceremonyHands,
  },
  {
    slug: "mandap",
    name: "Mandap Decoration",
    kicker: "The sacred centre",
    description:
      "Floral canopies, pillar wraps, hanging jasmine curtains and kalash arrangements in traditional or contemporary styles. Designed to your mandap's dimensions and colour story, built to be reused.",
    highlights: ["Canopy & pillar florals", "Jasmine curtains", "Custom colour stories"],
    photo: photos.mandapGold,
    detail: photos.jasmineString,
  },
  {
    slug: "engagement",
    name: "Engagement Ceremonies",
    kicker: "The first promise",
    description:
      "Ring-ceremony stages, ring platters, initials walls and soft pastel arrangements that set an intimate, romantic tone for the beginning of the celebrations.",
    highlights: ["Ring platter florals", "Initials walls", "Pastel stage décor"],
    photo: photos.ringsRoses,
    detail: photos.peonyPink,
  },
  {
    slug: "reception",
    name: "Reception Stages",
    kicker: "An entrance to remember",
    description:
      "Grand floral backdrops, sofa-side arrangements, table centrepieces and ceiling installations that read beautifully on camera and under stage lighting.",
    highlights: ["Stage backdrops", "Table centrepieces", "Ceiling installations"],
    photo: photos.receptionHall,
    detail: photos.receptionTable,
  },
  {
    slug: "haldi-mehendi",
    name: "Haldi & Mehendi",
    kicker: "Saffron, laughter and colour",
    description:
      "Marigold drops, genda curtains, floral jhoolas and canopy umbrellas in sunny yellows and festive oranges — splash-proof and easy to clean after the haldi fun.",
    highlights: ["Marigold curtains", "Floral jhoolas", "Splash-proof florals"],
    photo: photos.marigoldHanging,
    detail: photos.mehendiHands,
  },
  {
    slug: "birthday",
    name: "Birthday Parties",
    kicker: "Every year, a little more beautiful",
    description:
      "Floral balloon garlands, cake-table backdrops, number walls and dessert-table posies for milestone birthdays and first-birthday celebrations.",
    highlights: ["Balloon & flower garlands", "Cake-table backdrops", "Number walls"],
    photo: photos.partyBalloons,
    detail: photos.heartBouquet,
  },
  {
    slug: "corporate",
    name: "Corporate Events",
    kicker: "Brand-perfect florals",
    description:
      "Lobby installations, conference stage florals, award-night centrepieces and retail windows, colour-matched to your brand guidelines and supplied at scale.",
    highlights: ["Brand colour matching", "Stage & lobby florals", "Bulk supply at scale"],
    photo: photos.flowerAtelier,
    detail: photos.floralNoir,
  },
  {
    slug: "home",
    name: "Home Celebrations",
    kicker: "Festive at heart",
    description:
      "Griha pravesh torans, puja-room florals, Diwali urli arrangements and anniversary surprises — reusable season after season.",
    highlights: ["Door torans", "Puja-room florals", "Urli arrangements"],
    photo: photos.tableFlorals,
    detail: photos.tulipsVase,
  },
];

/* ───────────────────────── Gallery ───────────────────────── */

export const galleryFilters = [
  "All",
  "Weddings",
  "Mandap",
  "Stage Decoration",
  "Floral Arrangements",
  "Parties",
  "Custom Designs",
] as const;

export type GalleryFilter = (typeof galleryFilters)[number];

export type GalleryItem = {
  id: string;
  title: string;
  place: string;
  tags: Exclude<GalleryFilter, "All">[];
  photo: Photo;
};

export const gallery: GalleryItem[] = [
  { id: "g1", title: "Rose-dome aisle", place: "Udaipur", tags: ["Weddings", "Stage Decoration"], photo: photos.aisleFloral },
  { id: "g2", title: "Ivory canopy mandap", place: "Jaipur", tags: ["Mandap", "Weddings"], photo: photos.mandapGold },
  { id: "g3", title: "Peach garden bouquet", place: "Mumbai", tags: ["Floral Arrangements"], photo: photos.bouquetPeach },
  { id: "g4", title: "Petal-shower exit", place: "Goa", tags: ["Weddings"], photo: photos.coupleConfetti },
  { id: "g5", title: "Reception centrepieces", place: "Delhi", tags: ["Stage Decoration"], photo: photos.receptionHall },
  { id: "g6", title: "Haldi marigold drops", place: "Ahmedabad", tags: ["Mandap", "Custom Designs"], photo: photos.marigoldHanging },
  { id: "g7", title: "Orchid table spray", place: "Bengaluru", tags: ["Floral Arrangements", "Custom Designs"], photo: photos.orchidWhite },
  { id: "g8", title: "Garden pavilion", place: "Lonavala", tags: ["Mandap", "Stage Decoration"], photo: photos.gazeboFloral },
  { id: "g9", title: "Birthday balloon garland", place: "Pune", tags: ["Parties"], photo: photos.partyBalloons },
  { id: "g10", title: "Golden-hour bridal posy", place: "Rishikesh", tags: ["Weddings", "Floral Arrangements"], photo: photos.bouquetMoody },
  { id: "g11", title: "Draped barn reception", place: "Coorg", tags: ["Stage Decoration", "Parties"], photo: photos.barnReception },
  { id: "g12", title: "Jasmine & marigold strings", place: "Chennai", tags: ["Custom Designs"], photo: photos.jasmineMarket },
  { id: "g13", title: "Noir cocktail florals", place: "Hyderabad", tags: ["Parties", "Custom Designs"], photo: photos.floralNoir },
  { id: "g14", title: "Mehendi details", place: "Surat", tags: ["Weddings"], photo: photos.mehendiHands },
  { id: "g15", title: "Banquet table runner", place: "Kolkata", tags: ["Floral Arrangements", "Parties"], photo: photos.tableFlorals },
  { id: "g16", title: "Black-tie reception tables", place: "Chandigarh", tags: ["Stage Decoration"], photo: photos.receptionTable },
  { id: "g17", title: "Poolside portraits", place: "Jodhpur", tags: ["Weddings"], photo: photos.couplePoolside },
  { id: "g18", title: "Blush peony hand-tied", place: "Indore", tags: ["Floral Arrangements"], photo: photos.bouquetWrapped },
];

/* ───────────────────────── Testimonials ─────────────────────────
   Sample testimonials for layout. Replace with genuine client reviews
   (with their permission) before launch. */

export const testimonials = [
  {
    quote:
      "Our mandap looked like it had been picked that morning — and it was all artificial. Guests kept touching the jasmine to check. Florévia delivered 1,200 stems a week early.",
    name: "Aditi & Karan",
    role: "Wedding · Jaipur",
  },
  {
    quote:
      "As planners we need consistency across ten events a season. Same colour, same fullness, every single order. That reliability is why Florévia is our first call.",
    name: "Studio Saptapadi",
    role: "Wedding planners · Mumbai",
  },
  {
    quote:
      "They colour-matched our brand pink exactly and reused the installation across three city launches. Beautiful work and the most patient team.",
    name: "Meher R.",
    role: "Brand events lead · Bengaluru",
  },
];

/* ───────────────────────── Why us ───────────────────────── */

export const reasons = [
  {
    title: "Indistinguishable from fresh",
    body: "Real-touch petals, hand-painted veining and natural stem curves — our florals photograph like the real thing, under daylight and stage light alike.",
    photo: photos.peonyPink,
  },
  {
    title: "Bulk supply, consistent quality",
    body: "From 50 stems to 50,000. Every batch is colour-checked against your sample so the hundredth garland matches the first.",
    photo: photos.flowerAtelier,
  },
  {
    title: "Designed for your colour story",
    body: "Send us your invitation, lehenga swatch or brand guidelines. We match tones and build arrangements around your palette.",
    photo: photos.dahliaBlush,
  },
  {
    title: "Reusable, sustainable, worry-free",
    body: "No wilting in the summer heat, no pollen, no water. Florals that last season after season — and pay for themselves.",
    photo: photos.orchidBlush,
  },
];

/* Placeholder figures — replace with the business's real numbers before launch. */
export const stats = [
  { value: 1200, suffix: "+", label: "Celebrations dressed" },
  { value: 450, suffix: "+", label: "Floral designs in stock" },
  { value: 28, suffix: "", label: "States delivered to" },
  { value: 98, suffix: "%", label: "Repeat planner orders" },
];
