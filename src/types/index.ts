export type Locale = "en" | "bn";
export type L = { en: string; bn: string };

export type CategorySlug =
  | "reactive" | "disperse" | "acid" | "vat" | "cationic" | "pigment" | "optical-brightener"
  | "auxiliaries" | "enzymes" | "softeners" | "finishing";

export type Fiber = "cotton" | "viscose" | "polyester" | "nylon" | "wool" | "silk" | "acrylic" | "blends";
export type Process = "exhaust" | "continuous" | "printing" | "washing" | "pretreatment" | "finishing";

export type Category = {
  slug: CategorySlug;
  group: "dyes" | "chemicals";
  code: string;
  name: L;
  summary: L;
  image: string;
  swatch: string;
  fibers: Fiber[];
  processes: Process[];
  use: L;
};

export type Product = {
  slug: string;
  code: string;
  name: L;
  category: CategorySlug;
  brand?: string;
  fibers: Fiber[];
  processes: Process[];
  series?: string;
  use: L;
  packaging?: string;
  shelfLife?: string;
  origin?: string;
  certificates: { name: string; holder: "company" | "product"; file: string }[];
  /** Which kind of certificate slot is waiting for a verified document. */
  documentSlot: "company" | "product";
  tdsFile?: string;
  isDemo: boolean;
};
