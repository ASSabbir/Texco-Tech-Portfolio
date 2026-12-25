import Image from "@/components/ui/SiteImage";
import { useLocale } from "next-intl";
import { Demo, Swatch } from "@/components/ui";
import { fibers, getCategory } from "@/data/categories";
import { AddButton } from "@/features/basket/AddButton";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n";
import type { Product } from "@/types";

export function ProductCard({ p, view }: { p: Product; view: "list" | "grid" }) {
  const locale = useLocale();
  const cat = getCategory(p.category)!;
  const name = pick(locale, p.name);
  const href = `/products/${p.category}/${p.slug}`;
  // crop each series differently so neighbouring demo items do not look identical
  const crop = { objectPosition: ["50% 50%", "88% 40%", "12% 60%"]["ABC".indexOf(p.series?.slice(-1) ?? "A")] };
  const chips = (
    <ul className="flex flex-wrap gap-1.5">
      {p.fibers.map((f) => <li key={f} className="rounded-sm bg-surface px-2 py-0.5 text-[0.8125rem]">{pick(locale, fibers[f])}</li>)}
    </ul>
  );

  if (view === "grid") {
    return (
      <li className="flex flex-col rounded-xl border border-line hover:border-navy">
        <Link href={href} className="group block">
          <div className="zoom aspect-[4/3] rounded-t-xl"><Image src={cat.image} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" style={crop} /></div>
          <div className="p-4">
            <p className="mono flex items-center justify-between gap-2 text-muted">{p.code} <Demo /></p>
            <h3 className="mt-1 text-lg group-hover:underline">{name}</h3>
          </div>
        </Link>
        <div className="mt-auto grid gap-3 px-4 pb-4">
          {chips}
          <AddButton slug={p.slug} name={name} />
        </div>
      </li>
    );
  }

  return (
    <li className="grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-3 rounded-xl border border-line p-3 hover:border-navy sm:grid-cols-[8rem_1fr_auto] sm:items-center">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="zoom aspect-square rounded-md">
        <Image src={cat.image} alt="" fill sizes="128px" className="object-cover" style={crop} />
      </Link>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Swatch color={cat.swatch}><span className="code">{p.code}</span></Swatch>
          {p.brand && <span className="mono text-muted">{p.brand}</span>}
          <Demo />
        </div>
        <h3 className="mt-2 text-lg lg:text-xl"><Link href={href} className="hover:underline">{name}</Link></h3>
        <p className="mt-0.5 mb-2 text-sm text-muted">{pick(locale, p.use)}</p>
        {chips}
      </div>
      <AddButton slug={p.slug} name={name} className="col-span-2 sm:col-span-1" />
    </li>
  );
}
