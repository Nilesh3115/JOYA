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
    images: ["assets/product/Product1.jpeg","assets/product/Product1.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/40179571/pexels-photo-40179571.jpeg","https://images.pexels.com/photos/40750468/pexels-photo-40750468.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product2.jpeg","assets/product/Product2.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/16055241/pexels-photo-16055241.jpeg","https://images.pexels.com/photos/7541804/pexels-photo-7541804.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product3.jpeg","assets/product/Product3.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/3266700/pexels-photo-3266700.jpeg","https://images.pexels.com/photos/5737277/pexels-photo-5737277.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product4.jpeg","assets/product/Product4.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/10845718/pexels-photo-10845718.jpeg","https://images.pexels.com/photos/34444129/pexels-photo-34444129.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product5.jpeg","assets/product/Product5.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/17368723/pexels-photo-17368723.jpeg","https://images.pexels.com/photos/34511063/pexels-photo-34511063.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product6.jpeg","assets/product/Product6.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/41666724/pexels-photo-41666724.jpeg","https://images.pexels.com/photos/12217210/pexels-photo-12217210.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product7.jpeg","assets/product/Product7.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/11447083/pexels-photo-11447083.jpeg","https://images.pexels.com/photos/32480610/pexels-photo-32480610.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product8.jpeg","assets/product/Product8.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/21787515/pexels-photo-21787515.jpeg","https://images.pexels.com/photos/6642888/pexels-photo-6642888.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/1.jpg","assets/product/Product9.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/7541804/pexels-photo-7541804.jpeg","https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product10.jpeg","assets/product/Product10.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/34444202/pexels-photo-34444202.jpeg","https://images.pexels.com/photos/40981731/pexels-photo-40981731.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product11.jpeg","assets/product/Product11.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg","https://images.pexels.com/photos/16055230/pexels-photo-16055230.jpeg"]     // shown until your own photos are in /assets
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
    images: ["assets/product/Product12.jpeg","assets/product/Product12.1.jpeg"],
    demoImages: ["https://images.pexels.com/photos/32988685/pexels-photo-32988685.jpeg","https://images.pexels.com/photos/24815712/pexels-photo-24815712.jpeg"]     // shown until your own photos are in /assets
  }
];

/* Homepage spotlight: choose a product id. */
const SPOTLIGHT = {
  id: "JY-02",
  images: [
    "assets/product/1.jpg",
    "assets/product/2.jpg",
    "assets/product/3.jpg",
    "assets/product/4.jpeg",
    "assets/product/5.jpeg",
    "assets/product/6.jpeg"
  ],
  demoImages: [
    "https://monaco-bliss.myshopify.com/cdn/shop/files/05-_arrings-hover.jpg?v=1692266353&width=900",
    "https://monaco-bliss.myshopify.com/cdn/shop/files/06-_arrings-hover.jpg?v=1692266626&width=900",
    "https://jewelry-preset.myshopify.com/cdn/shop/files/OrbitRitualYellowGold01_v01.jpg?v=1779269127&width=900",
    "https://images.unsplash.com/photo-1652766540048-de0a878a3266?auto=format&fit=crop&w=900&h=900&q=75",
    "https://images.unsplash.com/photo-1616121341778-0dd435d03d23?auto=format&fit=crop&w=900&h=900&q=75",
    "https://images.unsplash.com/photo-1475179593777-bd12fd56b85d?auto=format&fit=crop&w=900&h=900&q=75"
  ]
};
