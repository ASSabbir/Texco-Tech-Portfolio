import { l } from "@/lib/i18n";
import type { L } from "@/types";

export type Service = {
  slug: string; name: L; benefit: L; forWhom: L; steps: L[]; docs: L;
  terms: L; action: { label: L; href: string };
  /** Only confirmed facilities are rendered. */
  confirmed: boolean;
};

const s = (slug: string, name: L, benefit: L, forWhom: L, steps: L[], docs: L, terms: L, label: L, href: string): Service =>
  ({ slug, name, benefit, forWhom, steps, docs, terms, action: { label, href }, confirmed: true });

const terms = l("Final terms are confirmed by TeXco Tech for each request.", "প্রতিটি অনুরোধের চূড়ান্ত শর্ত TeXco Tech নিশ্চিত করবে।");

export const services: Service[] = [
  s("product-loan", l("Product Loan", "প্রোডাক্ট লোন"),
    l("Receive product for an urgent production need and return it later.", "জরুরি প্রোডাকশনে পণ্য নিন, পরে ফেরত দিন।"),
    l("Mills with an urgent requirement ahead of their own supply.", "নিজস্ব সাপ্লাই আসার আগে জরুরি চাহিদা আছে এমন মিল।"),
    [l("Send a request", "অনুরোধ পাঠান"), l("Company review and approval", "কোম্পানির রিভিউ ও অনুমোদন"), l("Delivery and later return", "ডেলিভারি ও পরে ফেরত")],
    l("Company details, product, quantity and return date.", "কোম্পানির তথ্য, পণ্য, পরিমাণ ও ফেরতের তারিখ।"),
    l("Subject to approval and stock availability.", "অনুমোদন ও স্টক থাকা সাপেক্ষে।"),
    l("Apply for a loan", "লোনের আবেদন"), "/services/product-loan"),
  s("sample", l("Sample Support", "স্যাম্পল সাপোর্ট"),
    l("Evaluate a product in your own conditions before ordering.", "অর্ডারের আগে নিজের কন্ডিশনে পণ্য যাচাই করুন।"),
    l("Lab in-charges and dyeing masters testing a new option.", "নতুন বিকল্প পরীক্ষা করছেন এমন ল্যাব ইনচার্জ ও ডাইং মাস্টার।"),
    [l("Choose a product", "পণ্য বেছে নিন"), l("Share fabric and process", "কাপড় ও প্রসেস জানান"), l("Receive and evaluate", "স্যাম্পল নিয়ে যাচাই করুন")],
    l("Fabric type, shade reference and process details.", "কাপড়ের ধরন, শেড রেফারেন্স ও প্রসেসের তথ্য।"), terms,
    l("Request a sample", "স্যাম্পল চান"), "/contact?form=sample"),
  s("factory-trial", l("Factory Visit & Trial", "ফ্যাক্টরি ভিজিট ও ট্রায়াল"),
    l("Our technical team supports a trial on your machines.", "আপনার মেশিনে ট্রায়ালে আমাদের টেকনিক্যাল টিম পাশে থাকে।"),
    l("Production teams scaling a lab result to bulk.", "ল্যাব ফলাফল বাল্কে নিচ্ছেন এমন প্রোডাকশন টিম।"),
    [l("Describe the requirement", "চাহিদা জানান"), l("Agree a visit date", "ভিজিটের তারিখ ঠিক করুন"), l("Run the trial together", "একসাথে ট্রায়াল"), l("Review the result", "ফলাফল পর্যালোচনা")],
    l("Machine type, liquor ratio, recipe and target shade.", "মেশিনের ধরন, লিকার রেশিও, রেসিপি ও টার্গেট শেড।"), terms,
    l("Plan a visit", "ভিজিট ঠিক করুন"), "/contact?form=contact"),
  s("sales-engineer", l("Dedicated Sales Engineer", "ডেডিকেটেড সেলস ইঞ্জিনিয়ার"),
    l("One technical contact who knows your mill and your process.", "আপনার মিল ও প্রসেস জানেন এমন একজন টেকনিক্যাল যোগাযোগ।"),
    l("Regular customers with recurring requirements.", "নিয়মিত চাহিদা আছে এমন গ্রাহক।"),
    [l("Tell us your units", "আপনার ইউনিট জানান"), l("Meet your contact", "দায়িত্বপ্রাপ্ত ব্যক্তির সাথে পরিচয়"), l("Plan follow-ups", "ফলো-আপ পরিকল্পনা")],
    l("Unit locations and product areas of interest.", "ইউনিটের ঠিকানা ও আগ্রহের পণ্য।"), terms,
    l("Talk to us", "যোগাযোগ করুন"), "/contact?form=contact"),
  s("documents", l("Certificate & Document Support", "সার্টিফিকেট ও ডকুমেন্ট সাপোর্ট"),
    l("Request the documents your buyer or auditor asks for.", "বায়ার বা অডিটরের চাওয়া ডকুমেন্টের অনুরোধ করুন।"),
    l("Compliance, merchandising and store teams.", "কমপ্লায়েন্স, মার্চেন্ডাইজিং ও স্টোর টিম।"),
    [l("Name the product", "পণ্যের নাম দিন"), l("State the document", "কোন ডকুমেন্ট লাগবে জানান"), l("Receive what is available", "যা আছে তা গ্রহণ করুন")],
    l("Product name, batch if known, and document type.", "পণ্যের নাম, ব্যাচ (জানা থাকলে) ও ডকুমেন্টের ধরন।"), terms,
    l("Request MSDS / SDS", "MSDS / SDS চান"), "/contact?form=msds"),
  s("quotation", l("Quick Price Quotation", "দ্রুত প্রাইস কোটেশন"),
    l("Put several products in one inquiry and ask for a quotation.", "এক ইনকোয়ারিতে একাধিক পণ্য দিয়ে কোটেশন চান।"),
    l("Purchase and supply-chain teams.", "পারচেজ ও সাপ্লাই-চেইন টিম।"),
    [l("Add products to the basket", "বাস্কেটে পণ্য যোগ করুন"), l("Enter quantities", "পরিমাণ লিখুন"), l("Send by WhatsApp or email", "WhatsApp বা ইমেইলে পাঠান")],
    l("Product list, quantity in kg and delivery location.", "পণ্যের তালিকা, কেজিতে পরিমাণ ও ডেলিভারি ঠিকানা।"), terms,
    l("Request a quote", "কোটেশন চান"), "/contact?form=quote"),
  s("lc", l("PI / LC & Import Support", "PI / LC ও ইমপোর্ট সাপোর্ট"),
    l("Help with proforma invoices and letter-of-credit paperwork.", "প্রোফর্মা ইনভয়েস ও এলসি কাগজপত্রে সহায়তা।"),
    l("Commercial teams arranging imports.", "ইমপোর্ট প্রক্রিয়া দেখেন এমন কমার্শিয়াল টিম।"),
    [l("Confirm products", "পণ্য নিশ্চিত করুন"), l("Request a PI", "PI চান"), l("Coordinate LC documents", "LC ডকুমেন্ট সমন্বয়")],
    l("Company details, product list and bank requirements.", "কোম্পানির তথ্য, পণ্য তালিকা ও ব্যাংকের চাহিদা।"), terms,
    l("Ask about PI / LC", "PI / LC নিয়ে জানুন"), "/contact?form=contact"),
  s("shipment", l("Shipment Update", "শিপমেন্ট আপডেট"),
    l("Ask our team where your order stands. This is a personal update, not online tracking.", "আপনার অর্ডারের অবস্থা টিমের কাছ থেকে জানুন। এটি অনলাইন ট্র্যাকিং নয়।"),
    l("Customers with an order in progress.", "চলমান অর্ডার আছে এমন গ্রাহক।"),
    [l("Share your order reference", "অর্ডার রেফারেন্স দিন"), l("Our team checks", "আমাদের টিম যাচাই করে"), l("You receive an update", "আপনি আপডেট পান")],
    l("Order or PI reference.", "অর্ডার বা PI রেফারেন্স।"), terms,
    l("Ask for an update", "আপডেট চান"), "/contact?form=contact"),
];

export const workflow = [
  { title: l("Inquiry", "ইনকোয়ারি"), text: l("Tell us the fibre, process and shade you are working with.", "কোন ফাইবার, প্রসেস ও শেড নিয়ে কাজ করছেন জানান।") },
  { title: l("Lab dip", "ল্যাব ডিপ"), text: l("We match the shade and share dips for your approval.", "শেড ম্যাচ করে অনুমোদনের জন্য ডিপ দিই।") },
  { title: l("Factory trial", "ফ্যাক্টরি ট্রায়াল"), text: l("The approved recipe is tried on your machines.", "অনুমোদিত রেসিপি আপনার মেশিনে ট্রায়াল হয়।") },
  { title: l("Supply & follow-up", "সাপ্লাই ও ফলো-আপ"), text: l("Product is delivered and our team stays in touch.", "পণ্য সরবরাহের পরও আমাদের টিম যোগাযোগে থাকে।") },
];
