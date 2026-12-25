import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Demo, Photo } from "@/components/ui";
import { mailtoUrl } from "@/lib/contact";
import { num } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/career", bn ? "ক্যারিয়ার" : "Career", bn ? "TeXco Tech-এ কাজের সুযোগ।" : "Work with TeXco Tech.", "/images/career/team.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Career", "ক্যারিয়ার");
  const jobs = [
    { role: x("Technical Sales Executive", "টেকনিক্যাল সেলস এক্সিকিউটিভ"), place: x("Dhaka and Gazipur", "ঢাকা ও গাজীপুর"), text: x("Visit dyeing units, understand requirements and coordinate trials. A textile background helps.", "ডাইং ইউনিট ভিজিট, চাহিদা বোঝা ও ট্রায়াল সমন্বয়। টেক্সটাইল ব্যাকগ্রাউন্ড সহায়ক।") },
    { role: x("Lab Technician", "ল্যাব টেকনিশিয়ান"), place: x("Dhaka", "ঢাকা"), text: x("Prepare lab dips, record recipes and keep the shade library in order.", "ল্যাব ডিপ তৈরি, রেসিপি লিপিবদ্ধ ও শেড লাইব্রেরি গোছানো।") },
    { role: x("Commercial Officer", "কমার্শিয়াল অফিসার"), place: x("Dhaka", "ঢাকা"), text: x("Handle PI, LC documents and shipment follow-up.", "PI, LC ডকুমেন্ট ও শিপমেন্ট ফলো-আপ।") },
  ];
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/career"]]} />
      <section className="relative">
        <Photo src="/images/career/team.jpg" alt={x("Wall of colour swatches", "রঙের সোয়াচের দেয়াল")} className="h-72 w-full lg:h-[28rem]" sizes="100vw" priority />
        <div className="wrap">
          <div className="relative -mt-20 rounded-t-xl bg-bg pt-6 pr-6 lg:max-w-3xl lg:pt-10">
            <Breadcrumbs items={[{ label: title }]} />
            <h1 className="mt-5">{x("Work where colour gets solved", "রঙের সমাধান যেখানে হয়, সেখানে কাজ করুন")}</h1>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>{x("Open roles", "খোলা পদ")} <Demo /></h2>
        <ul className="mt-8 border-t-3 border-navy">
          {jobs.map((j, i) => (
            <li key={j.role} className="grid gap-4 border-b border-line py-7 lg:grid-cols-12 lg:items-center">
              <p className="mono text-muted lg:col-span-1">{num(locale, `0${i + 1}`)}</p>
              <div className="lg:col-span-4"><h3>{j.role}</h3><p className="mono mt-1 flex items-center gap-1.5 text-muted"><MapPin size={14} strokeWidth={1.5} />{j.place}</p></div>
              <p className="lg:col-span-4">{j.text}</p>
              <p className="lg:col-span-3 lg:text-right"><a href={mailtoUrl(`CV: ${j.role}`)} className="btn btn-outline"><Mail size={17} strokeWidth={1.5} />{x("Email your CV", "ইমেইলে CV পাঠান")}</a></p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">{x("Attach your CV in the email. This website does not upload files.", "ইমেইলে CV সংযুক্ত করুন। এই ওয়েবসাইটে ফাইল আপলোড হয় না।")}</p>
      </section>
    </>
  );
}
