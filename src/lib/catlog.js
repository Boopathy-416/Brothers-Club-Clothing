const C = {
  black: { name: "Black", hex: "#1c1c1c" },
  navy: { name: "Navy", hex: "#1f2a44" },
  grey: { name: "Grey", hex: "#8a8a88" },
  olive: { name: "Olive", hex: "#5b5f3a" },
  beige: { name: "Beige", hex: "#d6c6a8" },
  white: { name: "White", hex: "#ffffff" },
  charcoal: { name: "Charcoal", hex: "#3a3a3a" },
  "light-grey": { name: "Light Grey", hex: "#c2c2c2" },
  "slate-blue": { name: "Slate Blue", hex: "#788394" },
  "charcoal-grey": { name: "Charcoal Grey", hex: "#51545c" },
  "royal-blue": { name: "Royal Blue", hex: "#23477d" },
  "copper-brown": { name: "Copper Brown", hex: "#a57550" },
  "slate-grey": { name: "Slate Grey", hex: "#65717d" },
  "dusty-pink": { name: "Dusty Pink", hex: "#a37c87" },
  green: { name: "Green", hex: "#45934e" },
  "ocean-blue": { name: "Ocean Blue", hex: "#456a9b" },
  "mustard-gold": { name: "Mustard Gold", hex: "#c6a05a" },
  "camel-brown": { name: "Camel Brown", hex: "#b79b6b" },
};

function colour(key, image) {
  return { ...C[key], image };
}

function seededStock(code, colours, sizes) {
  const stock = {};

  let seed = [...code].reduce((a, ch) => a + ch.charCodeAt(0), 0);

  for (const c of colours) {
    for (const s of sizes) {
      seed = (seed * 9301 + 49297) % 233280;

      const n = Math.floor((seed / 233280) * 420);

      stock[`${c.name}|${s}`] = n < 30 ? 0 : n;
    }
  }

  return stock;
}

