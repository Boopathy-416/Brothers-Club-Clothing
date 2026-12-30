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
  "dark-olive": { name: "Dark Olive", hex: "#303833" },
  "dark-slate": { name: "Dark Slate", hex: "#293344" },
  "petrol-blue": { name: "Petrol Blue", hex: "#285666" },
  "coffee-brown": { name: "Coffee Brown", hex: "#704523" },
  "sage-green": { name: "Sage Green", hex: "#adb1a3" },
  "sky-blue": { name: "Sky Blue", hex: "#afd3ed" },
    "forest-green": { name: "Forest Green", hex: "#3d5b51" },
  "midnight-navy": { name: "Midnight Navy", hex: "#0d2038" },
    "cream-beige": { name: "Cream Beige", hex: "#eddfb5" },
  "deep-blue": { name: "Deep Blue", hex: "#063b69" },
  "ice-blue": { name: "Ice Blue", hex: "#bed2df" },
  "mint-green": { name: "Mint Green", hex: "#609477" },
  "azure-blue": { name: "Azure Blue", hex: "#0078c5" },
    "silver-grey": { name: "Silver Grey", hex: "#a8b2ba" },
  "chocolate-brown": { name: "Chocolate Brown", hex: "#654d47" },
    "dark-olive": { name: "Dark Olive", hex: "#303833" },
  black: { name: "Black", hex: "#1c1c1c" },
  navy: { name: "Navy", hex: "#1f2a44" },
  "light-grey": { name: "Light Grey", hex: "#c2c2c2" },
  "dark-slate": { name: "Dark Slate", hex: "#293344" },
  "midnight-navy": { name: "Midnight Navy", hex: "#0d2038" },
    "army-green": { name: "Army Green", hex: "#586353" },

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
// {
//   code: "BC-TP-215",
//   slug: "ottoman-cargo-track-pant",
//   name: "Ottoman Cargo Track Pant",
//   category: "track-pants",
//   styleType: "Cargo Track Pant",
//   fabric: "Ottoman Fabric",
//   gsm: 240,

//   description:
//     "Premium 240 GSM Ottoman cargo track pants featuring a distinctive raised horizontal rib texture with a structured and refined finish. Designed with functional cargo side pockets, a comfortable elastic waistband and an adjustable black drawcord. The plain open-leg design provides a relaxed silhouette and comfortable movement. Ideal for everyday casual wear, travel, outdoor activities and contemporary streetwear.",

//   highlights: [
//     "Premium Ottoman Fabric",
//     "240 GSM Textured Knit",
//     "Distinctive Horizontal Rib Texture",
//     "Structured Fabric Finish",
//     "Functional Cargo Side Pockets",
//     "Comfortable Elastic Waistband",
//     "Adjustable Black Drawcord",
//     "Plain Open-Leg Finish",
//     "Solid Plain Colour Design",
//     "Ideal for Casual & Streetwear",
//     "Available in 4 Premium Colours",
//     "Available in Sizes L to 3XL",
//   ],

//   colours: [
//     colour("navy", "/images/p-ottoman-navy.png"),
//     colour("light-grey", "/images/p-ottoman-light-grey.png"),
//     colour("royal-blue", "/images/p-ottoman-royal-blue.png"),
//     colour("black", "/images/p-ottoman-black.png"),
//   ],

//   sizes: ["L", "XL", "2XL", "3XL"],
//   moq: 20,

//   gallery: [
//     // "/images/p-ottoman-cargo-back.png",
//     // "/images/p-ottoman-cargo-waistband.png",
//     // "/images/p-ottoman-cargo-texture.png",
//     // "/images/p-ottoman-cargo-pocket.png",
//     // "/images/p-ottoman-cargo-leg-open.png",
//     // "/images/p-ottoman-cargo-all-colours.png",
//   ],

