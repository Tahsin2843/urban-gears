import type { Product } from "@/types/product"


export const products: Product[] = [
  {
    slug: "portable-handheld-fan",
    name: "Portable Handheld Fan",
    price: 0, // Replace with your actual selling price
    description:
      "A compact handheld fan designed to keep you comfortable on hot days. Its lightweight design, digital display, and portable size make it a convenient companion for everyday use, travel, and outdoor activities.",

    images: [
      "/images/products/portable-fan/1.webp",
      "/images/products/portable-fan/2.jpg",
      "/images/products/portable-fan/3.jpg",
      "/images/products/portable-fan/4.jpg",
      "/images/products/portable-fan/5.jpg",
      "/images/products/portable-fan/6.jpg",
    ],

    inStock: true,
    featured: true,

    highlights: [
      "Compact and lightweight design for everyday portability",
      "Digital display for checking the fan's battery level",
      "Comfortable handheld design for personal cooling",
      "Convenient for travel, office, school, and outdoor use",
    ],

    infoSections: [
      {
        title: "What to expect?",
        paragraphs: [
          "Stay comfortable throughout the day with a compact handheld fan designed for everyday convenience. Its lightweight body makes it easy to carry wherever you go.",
          "The fan features a circular air outlet, a comfortable handle, and a digital display that shows the battery level. Its portable design makes it suitable for use at home, at work, while travelling, or outdoors.",
          "Keep it in your bag and take it out whenever you need a little extra comfort on a warm day.",
        ],
      },

      {
        title: "Frequently asked questions?",
        qa: [
          {
            q: "Is this fan rechargeable?",
            a: "The fan appears to have a rechargeable design. Please confirm the charging method and cable type with your supplier before publishing.",
          },
          {
            q: "Does it have a battery display?",
            a: "Yes, the product features a digital display that shows the battery percentage.",
          },
          {
            q: "How long does the battery last?",
            a: "[CONFIRM WITH SUPPLIER: Actual battery runtime and usage conditions.]",
          },
          {
            q: "How many speed settings does it have?",
            a: "[CONFIRM WITH SUPPLIER: Number of available speed settings.]",
          },
          {
            q: "Is it suitable for travel?",
            a: "Yes, its compact handheld design makes it convenient to carry in a bag for travel, commuting, and everyday activities.",
          },
          {
            q: "Which colors are available?",
            a: "[LIST YOUR ACTUAL AVAILABLE COLORS.]",
          },
          {
            q: "Can I pay on delivery?",
            a: "Yes. Cash on delivery is available all over Bangladesh. You pay when you receive your order.",
          },
          {
            q: "Can I return or exchange it?",
            a: "[ADD YOUR ACTUAL RETURN AND EXCHANGE POLICY.]",
          },
        ],
      },

      {
        title: "Shipping information",
        paragraphs: [
          "We deliver all over Bangladesh. Delivery charge is ৳70 inside Dhaka and ৳120 outside Dhaka.",
          "Delivery time: [CONFIRM YOUR ACTUAL DELIVERY TIME.]",
          "After you place your order, we'll call you to confirm it before dispatch. You pay in cash when your fan arrives.",
        ],
      },
    ],

    reasonBlocks: [
      {
        title: "Stay cool wherever you go",
        text:
          "Enjoy a little extra comfort on warm days with a fan you can carry in your hand. Its compact design makes it convenient for everyday use, whether you're at home, at work, or outdoors.",
        image: "/images/products/portable-handheld-fan/reason-1.jpeg",
      },

      {
        title: "Small enough to take anywhere",
        text:
          "No need to rely only on a fan at home or in the office. Keep this compact fan in your bag and take it along when travelling, commuting, or spending time outdoors.",
        image: "/images/products/portable-handheld-fan/reason-2.jpeg",
      },

      {
        title: "See your battery level at a glance",
        text:
          "The built-in digital display lets you check the remaining battery percentage. Know your battery level before heading out and plan your charging accordingly.",
        image: "/images/products/portable-handheld-fan/reason-3.jpeg",
      },
    ],

    features: [
      {
        title: "Digital Display",
        text:
          "Check the remaining battery percentage directly on the fan's display.",
        image: "/images/products/portable-handheld-fan/feature-1.jpeg",
      },

      {
        title: "Compact & Lightweight",
        text:
          "Easy to hold and convenient to carry in your everyday bag.",
        image: "/images/products/portable-handheld-fan/feature-2.jpeg",
      },

      {
        icon: "❄️",
        title: "Personal Cooling",
        text:
          "Enjoy a refreshing breeze whenever you need a little extra comfort.",
      },

      {
        icon: "🔋",
        title: "Rechargeable Design",
        text:
          "A convenient rechargeable fan for everyday use.",
      },
    ],

    steps: [
      {
        text:
          "Check the battery level on the digital display before use.",
        image: "/images/products/portable-handheld-fan/step-1.jpeg",
      },

      {
        text:
          "Turn on the fan and select your preferred speed setting.",
        image: "/images/products/portable-handheld-fan/step-2.jpeg",
      },

      {
        text:
          "Hold the fan comfortably and enjoy a refreshing breeze.",
        image: "/images/products/portable-handheld-fan/step-3.jpeg",
      },
    ],

    reviews: [],
  },
  {
    slug: "silicone-water-bottle",
    name: "Foldable Water Bottle",
    price: 449,
    description:
      "A soft, foldable silicone water bottle that is light, leak-resistant, and easy to carry. Squeeze it flat when empty and slip it into your bag.",
    images: [
      "/images/products/silicone-water-bottle/1.jpg",
      "/images/products/silicone-water-bottle/2.jpg",
      "/images/products/silicone-water-bottle/3.jpg",
      "/images/products/silicone-water-bottle/4.jpg",
      "/images/products/silicone-water-bottle/5.jpg",
      "/images/products/silicone-water-bottle/6.jpg",
    ],
    inStock: true,
    featured: true,
    highlights: [
      "Folds flat when empty, so it fits in any bag pocket",
      "Leak-resistant cap for gym, school, and travel",
      "Soft, lightweight silicone you can carry all day",
      "Easy to rinse and dry",
    ],
    infoSections: [
      {
        title: "What to expect?",
        paragraphs: [
          "A soft, foldable 600ml water bottle made from silicone. When it's full, it holds its shape. When it's empty, you can fold it down small and slip it into a bag, a pocket or a gym kit.",
          "It has a wide opening, so it's easy to fill, drink from and clean. The screw-top lid closes tightly, and a carrying loop lets you clip it to a bag or hang it from your hand.",
          "It's light enough for school, the gym, the office, cycling, a trip or a day out. Fill it up, carry it, fold it when you're done.",
        ],
      },
      {
        title: "Frequently asked questions?",
        qa: [
          {
            q: "How much water does it hold?",
            a: "600 ml, which is a little over two glasses of water.",
          },
          {
            q: "Does it leak?",
            a: "The screw-top lid is made to close tightly. Screw it on fully and keep the bottle upright, especially when it's full, and avoid squeezing it hard with the lid on.",
          },
          {
            q: "What is it made of?",
            a: "Soft silicone with a plastic lid. [CONFIRM WITH SUPPLIER: BPA-free / food-grade]",
          },
          {
            q: "How do I clean it?",
            a: "Rinse it with warm water and a little mild soap, then let it dry with the lid off. The wide opening makes it easy to reach inside.",
          },
          {
            q: "Can I put hot drinks in it?",
            a: "We recommend it for water and cold drinks. Please don't pour in boiling water.",
          },
          {
            q: "Which colors are available?",
            a: "[LIST YOUR REAL COLORS, e.g. Green, Pink]",
          },
          {
            q: "Can I pay on delivery?",
            a: "Yes. Cash on delivery is available all over Bangladesh. You pay when you receive the bottle.",
          },
          {
            q: "Can I return or exchange it?",
            a: "[YOUR REAL RETURN / EXCHANGE POLICY]",
          },
        ],
      },
      {
        title: "Shipping information",
        paragraphs: [
          "We deliver all over Bangladesh. Delivery charge is ৳70 inside Dhaka and ৳120 outside Dhaka.",
          "Delivery time: [YOUR REAL DELIVERY TIME, e.g. 1–2 days inside Dhaka, 3–5 days outside].",
          "After you place your order, we'll call you to confirm it before we send it. You pay in cash when the bottle arrives.",
        ],
      },
    ],
    reasonBlocks: [
      {
        title: "Folds flat when you're done",
        text: "Write 2 or 3 sentences about this reason, in your own words.",
        image: "/images/products/silicone-water-bottle/reason-1.jpeg",
      },
      {
        title: "Easy to carry anywhere",
        text: "Write 2 or 3 sentences about this reason, in your own words.",
        image: "/images/products/silicone-water-bottle/reason-2.jpeg",
      },
      {
        title: "Simple to clean and reuse",
        text: "Write 2 or 3 sentences about this reason, in your own words.",
        image: "/images/products/silicone-water-bottle/reason-3.jpeg",
      },
    ],
    features: [
      {
        title: "Foldable design",
        text: "Write one short line.",
        image: "/images/products/silicone-water-bottle/feature-1.jpeg",
      },
      {
        icon: "💧",
        title: "Leak-resistant",
        text: "No photo? The emoji shows instead.",
      },
    ],
    steps: [
      {
        text: "Unfold the bottle and open the cap.",
        image: "/images/products/silicone-water-bottle/step-1.jpeg",
      },
      {
        text: "Fill it with water and close the cap tightly.",
        image: "/images/products/silicone-water-bottle/step-2.jpeg",
      },
      { text: "When empty, fold it flat and put it in your bag." },
    ],

    reviews: [
  {
    id: 1,
    name: "minhajpatwary229",
    rating: 5,
    text: "bottle er quality valo motamutii, Ami eii same bottle arek platform theke niye chii. oita best ... kintu eii bottle ta ase mota moti",
    source: "External marketplace"
  },
  {
    id: 2,
    name: "Md. Rashidul Bari",
    rating: 4,
    text: "A very nice product. It's portable and comfortable to hold. It would have been nice to have the option of choosing a color.",
    source: "External marketplace"
  },
  {
    id: 3,
    name: "1***1",
    rating: 5,
    text: "product টা খুব ভালো। কালারটাও খুব সুন্দর। ছবিতে যা ছিল তা একদম একি রকম product পেয়েছি।",
    source: "External marketplace"
  },
  {
    id: 4,
    name: "External buyer",
    rating: 5,
    text: "It's a nice and very handy item for travelers and people who want to save space.",
    source: "External marketplace"
  },
  {
    id: 5,
    name: "Muhammad Talha",
    date: "25 Apr 2026",
    verified: true,
    rating: 5,
    text: "অসাধারণ একটা প্রোডাক্ট, ভ্যালু ফর মানি। সবাই চোখ বন্ধ করে নিতে পারেন",
    source: "External marketplace"
  },
  {
    id: 6,
    name: "Mohammad",
    date: "19 Feb 2026",
    verified: true,
    rating: 4,
    text: "Nice, Stylish, Children likes it. But no mark of food grade.",
    source: "External marketplace"
  },
  {
    id: 7,
    name: "I***e",
    date: "15 Feb 2026",
    verified: true,
    rating: 5,
    text: "Khob e vlo . Sobai nite paren . Amr kase khub vlo lagse .",
    source: "External marketplace"
  },
  {
    id: 8,
    name: "R***a",
    date: "20 Mar 2026",
    verified: true,
    rating: 5,
    text: "I'm satisfied with the purchase. good quality.",
    source: "External marketplace"
  },
  {
    id: 9,
    name: "S***D",
    date: "05 Oct 2026",
    verified: true,
    rating: 5,
    text: "Great item, Shiped on time.. all good thanks.",
    source: "External marketplace"
  },
  {
    id: 10,
    name: "A***k",
    date: "19 Aug 2026",
    verified: true,
    rating: 4,
    text: "ok good can bay this prrodak. jast ok tipe",
    source: "External marketplace"
  },
  {
    id: 11,
    name: "Al Mahmud",
    date: "23 Feb 2026",
    verified: true,
    rating: 5,
    text: "very useful product. recommend. thanks",
    source: "External marketplace"
  },
  {
    id: 12,
    name: "iftakar ifty",
    date: "13 Jul 2026",
    verified: true,
    rating: 5,
    text: "Joss item dekhte sundor and unique akdom",
    source: "External marketplace"
  }
]
  },
]

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug)

export const getFeatured = () => products.filter((p) => p.featured)

 