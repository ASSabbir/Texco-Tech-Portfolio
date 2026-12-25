import type { Metadata } from "next";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { Breadcrumbs, Button, Demo, Photo } from "@/components/ui";
import { cn } from "@/lib/cn";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/case-studies", bn ? "কেস স্টাডি" : "Case studies", bn ? "সমস্যা, পদ্ধতি ও ফলাফল: নমুনা কেস।" : "Problem, approach and result: sample cases.", "/images/cases/knit.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Case Studies", "কেস স্টাডি");
  const cases = [
    { image: "knit", tag: x("Sample case: Knit dyeing unit", "নমুনা কেস: নিট ডাইং ইউনিট"), title: x("Shade variation between lots", "লট থেকে লটে শেডের পার্থক্য"),
      problem: x("Repeat orders of the same shade did not match closely enough.", "একই শেডের রিপিট অর্ডার যথেষ্ট মিলছিল না।"),
      approach: x("Review water, recipe and dosing steps; repeat lab dips under the mill's conditions.", "পানি, রেসিপি ও ডোজিং ধাপ পর্যালোচনা; মিলের কন্ডিশনে ল্যাব ডিপ।"),
      result: x("A written recipe and dosing sequence the shift teams could follow.", "সব শিফট অনুসরণ করতে পারে এমন লিখিত রেসিপি ও ডোজিং ক্রম।") },
    { image: "denim", tag: x("Sample case: Denim washing unit", "নমুনা কেস: ডেনিম ওয়াশিং ইউনিট"), title: x("Back-staining during enzyme wash", "এনজাইম ওয়াশে ব্যাক-স্টেইনিং"),
      problem: x("Indigo redeposited on the fabric and pocket lining.", "ইন্ডিগো কাপড় ও পকেট লাইনিংয়ে আবার বসছিল।"),
      approach: x("Trial an alternative enzyme and anti-back-staining agent at sample scale.", "স্যাম্পল স্কেলে বিকল্প এনজাইম ও অ্যান্টি-ব্যাক-স্টেইনিং এজেন্ট ট্রায়াল।"),
      result: x("A cleaner contrast on samples, carried forward to a bulk trial.", "স্যাম্পলে পরিষ্কার কনট্রাস্ট, এরপর বাল্ক ট্রায়াল।") },
    { image: "yarn", tag: x("Sample case: Yarn dyeing unit", "নমুনা কেস: ইয়ার্ন ডাইং ইউনিট"), title: x("Uneven colour inside packages", "প্যাকেজের ভেতরে অসমান রঙ"),
      problem: x("Inner and outer layers of the package differed.", "প্যাকেজের ভেতর ও বাইরের স্তরে পার্থক্য।"),
      approach: x("Check package density and flow, then adjust the levelling system.", "প্যাকেজ ডেনসিটি ও ফ্লো দেখে লেভেলিং সিস্টেম ঠিক করা।"),
      result: x("A revised heating profile and levelling recommendation.", "সংশোধিত হিটিং প্রোফাইল ও লেভেলিং পরামর্শ।") },
  ];
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/case-studies"]]} />
      <section className="wrap pt-6 pb-12">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="mt-10 max-w-3xl">{x("Problems we are built to work through", "যেসব সমস্যা সমাধানে আমরা কাজ করি")}</h1>
        <p className="lead mt-5">{x("These are illustrative examples, not records of real customers. Verified cases will replace them.", "এগুলো উদাহরণ, কোনো প্রকৃত গ্রাহকের রেকর্ড নয়। যাচাইকৃত কেস পরে বসবে।")} <Demo /></p>
      </section>

      {cases.map((c, i) => (
        <article key={c.image} className={cn("border-t border-line py-12 lg:py-20", i === 1 && "bg-surface")}>
          <div className="wrap grid gap-8 lg:grid-cols-12">
            <Photo src={`/images/cases/${c.image}.jpg`} alt="" className={cn("rounded-xl", i === 2 ? "aspect-[21/9] lg:col-span-12" : "aspect-[4/3] lg:col-span-6", i === 1 && "lg:order-2")} clip />
            <div className={cn(i === 2 ? "lg:col-span-12" : "lg:col-span-6")}>
              <p className="mono text-muted">{c.tag}</p>
              <h2 className="mt-2">{c.title}</h2>
              <dl className={cn("mt-6 grid", i === 2 && "md:grid-cols-3 md:gap-8")}>
                {([[x("Problem", "সমস্যা"), c.problem], [x("Approach", "পদ্ধতি"), c.approach], [x("Result", "ফলাফল"), c.result]] as const).map(([k, v]) => (
                  <div key={k} className={cn("border-t py-4", k === x("Result", "ফলাফল") ? "border-t-3 border-navy" : "border-line")}>
                    <dt className="mono text-muted">{k}</dt>
                    <dd className="mt-1">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </article>
      ))}
      <section className="border-t border-line bg-surface py-12">
        <div className="wrap flex flex-wrap items-center justify-between gap-5">
          <h2 className="text-2xl lg:text-3xl">{x("Facing something similar?", "একই ধরনের সমস্যা?")}</h2>
          <Button href="/contact?form=contact">{x("Ask our technical team", "টেকনিক্যাল টিমকে জিজ্ঞেস করুন")}</Button>
        </div>
      </section>
    </>
  );
}