//   availability: "in-stock",
//   featured: false,
//   isNew: true,
// },

  {
    code: "BC-TP-216",
    slug: "peanut-roma-track-pant",
    name: "Peanut Roma Premium Track Pant",
    category: "track-pants",
    styleType: "Straight Fit Open-Leg Track Pant",
    fabric: "Peanut Roma Fabric",
    gsm: 280,
    description:
      "Premium 280 GSM Peanut Roma track pants featuring a distinctive textured knit with a structured drape and relaxed straight-leg fit. Designed with an elastic waistband, contrasting white tassel drawcords, functional side pockets and stylish football club-inspired badges. The open-leg silhouette delivers a modern streetwear look, ideal for everyday casual wear, travel and relaxed outings.",
    highlights: [
      "Premium Peanut Roma Fabric",
      "280 GSM Structured Textured Knit",
      "Relaxed Straight-Leg Fit",
      "Plain Open-Leg Design",
      "Elastic Waistband with Adjustable Drawcord",
      "Contrasting White Tassel Drawcords",
      "Functional Side Pockets",
      "Football Club-Inspired Badge Design",
      "Modern Casual & Streetwear Styling",
      "Available in 5 Premium Colours",
      "Available in Sizes M to XL",
    ],
    colours: [
      colour(
        "petrol-blue",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798210457/WhatsApp_Image_2026-12-07_at_2.06.21_PM_3.jpg",
      ),
      colour(
        "coffee-brown",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798210456/WhatsApp_Image_2026-12-07_at_2.06.21_PM_2.jpg",
      ),
      colour(
        "sage-green",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798210441/WhatsApp_Image_2026-12-07_at_2.06.21_PM_1.jpg",
      ),
      colour(
        "beige",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798210472/WhatsApp_Image_2026-12-25_at_8.23.53_PM.jpg",
      ),
      colour(
        "sky-blue",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798210441/WhatsApp_Image_2026-12-07_at_2.06.20_PM.jpg",
      ),
    ],
    sizes: ["M", "L", "XL"],
    moq: 15,
    gallery: [
      "https://res.cloudinary.com/lnt5chca/image/upload/v1798210657/WhatsApp_Image_2026-12-07_at_2.06.21_PM.jpg",
      // "/images/p-peanut-roma-waistband.png",
      // "/images/p-peanut-roma-texture.png",
      // "/images/p-peanut-roma-pocket.png",
      // "/images/p-peanut-roma-badge.png",
      // "/images/p-peanut-roma-all-colours.png",
    ],
    availability: "in-stock",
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
  code: "BC-TP-220",
  slug: "ns-jogger-track-pant",
  name: "NS Premium Jogger Track Pant",
  category: "track-pants",
  styleType: "Jogger Track Pant",
  fabric: "NS Stretch Fabric",
  gsm: 180,

  description:
    "Premium 180 GSM NS fabric jogger track pants designed for sports, fitness and everyday activewear. Crafted from lightweight, smooth stretch fabric that provides flexibility and comfortable movement. Featuring a modern tapered fit, elastic ankle cuffs, an adjustable black drawcord waistband and functional side pockets. The signature Brothers Club logo and clean stitching complete the sporty look. Ideal for gym workouts, running, walking, outdoor activities and casual styling.",

  highlights: [
    "Premium NS Stretch Fabric",
    "Lightweight 180 GSM Construction",
    "Smooth & Soft Fabric Finish",
    "Flexible Stretch for Active Movement",
    "Modern Tapered Jogger Fit",
    "Elastic Ankle Cuff Finish",
    "Full Elastic Waistband Grip",
    "Adjustable Black Drawcord",
    "Functional Side Pockets",
    "Signature Brothers Club Logo",
    "Neat Stitching & Clean Finishing",
    "Solid Plain Colour Design",
    "Ideal for Gym, Running & Sportswear",
    "Available in 4 Premium Colours",
    "Available in Sizes L to 2XL",
  ],

  colours: [
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1798470361/29.png"),
    colour("navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798470360/28.png"),
    colour("silver-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1798470359/27.png"),
    colour("dark-slate", "https://res.cloudinary.com/lnt5chca/image/upload/v1798470360/26.png"),
  ],

  sizes: ["L", "XL", "2XL"],
  moq: 15,

  gallery: [
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798470358/23.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798470358/25.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798470358/24.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798470358/22.png",
    // "/images/p-ns-jogger-ankle-cuff.png",
    // "/images/p-ns-jogger-all-colours.png",
  ],

  availability: "in-stock",
  featured: true,
  isNew: true,
},

