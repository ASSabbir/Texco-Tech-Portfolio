import { l } from "@/lib/i18n";

export const company = {
  name: "TeXco Tech",
  since: 2003,
  founders: ["Eng. Md. Anwarul Haque", "Eng. Md. Mufazzol Hossan"],
  email: "mail@texcotech.com",
  phones: ["+88-02-8713590", "+88-02-9859706"],
  fax: "+88-02-9859707",
  /** Demo placeholder. Set `whatsappNumber` (digits only) once confirmed. */
  whatsappDisplay: "+880 1XXX-XXXXXX",
  whatsappNumber: "",
  address: l(
    "House No. 311 (1st Floor), Road No. 21, New DOHS, Mohakhali, Dhaka-1206",
    "বাড়ি নং ৩১১ (২য় তলা), রোড নং ২১, নিউ ডিওএইচএস, মহাখালী, ঢাকা-১২০৬",
  ),
  second: l("Tongi, Gazipur", "টঙ্গী, গাজীপুর"),
  vision: l(
    "Build sustainable partnerships and add value to our partners.",
    "টেকসই অংশীদারিত্ব গড়ে তোলা এবং আমাদের অংশীদারদের জন্য মূল্য যোগ করা।",
  ),
  mission: l(
    "Improve textile business output through innovative technologies and products.",
    "উদ্ভাবনী প্রযুক্তি ও পণ্যের মাধ্যমে টেক্সটাইল ব্যবসার ফলাফল উন্নত করা।",
  ),
};

export const brands = [
  { slug: "sunfix", name: "Sunfix", category: "reactive", swatch: "var(--sw-reactive)" },
  { slug: "sunzol", name: "Sunzol", category: "reactive", swatch: "var(--sw-pigment)" },
  { slug: "suncion", name: "Suncion", category: "reactive", swatch: "var(--sw-acid)" },
  { slug: "suncron", name: "Suncron", category: "disperse", swatch: "var(--sw-disperse)" },
  { slug: "suncid", name: "Suncid", category: "acid", swatch: "var(--sw-finishing)" },
] as const;

export const partners = [
  "BOZZETTO", "OHYOUNG", "BLUCONNECTION", "PIDILITE", "MKS-DEVO", "TECHNOTEX", "REFNOL",
  "THAI AMBICA", "PALM CHEMICAL", "PINTER CAIPO", "CIBITEX", "MASTER", "RAMALLUMIN",
];
export const partner = [
  { id: 1, name: "Partner 1", logo: "/partners/capio.gif", type: "partner" },
  { id: 2, name: "Partner 2", logo: "/partners/cibitex.gif", type: "partner" },
  { id: 3, name: "Partner 3", logo: "/partners/images.png", type: "partner" },
  { id: 4, name: "Partner 4", logo: "/partners/logo2.jpg", type: "partner" },
  { id: 5, name: "Partner 5", logo: "/partners/logo3.jpg", type: "partner" },
  { id: 6, name: "Partner 6", logo: "/partners/logo4.jpg", type: "partner" },
  { id: 7, name: "Partner 7", logo: "/partners/logo5.jpg", type: "partner" },
  { id: 8, name: "Partner 8", logo: "/partners/logo6.jpg", type: "partner" },
  { id: 9, name: "Partner 9", logo: "/partners/logo7.jpg", type: "partner" },
  { id: 10, name: "Partner 10", logo: "/partners/logo82.jpg", type: "partner" },
  { id: 11, name: "Partner 11", logo: "/partners/master.gif", type: "partner" },
  { id: 12, name: "Partner 12", logo: "/partners/palm.gif", type: "partner" },
  { id: 13, name: "Partner 13", logo: "/partners/ramallimin.gif", type: "partner" },
];
