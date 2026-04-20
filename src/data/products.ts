export interface Product {
  title: string;
  id: string; // url-safe id
  desc: string;
  price: string;
  img: string;
  badge: string;
  longDesc?: string;
  ingredients?: string[];
  howToUse?: string;
}

export interface Collection {
  id: string;
  title: string;
  desc: string;
  products: Product[];
}

export interface ProductRecord extends Product {
  collectionId: string;
  collectionTitle: string;
  unitPrice: number;
}

export const collectionsData: Collection[] = [
  {
    id: "hair-care",
    title: "Hair Care",
    desc: "Restore luminous strength and vitality to your hair.",
    products: [
      { 
        id: "golden-hair-serum",
        title: "Golden Hair Serum", 
        desc: "Restorative shine treatment", 
        price: "$65", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcM5-lIm4ILtxTHDnvLyLZ9xHzpg7nUWcnnh4NQpFjuYCdFDUMMCkuFwsBDFkd1LPNIr-13Dk2MeLcvlPHvhfTxJiF99OiLPWGhM7LRg-JpERln-hCy17l3BOC_AnC84YoocE32hwZI5IV_UNYl6mVQUMqGx-RDxKrSIk2CuMxqzhX1tYihxCWy_kkvGwnYxHQnB3nNlkJRNGFJAJOq3-uUSjWlzDGxwnxjzUC5ejfTi8kdSMTF3pdu1IyYIHdhuzxZykVrENkHCk", 
        badge: "New",
        longDesc: "A multi-correctional hair oil enriched with our exclusive honey complex. It instantly smooths frizz, deeply moisturizes, and reflects a golden brilliance from root to tip without weighing your hair down.",
        ingredients: ["Raw Alpine Honey", "Argania Spinosa Kernel Oil", "Vitamin E", "Botanical Keratin"],
        howToUse: "Apply 2-3 drops into the palms of your hands. Smooth starting from the mid-lengths to the ends of damp or dry hair."
      },
      { 
        id: "honey-scalp-elixir",
        title: "Honey Scalp Elixir", 
        desc: "Nourishes the roots deeply", 
        price: "$55", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1pMGn6QxmLCYfh0OiJMuqtJMHxxY8lOsC0rBnwC386Jp5fupXY84radRjzSw-hxr_IPtZfeHjfv0D7g4qn5ExIjLHCrlWDA5azaefT3HTbTPrjymoLXSqRYGA1zKHKHj3VLLKHL6TlcD1aXAiKVy5LxJ3GyiFJ3_hhflmORFi0mKj1wgUE_Kc4Rrpx4PWSiaPqX9rXjrVNQaQWr5pyFEDyxINLAynN29zdz4L_gWT2G3FqjlSVM1v1__erp_rOZQBUSKlgjmPra4", 
        badge: "",
        longDesc: "A lightweight essence that purifies and balances the scalp microbiome. Perfect for soothing dryness, relieving flakiness, and creating the optimal foundation for healthy hair growth.",
        ingredients: ["Propolis Extract", "Peppermint Oil", "Honey Ferment", "Aloe Vera Juice"],
        howToUse: "Divide hair into sections and apply directly to the scalp. Massage gently for 3-5 minutes. Leave in or rinse after 20 minutes."
      },
      { 
        id: "strengthening-mask",
        title: "Strengthening Mask", 
        desc: "Intense moisture and repair", 
        price: "$75", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlwrk3IZ42F6NIXQsiPxNEE9gK1WDwtQ2hdsKYY8BKG98dSX29in6t2m7x51PT0fkXsGGd6jfz2CJvStrwKocDTzx9Xw9-XbNcmXCnzdRSrWzE465Ai1J9XA9ztliwDN4DRL-Z4jXRTrsHFcyGd6UkSgX8bUME9Qqss6NhIQUGpvJHlVi2pvqFLCIxvzyItMwUtfsByZORJpLIRFFZfpO4ZLR6OVhDqZ3UKflRE0Y5nC7R-wCLn3YPiamb-zao0B3DIV6u4ZO5a5o", 
        badge: "",
        longDesc: "An intensively restorative hair mask that deeply hydrates and reconnects broken keratin chains. Experience an immediate transformation in hair elasticity and resilience.",
        ingredients: ["Manuka Honey", "Shea Butter", "Silk Amino Acids", "Avocado Oil"],
        howToUse: "Apply generously to damp hair after shampooing. Leave on for 10-15 minutes, then rinse thoroughly with cool water."
      }
    ]
  },
  {
    id: "fattening",
    title: "Category Fattening",
    desc: "Rich, nutrient-dense natural honey blends.",
    products: [
      { 
        id: "royal-honey-elixir",
        title: "Royal Honey Elixir", 
        desc: "Pure, untouched golden nectar", 
        price: "$120", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyW-t0hwbYXe5Qcmoar3mLaQlZo9vEYXR9MZAfg2GehWUtsd5rMpesZfqhG_rUwIFNZfXJOOoWT8SnUUvuHdDpJ8cDilGJ8efMfzrcLRRDALUD1VFMHQvsfScP0Rv1I9rzwHPwG5u6eFg07QJC8WRMWUZNZlDPPcFnrGQLtp0QaoL67WAmqVABOgmrOPNKRQu08Tfp-g43bAwzcGbpVpYQzj--gRf69G3N9N0mv-pFLEeiRNP_uVmFpxGRVPB0oj8CO34KonDOy-E", 
        badge: "Best Seller",
        longDesc: "Our most premium offering. Ethically harvested from high-altitude hives, this rare royal jelly blend naturally promotes vitality, immune health, and a radiant complexion from within.",
        ingredients: ["100% Raw Royal Jelly", "Wildflower Honey"],
        howToUse: "Consume one teaspoon daily on an empty stomach. Do not mix with hot liquids to preserve delicate enzymes."
      },
      { 
        id: "nutrient-rich-paste",
        title: "Nutrient Rich Paste", 
        desc: "Daily caloric supplement", 
        price: "$90", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANPUeGfnN5n8PaH3I0HpuLuChv9hKYG0leWE0y6tNQIkHUtwKLae9IZbNWAVapQjT3HIfrRm6UjJgcRYw9RS-v_Fc-shNqOa7SMRZeb8iOdR_dTZ4buSnxBR_EN0kZ7L57Nqa7egmEKF4lFBjcQ0KXTVB858wCzxetHHbG2P0ETQkBX5fV2WzSMnPUs4ywljZbuSlJGWwpeZZ43L-Peeu0jkBLoNIasjFFL_k5_VwslUmLfwjvhNkAAlnqWwIhiollNb8k5xCaukk", 
        badge: "",
        longDesc: "A dense, high-calorie artisan paste designed for healthy weight management and profound energy sustainment. Packed with essential minerals and complex carbohydrates.",
        ingredients: ["Creamed Honey", "Crushed Walnuts", "Bee Pollen", "Maca Root Extract"],
        howToUse: "Spread on toast or mix into oat bowls. Can also be taken directly by the spoonful."
      },
      { 
        id: "energy-boost-blend",
        title: "Energy Boost Blend", 
        desc: "Revitalize your body naturally", 
        price: "$85", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyW-t0hwbYXe5Qcmoar3mLaQlZo9vEYXR9MZAfg2GehWUtsd5rMpesZfqhG_rUwIFNZfXJOOoWT8SnUUvuHdDpJ8cDilGJ8efMfzrcLRRDALUD1VFMHQvsfScP0Rv1I9rzwHPwG5u6eFg07QJC8WRMWUZNZlDPPcFnrGQLtp0QaoL67WAmqVABOgmrOPNKRQu08Tfp-g43bAwzcGbpVpYQzj--gRf69G3N9N0mv-pFLEeiRNP_uVmFpxGRVPB0oj8CO34KonDOy-E", 
        badge: "",
        longDesc: "Formulated for absolute stamina. A synergistic blend of complex sugars and raw botanicals which provide instant, jitter-free energy.",
        ingredients: ["Raw Forest Honey", "Ginseng Extract", "Guarana Seed", "Propolis"],
        howToUse: "Stir one spoonful into your morning tea or smoothie, or consume as a pre-workout natural alternative."
      }
    ]
  },
  {
    id: "slimming",
    title: "Slimming",
    desc: "Purifying botanical formulations.",
    products: [
      { 
        id: "botanical-slimming",
        title: "Botanical Slimming", 
        desc: "Infused with rare mountain herbs", 
        price: "$85", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6HCQjP44B5tlFS75LYBj6RJeKfUGjynrdEziy7eKp819fo8yV2tuCE3ln3FkQ2TO_qAGfG5qdhu7n_wzYKUO8NqGi8M8rgb3HFCsU7jRPVdw4G2ra1wjZjIecGytWBSfEdHc0z5I2VUSrh6s3R3_DtOqoiI6YZNmsPFSt8lVMO7815YZJu7fbAIQmESp-Br5Yc69i2Nng7OKvnQZcQRw0jqnhIZF5ly9bliWeoewGwWVGZPAzipSpIUnuxJV1uXbSGqWBLg3H6lE", 
        badge: "Top Rated",
        longDesc: "A delicately brewed serum focused on holistic cleansing. Fights sluggish metabolism naturally while remaining gentle on the stomach. Refines the body from the inside out.",
        ingredients: ["Acacia Honey", "Green Tea Extract", "Lemon Zest", "Ginger Root"],
        howToUse: "Mix one teaspoon with warm water and drink every morning 30 minutes before breakfast."
      }
    ]
  },
  {
    id: "body-enhancement",
    title: "Body Enhancement",
    desc: "Sculpt and nourish with golden brilliance.",
    products: [
      { 
        id: "viscous-body-cream",
        title: "Viscous Body Cream", 
        desc: "Deep nourishment & lasting glow", 
        price: "$95", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6Ce81KRRue8E5bg8pFKBZ9bd7qUrvSPwPPg1scucC2mTcBPALpLSWzAIIyOZPk0Ny7F9a-P-jkQXlPraiubyDRBS1tE5jis6FZce5C_fph1_-IdONXd1Te9Jp5cjo5Ub_Ig1OTEHmcw-0XQ9HQhjF787C9pSgKgRhKpW8aJ2FLeFVClDShpG_LR907FMverZcCw6HPIMvNgT2E7vJyn9bUMBcpBVI50jJa_ws_4gx6T3dNNv-XvTpUqtPbDloPUhZh9RVarFAYx0", 
        badge: "",
        longDesc: "An ultra-rich, buttery body cream that melts into the skin upon contact. Restores extreme moisture loss and leaves a subtle, golden sun-kissed reflection.",
        ingredients: ["Shea Butter", "Honey Extract", "Sweet Almond Oil", "Colloidal Gold"],
        howToUse: "Apply generously to dry spots, knees, and elbows. Best used immediately after showering."
      },
      { 
        id: "golden-sculpt-gel",
        title: "Golden Sculpt Gel", 
        desc: "Firms and refines texture", 
        price: "$110", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgrTN0UF6wFVhLaj21PilZhtk8oP-Tmq36U8w7rBbAa0lwmQ87TH03W5oMKCcDg8q8dSx8N7UNmmtU2FoDuSvrEC8-auqmIERmHg9ZNt_piLrneJfr0B3XpP7PxNzo4wyrzQLQbSPZdPBvbo4Ace5Hj7JKEAvzc2n_acaJkWMmi5_ktVWyEzzQOKxZyugHBgnA42ehDc67raR2Y7XXCUfAsTqfXE6JMdKvsrYRoQicMRD4s_sEZ7KFSoM--4FsaiVJ1w1hXh9Wqps", 
        badge: "Premium",
        longDesc: "A tightening and firming gel packed with active honey enzymes and botanical tensors. Instantly tones the skin's surface and improves elasticity with consistent use.",
        ingredients: ["Marine Collagen", "Bee Venom Extract", "Caffeine", "Hyaluronic Acid"],
        howToUse: "Massage in upward circular motions on targeted areas (thighs, abdomen, arms) until fully absorbed."
      },
      { 
        id: "silk-skin-polish",
        title: "Silk Skin Polish", 
        desc: "Exfoliates for radiant skin", 
        price: "$80", 
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuClTtQiPnwqjjYgpQsMm_FNbSFHME8YtJPFdp5bjAD7kYejEA05CyIoD3wQkjWNKiUDC3hFHHFg8ceDX1KmsGXNZbNaT-EryBuUzhg-9dnixyWq72VPQHahc7iFkvt8kFmS302i_ZW1dD6jXTo47RJ_Ol4IvrQ79ofSdfhcbABZbxP-OzJQlL_OyKsSlwiOyjPP140X-6d_yYMND_noJ2jZ_dHK_sw-IrxiFfAfRQ-FWVfrzKZvvQcZJw78BNyTCeHHFkXg80PyDaQ", 
        badge: "",
        longDesc: "A dual-action physical and enzymatic exfoliant. Crushed botanical husks gently sweep away dead cells, while fermented honey dissolves impurities. Reveals incredibly smooth, baby-soft skin.",
        ingredients: ["Crystallized Honey", "Crushed Apricot Seed", "Papaya Enzyme", "Jojoba Oil"],
        howToUse: "Apply to damp skin in the shower. Scrub gently in circles, pay special attention to rough areas, and rinse off."
      }
    ]
  }
];

export function parsePrice(price: string) {
  const normalized = Number(price.replace(/[^0-9.]/g, ''));
  return Number.isFinite(normalized) ? normalized : 0;
}

export const allProducts: ProductRecord[] = collectionsData.flatMap((collection) =>
  collection.products.map((product) => ({
    ...product,
    collectionId: collection.id,
    collectionTitle: collection.title,
    unitPrice: parsePrice(product.price),
  })),
);

export function findProduct(collectionId: string, productId: string) {
  return allProducts.find(
    (product) => product.collectionId === collectionId && product.id === productId,
  );
}