{
  code: "BC-TP-219",
  slug: "ns-plain-track-pant",
  name: "NS Premium Plain Track Pant",
  category: "track-pants",
  styleType: "Plain Open-Leg Track Pant",
  fabric: "NS Stretch Fabric",
  gsm: 180,

  description:
    "Premium 180 GSM NS fabric track pants designed for active lifestyles, sports and everyday comfort. Crafted from lightweight, smooth stretch fabric that provides flexibility and freedom of movement during physical activities. Featuring a comfortable elastic waistband, one secure zippered side pocket, clean stitching and a plain open-leg finish. The signature Brothers Club 3D puff-print logo adds a distinctive athletic touch. Ideal for gym workouts, running, walking, outdoor sports and casual wear.",

  highlights: [
    "Premium NS Stretch Fabric",
    "Lightweight 180 GSM Construction",
    "Smooth & Soft Fabric Finish",
    "Flexible Stretch for Easy Movement",
    "Comfortable Elastic Waistband",
    "Two Secure Zippered Side Pocket",
    "Signature 3D Puff Print Logo",
    "Neat Stitching & Clean Finishing",
    "Solid Plain Colour Design",
    "Normal Open-Leg Finish",
    "Ideal for Gym & Sports Activities",
    "Suitable for Everyday Activewear",
    "Available in 6 Premium Colours",
    "Available in Sizes M to 2XL",
  ],

  colours: [
    colour("navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798467116/NS-Open-Hem-Model-Navy-Blue.png"),
    colour("slate-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1798467115/BClub-NS-Open-Hem-Slate-Blue.png"),
    colour("silver-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1798467115/BClub-NS-Open-Hem-Light-Grey.png"),
    colour("beige", "https://res.cloudinary.com/lnt5chca/image/upload/v1798467118/NS-Open-Hem-Model-Beige.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1798467117/NS-Open-Hem-Model-Black.png"),
    colour("army-green", "https://res.cloudinary.com/lnt5chca/image/upload/v1798467121/NS-Open-Hem-Model-Olive-Green.png"),
  ],

  sizes: ["M", "L", "XL", "2XL"],
  moq: 24, // Confirm minimum order quantity

  gallery: [
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798467115/BClub-NS-Open-Hem-Beige.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798467116/BClub-NS-Open-Hem-Black.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798467119/BClub-NS-Open-Hem-Olive-Green.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798467115/BClub-NS-Open-Hem-Light-Grey.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798467115/BClub-NS-Open-Hem-Slate-Blue.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798467115/BClub-NS-Open-Hem-Navy-Blue.png",
    // "/images/p-ns-track-all-colours.png",
  ],

  availability: "in-stock",
  featured: true,
  isNew: true,
},

{
  code: "BC-TP-218",
  slug: "popcorn-track-pant",
  name: "Popcorn Premium Track Pant",
  category: "track-pants",
  styleType: "Plain Open-Leg Track Pant",
  fabric: "Popcorn Hosiery Fabric",
  gsm: 220,

  description:
    "Premium 220 GSM Popcorn fabric track pants featuring a distinctive raised knit texture with a refined matte finish. The stretchable hosiery construction provides everyday flexibility and a comfortable, structured drape. Designed with a full elastic waistband, adjustable black drawcord, one secure zippered side pocket and a plain open-leg finish. The signature Brothers Club logo adds a stylish finishing touch. Ideal for everyday casual wear, walking, travel and leisure activities.",

  highlights: [
    "Premium Popcorn Hosiery Fabric",
    "220 GSM Textured Knit",
    "Distinctive Raised Popcorn Texture",
    "Premium Matte Fabric Finish",
    "Flexible Stretch Knit Construction",
    "Conceals Minor Fabric Creases",
    "One Secure Zippered Side Pocket",
    "Full Elastic Waistband Grip",
    "Adjustable Black Drawcord",
    "Signature Brothers Club Logo",
    "Solid Plain Colour Design",
    "Plain Open-Leg Finish",
    "Available in 6 Premium Colours",
    "Extended Sizes L to 5XL",
  ],

  colours: [
    colour("dark-olive", "https://res.cloudinary.com/lnt5chca/image/upload/v1798465284/16.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1798465284/17.png"),
    colour("navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798465286/19.png"),
    colour("light-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1798465284/15.png"),
    colour("dark-slate", "https://res.cloudinary.com/lnt5chca/image/upload/v1798465282/12.png"),
    colour("midnight-navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798465284/14.png"),
  ],

  sizes: ["L", "XL", "2XL", "3XL", "4XL", "5XL"],
  moq: 36,

  gallery: [
    "https://res.cloudinary.com/lnt5chca/image/upload/v1798465281/11.png",
   "https://res.cloudinary.com/lnt5chca/image/upload/v1798465282/10.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798465283/13.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798465283/20.png",
    // "https://res.cloudinary.com/lnt5chca/image/upload/v1798465286/18.png",
    // "/images/p-popcorn-track-leg-open.png",
    // "/images/p-popcorn-track-all-colours.png",
  ],

  availability: "in-stock",
  featured: true,
  isNew: true,
},