const seeds = [
  {
    code: "BC-FP-101",
    slug: "king-roma-premium-formal-pant",
    name: "King Roma Premium Formal Pant",
    category: "formal",
    styleType: "Slim Fit Formal",
    fabric: "Premium Lycra Blend",
    gsm: 240,
    description:
      "Our signature formal trouser. A soft, wrinkle-resistant lycra blend with four-way stretch, a clean flat front and a tapered slim leg that holds its crease from morning to evening.",
    highlights: [
      "Four-way stretch",
      "Wrinkle resistant",
      "Flat front, slim taper",
      "Hook-and-bar closure",
    ],
    colours: [
      colour("black", "/images/p-kingroma-black.png"),
      colour("navy", "/images/p-kingroma-navy.png"),
      colour("grey", "/images/p-kingroma-grey.png"),
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    moq: 24,
    gallery: ["/images/p-detail-waist.png", "/images/cat-formal.png"],
    availability: "in-stock",
    featured: true,
    isNew: false,
  },
  {
    code: "BC-FP-104",
    slug: "king-roma-slim-fit-formal",
    name: "King Roma Slim Fit Formal",
    category: "formal",
    styleType: "Extra Slim Formal",
    fabric: "Poly Viscose Lycra",
    gsm: 230,
    description:
      "A sharper, narrower cut of the King Roma line for younger retail customers. Lightweight poly-viscose with lycra for movement and a smooth, matte finish.",
    highlights: [
      "Extra slim leg",
      "Matte finish",
      "Lightweight",
      "Side slant pockets",
    ],
    colours: [
      colour("navy", "/images/p-kingroma-navy.png"),
      colour("black", "/images/p-kingroma-black.png"),
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    moq: 24,
    gallery: ["/images/p-detail-waist.png"],
    availability: "in-stock",
    featured: false,
    isNew: true,
  },
  {
    code: "BC-FP-110",
    slug: "executive-stretch-trouser",
    name: "Executive Stretch Trouser",
    category: "formal",
    styleType: "Regular Fit Formal",
    fabric: "Cotton Lycra Twill",
    gsm: 260,
    description:
      "A comfortable regular-fit trouser in a structured cotton-lycra twill. Generous through the seat and thigh with extended sizes up to 6XL.",
    highlights: [
      "Regular comfort fit",
      "Extended sizes to 6XL",
      "Durable twill",
      "Double-stitched seams",
    ],
    colours: [
      colour("grey", "/images/p-kingroma-grey.png"),
      colour("black", "/images/p-kingroma-black.png"),
    ],
    sizes: ["M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"],
    moq: 36,
    gallery: ["/images/p-detail-waist.png", "/images/cat-formal.png"],
    availability: "low-stock",
    featured: true,
    isNew: false,
  },
  {
    code: "BC-TP-215",
    slug: "ottoman-cargo-track-pant",
    name: "Ottoman Cargo Track Pant",
    category: "track-pants", // formal | track-pants | shorts | t-shirts
    styleType: "Track Pant",
    fabric: "Ottoman Fabric",
    gsm: 240,
    description:
      "Plain open-leg ottoman cargo track pant built for everyday wholesale retail.",
    highlights: [
      "Plain open leg",
      "Cargo side pockets",
      "Durable ottoman weave",
      "Elastic waist with drawcord",
    ],
    colours: [
      colour("black", "/images/p-ottoman-black.png"),
      colour("navy", "/images/p-ottoman-navy.png"),
    ],
    sizes: ["L", "XL", "2XL", "3XL"],
    moq: 20,
    gallery: [],
    availability: "in-stock", // in-stock | low-stock | made-to-order | out-of-stock
    featured: false,
    isNew: true,
  },
  {
    code: "BC-TP-201",
    slug: "KingRoma-lycra-track-pant",
    name: "King Roma Lycra Track Pant",
    category: "track-pants",
    styleType: "Track Pant",
    fabric: "Polyester Lycra",
    gsm: 300,
    description:
      "A quick-dry polyester lycra track pant with a contrast side stripe, zip pockets and a tapered leg. A dependable best seller for sportswear counters.",
    highlights: [
      "Quick dry",
      "Zip side pockets",
      "Plan Leg Open",
      "Elastic waist with drawcord",
    ],
    colours: [
      colour("black", "/images/p-track-black.png"),
      colour("navy", "/images/cat-track.png"),
    ],
    sizes: ["L ", "XL", "2XL", "3XL", "4XL", " 5XL"],
    moq: 18,
    gallery: ["/images/cat-track.png"],
    availability: "in-stock",
    featured: true,
    isNew: false,
  },
  {
    code: "BC-TP-205",
    slug: "core-fleece-jogger",
    name: "Core Fleece Jogger",
    category: "track-pants",
    styleType: "Jogger",
    fabric: "Cotton Fleece",
    gsm: 280,
    description:
      "A brushed cotton fleece jogger with ribbed cuffs and a soft hand-feel. Built for lounge and winter season retail.",
    highlights: [
      "Brushed inner fleece",
      "Ribbed cuffs",
      "Deep side pockets",
      "Drawstring waist",
    ],
    colours: [
      colour("grey", "/images/p-track-grey.png"),
      colour("charcoal", "/images/p-track-black.png"),
    ],
    sizes: ["M", "L", "XL", "2XL", "3XL"],
    moq: 30,
    gallery: [],
    availability: "made-to-order",
    featured: false,
    isNew: true,
  },
  {
    code: "BC-CJ-301",
    slug: "urban-cargo-jogger",
    name: "Urban Cargo Jogger",
    category: "track-pants",
    styleType: "Cargo Jogger",
    fabric: "Cotton Spandex Twill",
    gsm: 250,
    description:
      "A utility cargo jogger with flap side pockets, an elasticated cuff and a relaxed tapered fit. Rugged cotton-spandex twill for street style.",
    highlights: [
      "Six-pocket utility build",
      "Elastic cuffs",
      "Relaxed taper",
      "Garment washed",
    ],
    colours: [
      colour("olive", "/images/p-cargo-olive.png"),
      colour("navy", "/images/cat-track.png"),
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    moq: 24,
    gallery: [],
    availability: "in-stock",
    featured: true,
    isNew: true,
  },

  // shorts here ---------------------------------------------------------------------------------------------------------------

  {
    code: "BC-SH-401",
    slug: "4-Way-stretch-Lycra-short",
    name: "4-Way Lycra Short",
    category: "shorts",
    styleType: "4-Way Short",
    fabric: "4-Way Stretch Lycra",
    gsm: 250,
    description:
      "Designed for modern, high-comfort shirting, this 4-way stretch Lycra fabric combines a luxuriously soft drape with superior elasticity. Its crosswise and lengthwise stretch allows tailors and designers to craft sleek, slim-fit, or regular-fit shirts that offer total freedom of movement while resisting creases and retaining their crisp structure.",
    highlights: [
      "True 4-Way Stretch",
      "Wrinkle-Resistant & Easy Care",
      "Breathable & Moisture-Wicking",
      "Shape Retention",
    ],
    colours: [
      colour(
        "light-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980124/Minimal_Studio_Portrait_of_an_Athlete-1.png",
      ),
      colour(
        "slate-blue",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980378/Athletic_White_Tee_and_Slate_Shorts-2.png",
      ),
      colour(
        "black",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980378/Athletic_Black_Shorts_with_Monogram-3.png",
      ),
      colour(
        "beige",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980378/Minimalist_Khaki_Athletic_Shorts_Look-4.png",
      ),
      colour(
        "charcoal-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980377/Clean_Athleticwear_Studio_Portrait-5.png",
      ),
      colour(
        "olive",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980375/Casual_Olive_Shorts_Studio_Portrait-6.png",
      ),
      colour(
        "royal-blue",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980650/Royal_Blue_Athletic_Shorts_Studio_Portrait.png",
      ),
      colour(
        "navy",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980650/Navy_Shorts_Studio_Product_Shot.png",
      ),
    ],

    sizes: ["L", "XL", "2XL", "3XL", "4XL", "5XL"],
    moq: 24,
    gallery: [
      "https://res.cloudinary.com/lnt5chca/image/upload/v1796980375/Casual_Olive_Shorts_Studio_Portrait-6.png",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796980650/Royal_Blue_Athletic_Shorts_Studio_Portrait.png",
         "https://res.cloudinary.com/lnt5chca/image/upload/v1796980377/Clean_Athleticwear_Studio_Portrait-5.png",
         
    ],
    availability: "in-stock",
    featured: true,
    isNew: true,
  },

  {
    code: "BC-SH-402",
    slug: "valentino-football-printed-shorts",
    name: "Valentino Football Printed Shorts",
    category: "shorts",
    styleType: "Football Graphic Printed Shorts",
    fabric: "Valentino",
    gsm: 200,

    description:
      "Upgrade your casualwear collection with Brothers Club Valentino football printed shorts. Crafted from 200 GSM Valentino fabric, these shorts feature an energetic all-over football graphic design with contrasting colour accents. The full elastic waistband and adjustable drawstring provide a comfortable fit for everyday activities, casual outings and sports-inspired styling. Available in six attractive printed colour variants, designed for wholesale menswear retailers.",

    highlights: [
      "Premium Valentino Fabric",
      "200 GSM Fabric Construction",
      "All-Over Football Graphic Print",
      "Full Elastic Waistband",
      "Adjustable Drawstring",
      "Comfortable Regular Fit",
      "Straight-Leg Opening",
      "Sports-Inspired Casualwear",
      "Available in 6 Printed Colour Variants",
    ],

    colours: [
      colour("copper-brown", "https://res.cloudinary.com/lnt5chca/image/upload/v1796983934/Graffiti_Goal_Football_Shorts-1.png"),
      colour("slate-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Goalkeeper_Graphic_Soccer_Shorts-2.png"),
      colour("dusty-pink", "https://res.cloudinary.com/lnt5chca/image/upload/v1796983932/GOAL_Graffiti_Football_Shorts-3.png"),
      colour("green", "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Goal-Print_Soccer_Shorts-4.png"),
      colour("ocean-blue", "https://res.cloudinary.com/lnt5chca/image/upload/v1796983938/Graffiti_Goal_Football_Shorts_Flat_Lay-5.png"),
      colour("mustard-gold", "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Bold_Goal_Soccer_Shorts-6.png"),
    ],

    sizes: ["M", "L", "XL", "2XL"],
    moq: 19,

    gallery: [
      "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Goalkeeper_Graphic_Soccer_Shorts-2.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Bold_Goal_Soccer_Shorts-6.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1796983934/Graffiti_Goal_Football_Shorts-1.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1796983938/Graffiti_Goal_Football_Shorts_Flat_Lay-5.png",
    ],

    availability: "in-stock",
    featured: false,
    isNew: false,
  },


  {
  code: "BC-SH-403",
  slug: "imported-ns-solid-shorts",
  name: "Premium Imported NS Shorts",
  category: "shorts",
  styleType: "Solid Plain Shorts",
  fabric: "Imported NS Fabric",
  gsm: 180,

  description:
    "Experience everyday comfort and modern styling with Brothers Club premium imported NS fabric shorts. Featuring a smooth fabric finish, solid colours, a full elastic waistband and an adjustable black drawstring, these shorts offer a comfortable regular fit. The signature 3D puff-print logo adds a distinctive premium touch. Ideal for casual wear, leisurewear and everyday activities, this collection is designed for wholesale menswear retailers.",

  highlights: [
    "Premium Imported NS Fabric",
    "Smooth Fabric Finish",
    "Solid Plain Colour Design",
    "Full Elastic Waistband Grip",
    "Adjustable Black Drawstring",
    "Signature 3D Puff Print Logo",
    "Comfortable Regular Fit",
    "Straight-Leg Opening",
    "Available in 6 Premium Colours",
  ],

  colours: [
    colour("charcoal-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1796985790/Minimalist_Athleticwear_Studio.png"),
    colour("light-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1796985787/Minimalist_Athletic_Fashion_Portrait-2.png"),
    colour("olive", "https://res.cloudinary.com/lnt5chca/image/upload/v1796985789/Minimal_Athleisure_Studio_Portrait-3.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1796985784/Athletic_Man_in_White_Tee_and_Shorts-4.png"),
    colour("camel-brown", "https://res.cloudinary.com/lnt5chca/image/upload/v1796985784/Casual_Portrait_in_Tan_Shorts-5.png"),
    colour("navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1796985783/Athletic_Man_in_Casual_Athleisure_Outfit-6.png"),
  ],

  sizes: ["L", "XL", "2XL", "3XL"],
  moq: 34,

  gallery: [
    "https://res.cloudinary.com/lnt5chca/image/upload/v1796985786/Minimalist_Athletic_Fashion_Portrait-1.png",
    "https://res.cloudinary.com/lnt5chca/image/upload/v1796985788/Minimalist_Athletic_Fashion_Portrait-4.png",
    "https://res.cloudinary.com/lnt5chca/image/upload/v1796985791/Minimalist_Athleticwear_Studio-1.png",
    "https://res.cloudinary.com/lnt5chca/image/upload/v1796985792/Minimalist_Athleticwear_Studio-2.png",
    "https://res.cloudinary.com/lnt5chca/image/upload/v1796985793/Minimalist_Athleticwear_Studio-3.png",
  ],

  availability: "in-stock",
  featured: false,
  isNew: true,
},

{
  code: "BC-SH-404",
  slug: "ottoman-short",
  name: "Ottoman Premium Shorts",
  category: "shorts",
  styleType: "Solid Plain Textured Shorts",
  fabric: "Ottoman Fabric",
  gsm: 220,
  description:
    "Premium Ottoman fabric shorts featuring subtle raised horizontal ribs that add visual depth and a modern, upscale finish. Designed with a comfortable elastic waistband, practical side pockets, straight-leg styling and the signature Brothers Club 3D buff print logo. Ideal for everyday casual wear, leisure and relaxed styling.",
  highlights: [
    "Premium Ottoman Fabric",
    "Subtle Raised Horizontal Rib Texture",
    "Comfortable Elastic Waistband",
    "Functional Side Pockets",
    "Signature 3D Buff Print Logo",
    "Solid Plain Straight-Leg Design",
    "Available in 4 Premium Colours",
    "Extended Sizes M to 5XL",
  ],
  colours: [
    colour("light-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1796987233/Light_Grey_Athletic_Shorts_Flat_Lay.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1796987219/Black_Brothers_Club_Athletic_Shorts.png"),
    colour("navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1796987220/ChatGPT_Image_Dec_11_2026_04_30_40_PM.png"),
    colour("slate-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1796987220/Slate_Grey_Brothers_Club_Shorts.png"),
  ],
  sizes: ["M", "L", "XL", "2XL", "3XL", "4XL", "5XL"],
  moq: 20,
  gallery: [
    "https://res.cloudinary.com/lnt5chca/image/upload/v1796987370/Black_Ribbed_Athletic_Shorts_Showcase.png",
    "https://res.cloudinary.com/lnt5chca/image/upload/v1796987220/ChatGPT_Image_Dec_11_2026_04_30_40_PM.png",
    // "/images/p-ottoman-waistband.png",
    // "/images/p-ottoman-texture.png",
    // "/images/p-ottoman-buff-logo.png",
  ],
  availability: "in-stock",
  featured: true,
  isNew: false,
},



  // Tshirt here ---------------------------------------------------------------------------------------------------------------

  {
    code: "BC-TS-501",
    slug: "essential-crew-tee",
    name: "Essential Crew Tee",
    category: "t-shirts",
    styleType: "Crew Neck T-Shirt",
    fabric: "100% Combed Cotton Bio-Washed",
    gsm: 180,
    description:
      "A refined everyday crew neck in bio-washed combed cotton. Pre-shrunk, colour fast and finished with a taped neckline.",
    highlights: [
      "Bio-washed combed cotton",
      "Pre-shrunk",
      "Taped neckline",
      "Colour fast",
    ],
    colours: [
      colour("white", "/images/p-tee-white.png"),
      colour("charcoal", "/images/cat-tshirts.png"),
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"],
    moq: 48,
    gallery: ["/images/cat-tshirts.png"],
    availability: "in-stock",
    featured: true,
    isNew: false,
  },
  {
    code: "BC-TS-510",
    slug: "classic-pique-polo",
    name: "Classic Pique Polo",
    category: "t-shirts",
    styleType: "Polo T-Shirt",
    fabric: "Cotton Pique",
    gsm: 220,
    description:
      "A structured pique polo with a ribbed collar and two-button placket. Smart enough for uniforms and casual Fridays alike.",
    highlights: [
      "Cotton pique knit",
      "Ribbed collar and cuffs",
      "Two-button placket",
      "Side vents",
    ],
    colours: [colour("navy", "/images/p-polo-navy.png")],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    moq: 36,
    gallery: [],
    availability: "in-stock",
    featured: false,
    isNew: true,
  },
  {
    code: "BC-FP-120",
    slug: "signature-pleated-formal",
    name: "Signature Pleated Formal",
    category: "formal",
    styleType: "Pleated Formal",
    fabric: "Terry Rayon",
    gsm: 250,
    description:
      "A classic single-pleat formal trouser in terry rayon with a fuller leg. Favoured by traditional menswear stores.",
    highlights: [
      "Single front pleat",
      "Fuller leg",
      "Terry rayon drape",
      "Extended waistband",
    ],
    colours: [
      colour("grey", "/images/p-kingroma-grey.png"),
      colour("navy", "/images/p-kingroma-navy.png"),
    ],
    sizes: ["M", "L", "XL", "2XL", "3XL", "4XL"],
    moq: 24,
    gallery: ["/images/p-detail-waist.png"],
    availability: "out-of-stock",
    featured: false,
    isNew: false,
  },
  {
    code: "BC-TP-212",
    slug: "track-pro-tapered-pant",
    name: "Track Pro Tapered Pant",
    category: "track-pants",
    styleType: "Track Pant",
    fabric: "NS Lycra",
    gsm: 200,
    description:
      "A lightweight NS lycra track pant with a slim taper and ankle zips. Ideal for gyms, sportswear and school uniform retailers.",
    highlights: [
      "Ankle zips",
      "Slim taper",
      "Lightweight NS lycra",
      "Anti-pilling",
    ],
    colours: [
      colour("navy", "/images/cat-track.png"),
      colour("black", "/images/p-track-black.png"),
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    moq: 30,
    gallery: [],
    availability: "in-stock",
    featured: false,
    isNew: false,
  },
];

export const SEED_PRODUCTS = seeds.map((s, i) => ({
  ...s,
  id: `p${String(i + 1).padStart(3, "0")}`,
  published: true,
  createdAt: s.createdAt ?? `2026-0${(i % 9) + 1}-1${i % 9}T10:00:00.000Z`,
  stock: seededStock(s.code, s.colours, s.sizes),
}));

export function getSeedProduct(slug) {
  return SEED_PRODUCTS.find((p) => p.slug === slug);
}
