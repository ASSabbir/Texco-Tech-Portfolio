import { l } from "@/lib/i18n";
import type { CategorySlug, L } from "@/types";

export const industries: { slug: string; image: string; name: L; line: L; challenges: L[]; categories: CategorySlug[] }[] = [
  {
    slug: "knit", image: "/images/industries/knit.jpg",
    name: l("Knit Dyeing", "নিট ডাইং"),
    line: l("Shade consistency and soft handle on stretchable fabric, batch after batch.", "স্ট্রেচ কাপড়ে ব্যাচের পর ব্যাচ একই শেড ও নরম অনুভূতি।"),
    challenges: [l("Lot-to-lot shade variation", "লট থেকে লটে শেডের পার্থক্য"), l("Crease marks in exhaust dyeing", "এগজস্ট ডাইংয়ে ক্রিজ মার্ক"), l("Pilling and surface hairiness", "পিলিং ও কাপড়ের রোঁয়া")],
    categories: ["reactive", "enzymes", "softeners", "auxiliaries"],
  },
  {
    slug: "woven", image: "/images/industries/woven.jpg",
    name: l("Woven Dyeing", "ওভেন ডাইং"),
    line: l("Even colour from selvedge to selvedge in continuous and batch routes.", "কন্টিনিউয়াস ও ব্যাচ পদ্ধতিতে পুরো প্রস্থে সমান রঙ।"),
    challenges: [l("Side-to-centre shading", "সাইড-টু-সেন্টার শেডিং"), l("Incomplete desizing", "অসম্পূর্ণ ডিসাইজিং"), l("Fastness on uniforms and workwear", "ইউনিফর্ম ও ওয়ার্কওয়্যারে ফাস্টনেস")],
    categories: ["reactive", "vat", "disperse", "finishing"],
  },
  {
    slug: "denim", image: "/images/industries/denim.jpg",
    name: l("Denim", "ডেনিম"),
    line: l("Character, contrast and comfort for denim finishing and washing.", "ডেনিম ফিনিশিং ও ওয়াশিংয়ে ক্যারেক্টার, কনট্রাস্ট ও আরাম।"),
    challenges: [l("Back-staining during wash", "ওয়াশে ব্যাক-স্টেইনিং"), l("Repeatable wash-down effects", "একই রকম ওয়াশ-ডাউন ইফেক্ট"), l("Handle after heavy washing", "হেভি ওয়াশের পর হ্যান্ড-ফিল")],
    categories: ["enzymes", "softeners", "auxiliaries", "vat"],
  },
  {
    slug: "garment-washing", image: "/images/industries/washing.jpg",
    name: l("Garment Washing", "গার্মেন্ট ওয়াশিং"),
    line: l("Washing effects and hand-feel matched to the buyer's approved sample.", "বায়ারের অনুমোদিত স্যাম্পল অনুযায়ী ওয়াশ ইফেক্ট ও হ্যান্ড-ফিল।"),
    challenges: [l("Matching the approved hand-feel", "অনুমোদিত হ্যান্ড-ফিল মেলানো"), l("Process time and water use", "প্রসেস সময় ও পানির ব্যবহার"), l("Shade change after softening", "সফটেনিংয়ের পর শেড পরিবর্তন")],
    categories: ["enzymes", "softeners", "pigment", "auxiliaries"],
  },
  {
    slug: "yarn-dyeing", image: "/images/industries/yarn.jpg",
    name: l("Yarn Dyeing", "ইয়ার্ন ডাইং"),
    line: l("Package and hank dyeing with level penetration and reliable fastness.", "প্যাকেজ ও হ্যাঙ্ক ডাইংয়ে সমান পেনিট্রেশন ও নির্ভরযোগ্য ফাস্টনেস।"),
    challenges: [l("Inside-to-outside levelness", "ভেতর-বাইরে সমান রঙ"), l("Winding performance after dyeing", "ডাইংয়ের পর ওয়াইন্ডিং পারফরম্যান্স"), l("Water hardness in liquor", "লিকারে পানির হার্ডনেস")],
    categories: ["reactive", "cationic", "acid", "auxiliaries"],
  },
  {
    slug: "printing", image: "/images/industries/printing.jpg",
    name: l("Printing", "প্রিন্টিং"),
    line: l("Sharp outlines and bright, fast colour across print methods.", "সব প্রিন্ট পদ্ধতিতে পরিষ্কার আউটলাইন ও উজ্জ্বল, টেকসই রঙ।"),
    challenges: [l("Bleeding and poor definition", "রঙ ছড়ানো ও অস্পষ্ট ডিজাইন"), l("Stiff handle on heavy coverage", "ভারী প্রিন্টে শক্ত অনুভূতি"), l("Fixation and wash-off", "ফিক্সেশন ও ওয়াশ-অফ")],
    categories: ["pigment", "reactive", "disperse", "auxiliaries"],
  },
];
