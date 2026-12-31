/* JOYA product data: edit names, prices and images here (demo values) */
const WHATSAPP_NUMBER = "91XXXXXXXXXX";   // replace with your number
const INSTAGRAM = "https://www.instagram.com/joyabyp/";

/* [collection name, tile image number] */
const COLLECTIONS = [["Everyday Things",0],["The Statement Edit",11],["Stack & Layer",6],["Little Charms",7]];

const PRODUCTS = [
  {
    id: "JY-01",
    name: "Two-Tone Ring",
    price: 549,            // INR
    category: "Rings",
    collection: 0,        // number from COLLECTIONS below, starting at 0
    badge: "Loved",
    description: "A mixed-tone ring to wear solo or stacked.",
    colours: ["Gold-tone","Silver-tone (ask us)"],
    images: ["assets/Product1.jpg","assets/Product1.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-02",
    name: "Everyday Duo",
    price: 499,            // INR
    category: "Earrings",
    collection: 0,        // number from COLLECTIONS below, starting at 0
    badge: "New",
    description: "An easy pair for every day.",
    colours: [],
    images: ["assets/Product2.jpg","assets/Product2.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1652766540048-de0a878a3266?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1652766540048-de0a878a3266?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-03",
    name: "Sparkle Studs",
    price: 449,            // INR
    category: "Earrings",
    collection: 0,        // number from COLLECTIONS below, starting at 0
    badge: "",
    description: "Clear stone-look studs with quiet shine.",
    colours: [],
    images: ["assets/Product3.jpg","assets/Product3.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1616121341778-0dd435d03d23?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1616121341778-0dd435d03d23?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-04",
    name: "Pearl Pendant",
    price: 599,            // INR
    category: "Charms",
    collection: 3,        // number from COLLECTIONS below, starting at 0
    badge: "Loved",
    description: "A pearl-inspired pendant with a little sparkle.",
    colours: ["Gold-tone","Silver-tone (ask us)"],
    images: ["assets/Product4.jpg","assets/Product4.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1682629846138-7db022565bd5?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1682629846138-7db022565bd5?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-05",
    name: "Beaded Layer",
    price: 649,            // INR
    category: "Necklaces",
    collection: 2,        // number from COLLECTIONS below, starting at 0
    badge: "New",
    description: "A beaded strand made for layering.",
    colours: ["Gold-tone","Silver-tone (ask us)"],
    images: ["assets/Product5.jpg","assets/Product5.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1586115180241-b3e4f01ed837?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1586115180241-b3e4f01ed837?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-06",
    name: "Blush Pearl Set",
    price: 529,            // INR
    category: "Necklaces",
    collection: 1,        // number from COLLECTIONS below, starting at 0
    badge: "",
    description: "A pink pearl-inspired necklace and earring set.",
    colours: [],
    images: ["assets/Product6.jpg","assets/Product6.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1654699991494-892326ee8171?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1654699991494-892326ee8171?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-07",
    name: "Bead Line Necklace",
    price: 699,            // INR
    category: "Necklaces",
    collection: 2,        // number from COLLECTIONS below, starting at 0
    badge: "",
    description: "A beaded strand to layer your way.",
    colours: [],
    images: ["assets/Product7.jpg","assets/Product7.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1589095053205-8fc842336f4a?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1589095053205-8fc842336f4a?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-08",
    name: "Night Out Necklace",
    price: 579,            // INR
    category: "Necklaces",
    collection: 1,        // number from COLLECTIONS below, starting at 0
    badge: "",
    description: "A statement piece for darker outfits.",
    colours: [],
    images: ["assets/Product8.jpg","assets/Product8.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1651160670627-2896ddf7822f?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1651160670627-2896ddf7822f?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-09",
    name: "Soft Shine Studs",
    price: 399,            // INR
    category: "Earrings",
    collection: 0,        // number from COLLECTIONS below, starting at 0
    badge: "",
    description: "Small silver-tone studs.",
    colours: [],
    images: ["assets/Product9.jpg","assets/Product9.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1612225865069-66aff23a15ad?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1612225865069-66aff23a15ad?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-10",
    name: "Silver Mood",
    price: 469,            // INR
    category: "Earrings",
    collection: 3,        // number from COLLECTIONS below, starting at 0
    badge: "New",
    description: "A silver-tone piece with an easy shape.",
    colours: [],
    images: ["assets/Product10.jpg","assets/Product10.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1553018561-d068dedd80b0?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1553018561-d068dedd80b0?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-11",
    name: "Pearl Evening",
    price: 479,            // INR
    category: "Earrings",
    collection: 1,        // number from COLLECTIONS below, starting at 0
    badge: "",
    description: "An earring for dressing up.",
    colours: [],
    images: ["assets/Product11.jpg","assets/Product11.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1763628212781-7d52844cf358?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1763628212781-7d52844cf358?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  },
  {
    id: "JY-12",
    name: "Layer Set",
    price: 749,            // INR
    category: "Necklaces",
    collection: 2,        // number from COLLECTIONS below, starting at 0
    badge: "",
    description: "Necklace and earring styling to mix.",
    colours: [],
    images: ["assets/Product12.jpg","assets/Product12.1.jpg"],
    demoImages: ["https://images.unsplash.com/photo-1608613381851-6a058de0dc11?auto=format&fit=crop&w=900&h=1200&q=75","https://images.unsplash.com/photo-1608613381851-6a058de0dc11?auto=format&fit=crop&w=900&h=1200&q=75&crop=focalpoint&fp-z=1.7"]     // shown until your own photos are in /assets
  }
];

/* Homepage spotlight: choose a product id. Add assets/Spotlight1.jpg to Spotlight6.jpg */
const SPOTLIGHT = {
  id: "JY-02",
  images: [1,2,3,4,5,6].map(n => `assets/Spotlight${n}.jpg`),
  demoImages: [
    "https://monaco-bliss.myshopify.com/cdn/shop/files/05-_arrings-hover.jpg?v=1692266353&width=900",
    "https://monaco-bliss.myshopify.com/cdn/shop/files/06-_arrings-hover.jpg?v=1692266626&width=900",
    "https://jewelry-preset.myshopify.com/cdn/shop/files/OrbitRitualYellowGold01_v01.jpg?v=1779269127&width=900",
    "https://images.unsplash.com/photo-1652766540048-de0a878a3266?auto=format&fit=crop&w=900&h=900&q=75",
    "https://images.unsplash.com/photo-1616121341778-0dd435d03d23?auto=format&fit=crop&w=900&h=900&q=75",
    "https://images.unsplash.com/photo-1475179593777-bd12fd56b85d?auto=format&fit=crop&w=900&h=900&q=75"
  ]
};
