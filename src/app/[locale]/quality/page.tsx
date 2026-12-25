import type { Metadata } from "next";
import { BreadcrumbData, initPage, type LocaleProps } from "@/components/sections/PageShell";
import { CertificateFrames } from "@/components/sections/shared";
import { Breadcrumbs, Demo, Photo } from "@/components/ui";
import { num } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  const bn = locale === "bn";
  return pageMeta(locale, "/quality", bn ? "কোয়ালিটি ও সাসটেইনেবিলিটি" : "Quality and sustainability", bn ? "গুণমান, পরিবেশ ও ডকুমেন্ট হ্যান্ডলিং নিয়ে আমাদের অঙ্গীকার।" : "Our approach to quality, environment and documents.", "/images/categories/enzymes.jpg");
}

export default async function Page({ params }: LocaleProps) {
  const { locale, x } = await initPage(params);
  const title = x("Quality & Sustainability", "কোয়ালিটি ও সাসটেইনেবিলিটি");
  return (
    <>
      <BreadcrumbData locale={locale} items={[[title, "/quality"]]} />
      <section className="wrap pt-6 pb-16 text-center lg:pb-24">
        <Breadcrumbs items={[{ label: title }]} className="text-left" />
        <p className="eyebrow mt-16 lg:mt-24">{title}</p>
        <h1 className="mx-auto mt-5 max-w-3xl">{x("Careful chemistry, honest paperwork", "যত্নশীল কেমিস্ট্রি, সৎ কাগজপত্র")}</h1>
        <p className="lead mx-auto mt-6">{x("We publish a claim only when a valid document stands behind it.", "বৈধ নথি থাকলেই কেবল আমরা কোনো দাবি প্রকাশ করি।")}</p>
      </section>
      <Photo src="/images/categories/enzymes.jpg" alt="" className="aspect-[4/3] w-full md:aspect-[3/1]" sizes="100vw" clip />

      <section className="wrap section grid gap-16 lg:grid-cols-2">
        {([
          [x("Quality commitment", "গুণমানের অঙ্গীকার"), [x("Match the product to the fibre, process and machine before recommending it.", "ফাইবার, প্রসেস ও মেশিন বুঝে তবেই পণ্য সুপারিশ।"), x("Verify shade through lab work before bulk.", "বাল্কের আগে ল্যাবে শেড যাচাই।"), x("Take feedback from the floor seriously and follow it up.", "কারখানার মতামত গুরুত্ব দিয়ে অনুসরণ।")]],
          [x("Environmental commitment", "পরিবেশের অঙ্গীকার"), [x("Suggest options that can reduce water, time and energy where they suit the process.", "প্রসেসে মানালে পানি, সময় ও শক্তি কমানোর বিকল্প প্রস্তাব।"), x("Avoid over-dosing through correct recipe guidance.", "সঠিক রেসিপি নির্দেশনায় অতিরিক্ত ডোজিং এড়ানো।"), x("Encourage safe disposal of containers and residues.", "কনটেইনার ও অবশিষ্টাংশের নিরাপদ নিষ্পত্তিতে উৎসাহ।")]],
        ] as [string, string[]][]).map(([h, list]) => (
          <div key={h}>
            <h2 className="text-2xl lg:text-3xl">{h} <Demo /></h2>
            <ul className="mt-6">{list.map((i) => <li key={i} className="border-t border-line py-5 text-lg">{i}</li>)}</ul>
          </div>
        ))}
      </section>

      <section className="section bg-surface">
        <div className="wrap max-w-4xl">
          <h2>{x("How documents are handled", "ডকুমেন্ট যেভাবে হ্যান্ডল হয়")}</h2>
          <table className="lab-sheet mt-8">
            <tbody>
              {[[x("Request", "অনুরোধ"), x("Name the product and the document you need.", "পণ্য ও প্রয়োজনীয় ডকুমেন্টের নাম দিন।")], [x("Check", "যাচাই"), x("We confirm the document is current and belongs to that product.", "ডকুমেন্টটি হালনাগাদ ও ওই পণ্যেরই কিনা নিশ্চিত করি।")], [x("Share", "প্রেরণ"), x("The verified copy is sent to you directly.", "যাচাইকৃত কপি সরাসরি পাঠানো হয়।")], [x("Label", "চিহ্নিতকরণ"), x("Each certificate states whether it belongs to the company or to a product.", "প্রতিটি সার্টিফিকেট কোম্পানির না পণ্যের, তা লেখা থাকে।")]].map(([k, v], i) => (
                <tr key={k}><th scope="row">{num(locale, `0${i + 1}`)} · {k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="mb-10 text-center">{x("Certificates", "সার্টিফিকেট")}</h2>
        <CertificateFrames />
      </section>
    </>
  );
}
