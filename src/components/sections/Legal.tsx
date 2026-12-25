import { Breadcrumbs, Demo } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { num } from "@/lib/i18n";

export function Legal({ locale, path, title, note, sections }: { locale: string; path: string; title: string; note: string; sections: [string, string][] }) {
  return (
    <div className="wrap pt-6 pb-16 lg:pb-24">
      <Breadcrumbs items={[{ label: title }]} />
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <nav aria-label={locale === "bn" ? "সূচিপত্র" : "Contents"} className="lg:order-2 lg:col-span-3 lg:col-start-10">
          <ol className="border-t-3 border-navy lg:sticky lg:top-24">
            {sections.map(([h], i) => <li key={h} className="border-b border-line"><Link href={`${path}#s${i + 1}`} className="flex min-h-11 items-center gap-3 text-[0.9375rem] hover:text-action"><span className="mono text-muted">{num(locale, i + 1)}</span>{h}</Link></li>)}
          </ol>
        </nav>
        <article className="max-w-2xl lg:order-1 lg:col-span-8">
          <h1 className="lg:text-5xl">{title}</h1>
          <p className="mt-4 text-muted">{note} <Demo /></p>
          {sections.map(([h, p], i) => (
            <section key={h} id={`s${i + 1}`} className="mt-10 scroll-mt-24">
              <h2 className="text-2xl lg:text-2xl">{h}</h2>
              <p className="mt-3">{p}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
