import { l } from "@/lib/i18n";
import type { Category, Fiber, Process } from "@/types";

export const fibers: Record<Fiber, { en: string; bn: string }> = {
  cotton: l("Cotton", "কটন"),
  viscose: l("Viscose", "ভিসকোস"),
  polyester: l("Polyester", "পলিয়েস্টার"),
  nylon: l("Nylon", "নাইলন"),
  wool: l("Wool", "উল"),
  silk: l("Silk", "সিল্ক"),
  acrylic: l("Acrylic", "অ্যাক্রিলিক"),
  blends: l("Blends", "ব্লেন্ড"),
};

export const processes: Record<Process, { en: string; bn: string }> = {
  exhaust: l("Exhaust dyeing", "এগজস্ট ডাইং"),
  continuous: l("Continuous / pad", "কন্টিনিউয়াস / প্যাড"),
  printing: l("Printing", "প্রিন্টিং"),
  washing: l("Garment washing", "গার্মেন্ট ওয়াশিং"),
  pretreatment: l("Pretreatment", "প্রিট্রিটমেন্ট"),
  finishing: l("Finishing", "ফিনিশিং"),
};

const c = (
  slug: Category["slug"], group: Category["group"], code: string, image: string,
  name: Category["name"], summary: Category["summary"], use: Category["use"],
  f: Fiber[], p: Process[],
): Category => ({ slug, group, code, name, summary, use, image: `/images/categories/${image}.jpg`, swatch: `var(--sw-${image})`, fibers: f, processes: p });

