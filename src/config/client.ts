export const client = {
  // Business Details
  name: "The Cornish Gardener",
  tagline: "Garden Design | Landscaping | Paving | Planting",
  description: "Professional garden maintenance services in Guildford, Surrey.",
  category: "Garden Maintenance",
  yearEstablished: "2018",

  // Contact
  phone: "07986 896285",
  email: "info@thecornishgardener.co.uk",
  website: "",

  // Location
  address: "Guildford",
  city: "Guildford",
  county: "Surrey",
  postcode: "",
  basedIn: "Guildford, Surrey",

  // People
  founderName: "Isabelle",
  founderSurname: "Webster",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "12",

  // Services
  services: [
    { title: "Garden Maintenance", description: "Regular lawn mowing, hedge trimming and seasonal garden care.", icon: "tree" },
    { title: "Jet Washing", description: "Professional pressure washing for driveways, patios and decking.", icon: "shovel" },
    { title: "Hedge Trimming", description: "Expert hedge cutting and shaping to keep your boundaries neat and tidy.", icon: "wall" },
    { title: "Garden Clearance", description: "Full garden clearances, rubbish removal and site preparation.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio & Fencing" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder (extract real reviews via Chrome MCP separately)
  reviews: [
    { name: "Nina Muir", rating: 5, text: "Ian and Juliette were incredibly helpful. We have a small garden which needed a lot of maintenance. They were very kind and provided a lot of guidance, advice and support. They have done an absolutely wonderful job in our garden.", date: "March 2024" },
    { name: "Carolyn Doig", rating: 5, text: "Ian and Juliette worked very hard to clear our small, overgrown garden. They pulled up weeds and brambles, trimmed shrubs, redefined the lawn and paths and were able to bring the garden back to its former layout. We are very glad we have found them.", date: "March 2025" },
    { name: "Dayal Gunasekera", rating: 5, text: "Ian and Juliette did a great job at our garden in Guildford. They cut, treated and removed an overgrown bamboo area, cut hedges, grass, edging, weeded and did a thorough tidy-up. I have no hesitation in recommending them to anyone.", date: "March 2024" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "The Cornish Gardener | Garden Maintenance in Guildford",
    description: "Professional garden maintenance in Guildford, Surrey. 5-star rated with 12 Google reviews. Call for a free quote.",
  },
};