{
  code: "BC-TP-217",
  slug: "cotton-matty-cargo-track-pant",
  name: "Cotton Matty Lycra Cargo Track Pant",
  category: "track-pants",
  styleType: "Cargo Track Pant",
  fabric: "Cotton Matty Lycra",
  gsm: 230, // Confirm exact GSM
  description:
    "Premium Cotton Matty Lycra cargo track pants crafted from a breathable, textured pique knit that combines natural cotton comfort with flexible Lycra stretch. Designed with a structured straight-leg fit, dual cargo pockets, a signature emblem badge on the right cargo pocket and a comfortable elastic waistband with an adjustable drawcord. The plain open-leg finish offers a modern, relaxed silhouette ideal for everyday casual wear, travel and streetwear.",
  highlights: [
    "Premium Cotton Matty Lycra Fabric",
    "Breathable Cross-Tuck Pique Knit",
    "Soft & Textured Cotton Finish",
    "Flexible Lycra Stretch",
    "Natural Moisture Absorption",
    "Structured Fit & Comfortable Drape",
    "Dual Flap Cargo Pockets",
    "Signature Emblem on Right Cargo Pocket",
    "Plain Left Cargo Pocket",
    "Functional Side Pockets",
    "Elastic Waistband with Adjustable Drawcord",
    "Straight Fit with Plain Open Leg",
    "Available in 5 Premium Colours",
    "Available in Sizes L to 2XL",
  ],
  colours: [
    colour("light-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1798290895/Lookbook-Stone-Grey.png"),
    colour("forest-green", "https://res.cloudinary.com/lnt5chca/image/upload/v1798290895/Lookbook-Forest-Green.png"),
    colour("dark-slate", "https://res.cloudinary.com/lnt5chca/image/upload/v1798290897/Lookbook-Slate-Grey.png"),
    colour("midnight-navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798290895/Lookbook-Navy-Blue.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1798290894/Lookbook-Black.png"),
  ],
  sizes: ["L", "XL", "2XL"],
  moq: 15, // Confirm MOQ
  gallery: [
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798290897/Lookbook-Slate-Grey.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798290911/Stone-Grey_Cotton_Cargo_Track_Pants.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798291525/Stone_Grey_Cargo_Pocket_with_Club_Badge.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798291534/Stone_Grey_Waistband_with_Braided_Drawcord.png",
    // "/images/p-cotton-matty-leg-open.png",
    // "/images/p-cotton-matty-all-colours.png",
  ],
  availability: "in-stock",
  featured: true,
  isNew: true,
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
      colour(
        "copper-brown",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796983934/Graffiti_Goal_Football_Shorts-1.png",
      ),
      colour(
        "slate-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Goalkeeper_Graphic_Soccer_Shorts-2.png",
      ),
      colour(
        "dusty-pink",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796983932/GOAL_Graffiti_Football_Shorts-3.png",
      ),
      colour(
        "green",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Goal-Print_Soccer_Shorts-4.png",
      ),
      colour(
        "ocean-blue",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796983938/Graffiti_Goal_Football_Shorts_Flat_Lay-5.png",
      ),
      colour(
        "mustard-gold",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796983931/Bold_Goal_Soccer_Shorts-6.png",
      ),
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
    code: "BC-SH-406",
    slug: "popcorn-short",
    name: "Popcorn Premium Shorts",
    category: "shorts",
    styleType: "Solid Plain Textured Shorts",
    fabric: "Popcorn 4-Way Stretch Polyester-Spandex",
    gsm: 220,
    description:
      "Premium Popcorn fabric shorts featuring a distinctive textured knit with 4-way stretch for enhanced flexibility and everyday comfort. Crafted from a 220 GSM polyester-spandex blend for a structured fit and excellent shape recovery. Designed with an adjustable drawstring waistband, one secure zippered pocket and one easy-access open pocket. Ideal for sportswear, gym sessions, travel and everyday casual wear.",
    highlights: [
      "Premium Popcorn Textured Fabric",
      "220 GSM Structured Knit",
      "4-Way Stretch Technology",
      "Polyester-Spandex Blend",
      "Enhanced Flexibility & Shape Recovery",
      "Elastic Waistband with Adjustable Drawstring",
      "One Secure Zippered Side Pocket",
      "One Easy-Access Open Side Pocket",
      "Solid Plain Straight-Leg Design",
      "Available in 6 Premium Colours",
      "Available in Sizes L to 3XL",
    ],
    colours: [
      colour(
        "dark-olive",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798189638/Olive_moss_green_textured_athletic_shorts-5.png",
      ),
      colour(
        "navy",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798189634/Washed_Navy_Textured_Athletic_Shorts-6.png",
      ),
      colour(
        "light-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798189633/Pale_pearl_gray_shorts_studio_portrait-10.png",
      ),
      colour(
        "beige",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798189636/Textured_sand_athletic_shorts-7.png",
      ),
      colour(
        "black",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798189643/Charcoal_textured_shorts_studio_portrait-8.png",
      ),
      colour(
        "dark-slate",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1798189638/Textured_Blue_Slate_Shorts_Studio_Portrait-2.png",
      ),
    ],
    sizes: ["L", "XL", "2XL", "3XL"],
    moq: 30,
    gallery: [
      "https://res.cloudinary.com/lnt5chca/image/upload/v1798189643/Pale_Pearl_Grey_Textured_Shorts_Flat_Lay-9.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1798189637/Moss_green_textured_shorts-3.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1798189642/Slate_Grey_Textured_Shorts.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1798189636/Washed_navy_textured_shorts_with_BC_emblem-4.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1798189631/Charcoal_black_textured_shorts_flat_lay-12.png",
      "https://res.cloudinary.com/lnt5chca/image/upload/v1798189633/Pale_sand_beige_textured_shorts-11.png",
      // "/images/p-popcorn-all-colours.png",
    ],
    availability: "in-stock",
    featured: true,
    isNew: true,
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
      colour(
        "charcoal-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796985790/Minimalist_Athleticwear_Studio.png",
      ),
      colour(
        "light-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796985787/Minimalist_Athletic_Fashion_Portrait-2.png",
      ),
      colour(
        "olive",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796985789/Minimal_Athleisure_Studio_Portrait-3.png",
      ),
      colour(
        "black",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796985784/Athletic_Man_in_White_Tee_and_Shorts-4.png",
      ),
      colour(
        "camel-brown",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796985784/Casual_Portrait_in_Tan_Shorts-5.png",
      ),
      colour(
        "navy",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796985783/Athletic_Man_in_Casual_Athleisure_Outfit-6.png",
      ),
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
      colour(
        "light-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796987233/Light_Grey_Athletic_Shorts_Flat_Lay.png",
      ),
      colour(
        "black",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796987219/Black_Brothers_Club_Athletic_Shorts.png",
      ),
      colour(
        "navy",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796987220/ChatGPT_Image_Dec_11_2026_04_30_40_PM.png",
      ),
      colour(
        "slate-grey",
        "https://res.cloudinary.com/lnt5chca/image/upload/v1796987220/Slate_Grey_Brothers_Club_Shorts.png",
      ),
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


{
  code: "BC-SH-407",
  slug: "2-way-lycra-shorts",
  name: "Premium 2-Way Lycra Shorts",
  category: "shorts",
  styleType: "Solid Plain Shorts",
  fabric: "2-Way Stretch Lycra Hosiery",
  gsm: 160,

  description:
    "Premium 160 GSM 2-Way Lycra shorts crafted from lightweight stretch hosiery fabric for everyday comfort and flexibility. The horizontal stretch allows natural movement while maintaining a structured drape and reliable shape recovery. Featuring a smooth fabric finish, full elastic waistband, adjustable inner drawcord and relaxed straight-leg opening. Ideal for daily wear, gym sessions, walking, sports and leisure activities.",

  highlights: [
    "Premium 2-Way Stretch Lycra Fabric",
    "Lightweight 160 GSM Construction",
    "Horizontal Stretch for Easy Movement",
    "Soft & Smooth Fabric Finish",
    "Breathable Knit Construction",
    "Enhanced Shape Retention & Recovery",
    "Full Elastic Waistband Grip",
    "Adjustable Inner Drawcord",
    "Comfortable Regular Fit",
    "Plain Straight-Leg Opening",
    "Solid Plain Colour Design",
    "Available in 5 Premium Colours",
    "Available in Sizes L to 3XL",
  ],

  colours: [
    colour("silver-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1798288312/BClub-Shorts-Silver.png"),
    colour("chocolate-brown", "https://res.cloudinary.com/lnt5chca/image/upload/v1798288312/BClub-Shorts-Chocolate.png"),
    colour("charcoal-grey", "https://res.cloudinary.com/lnt5chca/image/upload/v1798288313/BClub-Shorts-Charcoal.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1798288313/BClub-Shorts-Black.png"),
    colour("navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798288313/BClub-Shorts-Navy.png"),
  ],

  sizes: [ "L", "XL", "2XL", "3XL"],
  moq: 24,

  gallery: [
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798285860/Silver-grey_shorts_with_white_logo.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798285861/Silver_Gray_Shorts_Waistband_Detail.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798285861/Black_B_CLUB_Shorts_on_Cream_Background-3.png",
    // "/images/p-2way-texture.png",
    // "/images/p-2way-logo.png",
    // "/images/p-2way-all-colours.png",
  ],

  availability: "in-stock",
  featured: false,
  isNew: true,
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
  code: "BC-TS-511",
  slug: "mars-slim-fit-polo-tshirt",
  name: "Mars Premium Slim Fit Polo T-Shirt",
  category: "t-shirts",
  styleType: "Slim Fit Polo T-Shirt",
  fabric: "Mars Fabric",
  gsm: 200,
  description:
    "Premium 200 GSM Mars fabric polo T-shirt featuring a structured knit with a smooth finish and a modern slim-fit silhouette. Designed with a classic polo collar, two-button placket, neatly finished sleeve cuffs and the signature Brothers Club chest logo. The lightweight feel and natural knit flexibility make it ideal for everyday casual wear, office styling, uniforms and smart casual occasions.",
  highlights: [
    "Premium Mars Fabric",
    "200 GSM Structured Knit",
    "Modern Slim Fit",
    "Smooth & Refined Fabric Finish",
    "Natural Knit Flexibility",
    "Classic Polo Collar",
    "Two-Button Placket",
    "Short Sleeves with Matching Cuffs",
    "Signature Brothers Club Chest Logo",
    "Solid Plain Colour Design",
    "Ideal for Casual & Smart Casual Wear",
    "Available in 9 Premium Colours",
    "Available in Sizes L to 2XL",
  ],
  colours: [
    colour("cream-beige", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292122/Beige_polo_studio_catalogue_portrait.png"),
    colour("midnight-navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292122/Midnight_navy_shirt_with_white_emblem.png"),
    colour("deep-blue", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292153/Mars-Deep-Blue.png"),
    colour("ice-blue", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292153/Mars-Ice-Blue.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292151/Mars-Black.png"),
    colour("mint-green", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292125/Sage_green_polo_studio_portrait.png"),
    colour("dark-slate", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292150/Mars-Charcoal.png"),
    colour("azure-blue", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292150/Mars-Bright-Blue.png"),
    colour("dusty-pink", "https://res.cloudinary.com/lnt5chca/image/upload/v1798292150/Mars-Dusty-Mauve.png"),
  ],
  sizes: ["L", "XL", "2XL"],
  moq: 27,
  gallery: [
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798292155/Mars-Beige.png",
   "https://res.cloudinary.com/lnt5chca/image/upload/v1798292122/Midnight_navy_shirt_with_white_emblem.png",
    "https://res.cloudinary.com/lnt5chca/image/upload/v1798294063/Beige_ribbed_cuff_on_navy_knit.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798294062/Pale_Sand_Rib-Knit_Collar_Detail.png",
    // "/images/p-mars-sleeve.png",
    // "/images/p-mars-chest-logo.png",
    // "/images/p-mars-all-colours.png",
  ],
  availability: "in-stock",
  featured: true,
  isNew: true,
},


{
  code: "BC-TS-512",
  slug: "mars-slim-fit-pocket-polo-tshirt",
  name: "Mars Premium Slim Fit Polo T-Shirt With Pocket",
  category: "t-shirts",
  styleType: "Slim Fit Pocket Polo T-Shirt",
  fabric: "Mars Fabric",
  gsm: 200,
  description:
    "Premium 200 GSM Mars fabric polo T-shirt featuring a structured knit, smooth finish and modern slim-fit silhouette. Designed with a classic polo collar, two-button placket, matching sleeve cuffs and a functional left chest pocket with the signature Brothers Club logo. The convenient chest pocket provides easy access to everyday essentials, while the clean design and natural knit flexibility make it ideal for office wear, uniforms, casual outings and everyday styling.",
  highlights: [
    "Premium Mars Fabric",
    "200 GSM Structured Knit",
    "Modern Slim Fit",
    "Smooth & Refined Fabric Finish",
    "Natural Knit Flexibility",
    "Classic Polo Collar",
    "Two-Button Placket",
    "Functional Left Chest Pocket",
    "Convenient Mobile Phone Pocket",
    "Signature Brothers Club Pocket Logo",
    "Half Sleeves with Matching Cuffs",
    "Solid Plain Colour Design",
    "Ideal for Office & Casual Wear",
    "Available in 9 Premium Colours",
    "Available in Sizes L to 2XL",
  ],
  colours: [
    colour("cream-beige", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293769/Mars-Pocket-Beige.png"),
    colour("midnight-navy", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293768/Mars-Pocket-Midnight-Navy.png"),
    colour("deep-blue", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293766/Mars-Pocket-Deep-Blue.png"),
    colour("ice-blue", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293767/Mars-Pocket-Ice-Blue.png"),
    colour("black", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293765/Mars-Pocket-Black.png"),
    colour("mint-green", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293765/Mars-Pocket-Sage-Green.png"),
    colour("dark-slate", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293766/Mars-Pocket-Charcoal.png"),
    colour("azure-blue", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293765/Mars-Pocket-Bright-Blue.png"),
    colour("dusty-pink", "https://res.cloudinary.com/lnt5chca/image/upload/v1798293763/Mars-Pocket-Dusty-Mauve.png"),
  ],
  sizes: ["L", "XL", "2XL"],
  moq: 27,
  gallery: [
    // "/images/p-mars-pocket-back.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798294063/Beige_piqu%C3%A9_pocket_with_matte_black_phone.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798294063/Beige_ribbed_cuff_on_navy_knit.png",
     "https://res.cloudinary.com/lnt5chca/image/upload/v1798294062/Pale_Sand_Rib-Knit_Collar_Detail.png",
    // "/images/p-mars-pocket-sleeve-cuff.png",
    // "/images/p-mars-pocket-phone.png",
    // "/images/p-mars-pocket-logo.png",
    // "/images/p-mars-pocket-all-colours.png",
  ],
  availability: "in-stock",
  featured: true,
  isNew: true,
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
