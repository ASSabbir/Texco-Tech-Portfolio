import type { Metadata } from "next";
import { Legal } from "@/components/sections/Legal";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { pageMeta } from "@/lib/seo";

const TITLE = { en: "Privacy Policy", bn: "প্রাইভেসি পলিসি" };
const DESC = { en: "How this website treats your information.", bn: "এই ওয়েবসাইট আপনার তথ্য কীভাবে ব্যবহার করে।" };
const SECTIONS: Record<"en" | "bn", [string, string][]> = {
  en: [["What this site collects", "This demonstration website has no server database. Form entries stay in your browser until you choose to send them."], ["Inquiry basket", "Products you add are saved in your browser's local storage on this device. You can remove them at any time."], ["WhatsApp and email", "When you open a prepared message, that service handles it under its own privacy terms."], ["Photos", "Some photographs load directly from Unsplash, which receives your network address when they do."], ["Maps", "The map loads only when you ask for it. The map provider may then receive your network address."], ["Contact", "For privacy questions, write to mail@texcotech.com."]],
  bn: [["সাইট কী সংগ্রহ করে", "এই প্রদর্শনী ওয়েবসাইটে কোনো সার্ভার ডেটাবেস নেই। ফর্মের তথ্য আপনি না পাঠানো পর্যন্ত ব্রাউজারেই থাকে।"], ["ইনকোয়ারি বাস্কেট", "যোগ করা পণ্য এই ডিভাইসের ব্রাউজারের লোকাল স্টোরেজে থাকে। যেকোনো সময় মুছতে পারেন।"], ["WhatsApp ও ইমেইল", "তৈরি বার্তা খুললে সংশ্লিষ্ট সেবা তার নিজস্ব প্রাইভেসি শর্তে সেটি পরিচালনা করে।"], ["ছবি", "কিছু ছবি সরাসরি Unsplash থেকে লোড হয়; তখন Unsplash আপনার নেটওয়ার্ক ঠিকানা পায়।"], ["ম্যাপ", "আপনি চাইলে তবেই ম্যাপ লোড হয়। তখন ম্যাপ সেবাদাতা আপনার নেটওয়ার্ক ঠিকানা পেতে পারে।"], ["যোগাযোগ", "প্রাইভেসি বিষয়ে লিখুন: mail@texcotech.com।"]],
};

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const k = locale === "bn" ? "bn" : "en";
  return pageMeta(locale, "/privacy", TITLE[k], DESC[k]);
}

export default async function PrivacyPage({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const k = locale === "bn" ? "bn" : "en";
  return (
    <>
      <BreadcrumbData locale={locale} items={[[TITLE[k], "/privacy"]]} />
      <Legal locale={locale} path="/privacy" title={TITLE[k]} sections={SECTIONS[k]} note={x("Draft text. It needs legal review before launch.", "খসড়া লেখা। চালুর আগে আইনি পর্যালোচনা প্রয়োজন।")} />
    </>
  );
}