export const categories: Category[] = [
  c("reactive", "dyes", "RE", "reactive", l("Reactive Dyes", "রিঅ্যাকটিভ ডাই"),
    l("Bright, wash-fast shades for cellulosic fibres in exhaust, pad and print routes.", "সেলুলোজিক ফাইবারে উজ্জ্বল ও ওয়াশ-ফাস্ট শেড; এগজস্ট, প্যাড ও প্রিন্ট পদ্ধতিতে।"),
    l("Dyeing and printing of cotton and viscose", "কটন ও ভিসকোস ডাইং ও প্রিন্টিং"),
    ["cotton", "viscose", "blends"], ["exhaust", "continuous", "printing"]),
  c("disperse", "dyes", "DI", "disperse", l("Disperse Dyes", "ডিসপার্স ডাই"),
    l("Colour for polyester and its blends, in high-temperature and thermosol dyeing.", "পলিয়েস্টার ও ব্লেন্ডের রঙ; হাই-টেম্পারেচার ও থার্মোসল ডাইংয়ে।"),
    l("Dyeing and printing of polyester", "পলিয়েস্টার ডাইং ও প্রিন্টিং"),
    ["polyester", "blends"], ["exhaust", "continuous", "printing"]),
  c("acid", "dyes", "AC", "acid", l("Acid Dyes", "অ্যাসিড ডাই"),
    l("Level, brilliant shades for nylon, wool and silk.", "নাইলন, উল ও সিল্কে সমান ও উজ্জ্বল শেড।"),
    l("Dyeing of nylon, wool and silk", "নাইলন, উল ও সিল্ক ডাইং"),
    ["nylon", "wool", "silk"], ["exhaust", "printing"]),
  c("vat", "dyes", "VT", "vat", l("Vat Dyes", "ভ্যাট ডাই"),
    l("High-fastness shades for workwear, uniforms and demanding end uses.", "ওয়ার্কওয়্যার, ইউনিফর্ম ও কঠিন ব্যবহারের জন্য উচ্চ-ফাস্টনেস শেড।"),
    l("High-fastness dyeing of cellulosics", "সেলুলোজিকের উচ্চ-ফাস্টনেস ডাইং"),
    ["cotton", "viscose"], ["continuous", "exhaust"]),
  c("cationic", "dyes", "CA", "cationic", l("Cationic Dyes", "ক্যাটায়নিক ডাই"),
    l("Vivid colour for acrylic and cationic-dyeable synthetics.", "অ্যাক্রিলিক ও ক্যাটায়নিক-ডায়েবল সিনথেটিকে উজ্জ্বল রঙ।"),
    l("Dyeing of acrylic fibres and yarns", "অ্যাক্রিলিক ফাইবার ও ইয়ার্ন ডাইং"),
    ["acrylic", "blends"], ["exhaust"]),
  c("pigment", "dyes", "PG", "pigment", l("Pigments", "পিগমেন্ট"),
    l("Pigment colours for printing and garment effects on most substrates.", "প্রায় সব কাপড়ে প্রিন্টিং ও গার্মেন্ট ইফেক্টের পিগমেন্ট রঙ।"),
    l("Textile printing and pigment dyeing", "টেক্সটাইল প্রিন্টিং ও পিগমেন্ট ডাইং"),
    ["cotton", "polyester", "blends"], ["printing", "continuous", "washing"]),
  c("optical-brightener", "dyes", "OB", "optical", l("Optical Brighteners", "অপটিক্যাল ব্রাইটনার"),
    l("Cleaner, brighter whites on cellulosics, polyester and blends.", "সেলুলোজিক, পলিয়েস্টার ও ব্লেন্ডে আরও পরিষ্কার ও উজ্জ্বল সাদা।"),
    l("Whitening during bleaching or finishing", "ব্লিচিং বা ফিনিশিংয়ে হোয়াইটেনিং"),
    ["cotton", "polyester", "viscose", "blends"], ["pretreatment", "exhaust", "continuous"]),
  c("auxiliaries", "chemicals", "AX", "auxiliaries", l("Dyeing Auxiliaries", "ডাইং অক্সিলিয়ারি"),
    l("Wetting, levelling, sequestering and soaping agents that keep the bath under control.", "ওয়েটিং, লেভেলিং, সিকোয়েস্টারিং ও সোপিং এজেন্ট, যা ডাইবাথ নিয়ন্ত্রণে রাখে।"),
    l("Support chemistry for pretreatment and dyeing", "প্রিট্রিটমেন্ট ও ডাইংয়ের সহায়ক কেমিস্ট্রি"),
    ["cotton", "polyester", "nylon", "blends"], ["pretreatment", "exhaust", "continuous", "printing"]),
  c("enzymes", "chemicals", "EZ", "enzymes", l("Enzymes", "এনজাইম"),
    l("Desizing, bio-polishing and washing effects at gentler process conditions.", "নরম প্রসেস কন্ডিশনে ডিসাইজিং, বায়ো-পলিশিং ও ওয়াশ ইফেক্ট।"),
    l("Bio-polishing, desizing and denim washing", "বায়ো-পলিশিং, ডিসাইজিং ও ডেনিম ওয়াশিং"),
    ["cotton", "viscose"], ["pretreatment", "washing"]),
  c("softeners", "chemicals", "SF", "softeners", l("Softeners", "সফটনার"),
    l("Hand-feel from soft and smooth to full and bulky.", "নরম-মসৃণ থেকে ভরাট অনুভূতি পর্যন্ত হ্যান্ড-ফিল।"),
    l("Softening of fabric, yarn and garments", "ফেব্রিক, ইয়ার্ন ও গার্মেন্ট সফটেনিং"),
    ["cotton", "polyester", "viscose", "blends"], ["finishing", "washing"]),
  c("finishing", "chemicals", "FN", "finishing", l("Finishing Agents", "ফিনিশিং এজেন্ট"),
    l("Functional finishes for handle, stability and performance.", "হ্যান্ডেল, স্ট্যাবিলিটি ও পারফরম্যান্সের ফাংশনাল ফিনিশ।"),
    l("Resin, anti-crease and functional finishing", "রেজিন, অ্যান্টি-ক্রিজ ও ফাংশনাল ফিনিশিং"),
    ["cotton", "polyester", "blends"], ["finishing", "continuous"]),
];

export const getCategory = (slug: string) => categories.find((x) => x.slug === slug);
