export const brand = { name: "VYLOX", tagline: "Engineered for motion" };
export const sizes = ["XS", "S", "M", "L", "XL"];
export const activities = [
  { name: "Training", image: "strength-grip" },
  { name: "Running", image: "city-stride" },
  { name: "Everyday", image: "platform-hood" },
];
export const products = [
  {
    id: "tee",
    image: "studio-training-tee",
    imageAlt:
      "Back view of a fitted black crew-neck T-shirt with short sleeves.",
    name: "Motion T-Shirt",
    description:
      "A close-cut training tee with short sleeves and a crew neck, designed for lifting sessions and everyday wear.",
    price: 45,
    group: "Men",
    colors: ["Obsidian", "Cobalt", "Silver"],
    uses: ["Training", "Everyday"],
  },
  {
    id: "bra",
    image: "studio-racerback",
    imageAlt:
      "Black racerback sports bra with a wide underband, shown from behind.",
    name: "Motion Bra",
    description:
      "A racerback sports bra with a wide underband and open shoulders for a full range of motion.",
    price: 49,
    group: "Women",
    colors: ["Obsidian", "Cobalt", "Electric"],
    uses: ["Training", "Running"],
  },
  {
    id: "legging",
    image: "studio-leggings",
    imageAlt:
      "Rear view of the high waistband and smooth black fabric of the leggings.",
    name: "Motion Legging",
    description:
      "Full-length leggings with a high waist and a smooth, close fit from warm-up to cool-down.",
    price: 69,
    group: "Women",
    colors: ["Obsidian", "Silver"],
    uses: ["Training", "Running", "Everyday"],
  },
  {
    id: "jacket",
    image: "slate-shell",
    imageAlt: "Slate running jacket with a hood resting across the shoulders.",
    name: "Motion Jacket",
    description:
      "A lightweight hooded shell with a relaxed cut for layering on early runs and city walks.",
    price: 119,
    group: "Men",
    colors: ["Slate", "Obsidian", "Silver"],
    uses: ["Running", "Everyday"],
  },
];
export type Product = (typeof products)[number];

const aliases: Record<string, string[]> = {
  "t-shirt": ["tee"],
  legging: ["leggings"],
  men: ["mens"],
  women: ["womens"],
  obsidian: ["black"],
  silver: ["gray", "grey"],
  slate: ["gray", "grey"],
  cobalt: ["blue"],
  electric: ["blue"],
};

export function matches(product: Product, query: string) {
  const terms = [
    product.name,
    product.group,
    ...product.uses,
    ...product.colors,
  ]
    .flatMap((term) => term.toLowerCase().split(" "))
    .flatMap((term) => [term, ...(aliases[term] ?? [])]);
  return query
    .toLowerCase()
    .replace(/['’]/g, "")
    .trim()
    .split(/\s+/)
    .every((word) =>
      terms.some(
        (term) => term.startsWith(word) || term.split("-").includes(word),
      ),
    );
}
