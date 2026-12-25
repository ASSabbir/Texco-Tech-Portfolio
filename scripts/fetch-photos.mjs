// Fills src/data/photos.json with Unsplash photos for each image slot.
//   npm run photos                      fetch every empty slot
//   npm run photos -- industries/denim  swap that slot for the next candidate
//   npm run photos -- --reset           pick everything again
// Photos are hotlinked and credited, as the Unsplash API guidelines require.
// Without a key or a connection the site keeps its bundled images, so this never fails a build.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const root = new URL("..", import.meta.url);
const MANIFEST = new URL("src/data/photos.json", root);

function key() {
  if (process.env.UNSPLASH_ACCESS_KEY) return process.env.UNSPLASH_ACCESS_KEY;
  const env = new URL(".env.local", root);
  return existsSync(env) ? readFileSync(env, "utf8").match(/^UNSPLASH_ACCESS_KEY=(.+)$/m)?.[1].trim() : undefined;
}

// One search feeds several slots, which keeps a run inside the 50 requests/hour demo limit.
// [query, orientation, words that suggest a relevant photo, slots]
const SEARCHES = [
  ["textile dyeing factory", "landscape", /dye|textile|fabric|factory|mill/i, ["hero/dyebath", "about/dye", "industries/washing"]],
  ["colorful fabric rolls", "landscape", /fabric|textile|cloth|roll/i, ["hero/fabric", "categories/finishing", "facility/shipment", "about/years"]],
  ["chemistry laboratory glassware", "landscape", /lab|flask|beaker|glass|chemi|test tube/i, ["hero/lab", "facility/lab", "categories/auxiliaries", "news/workshop"]],
  ["dye pigment powder", "landscape", /powder|pigment|dye|colou?r/i, ["categories/reactive", "categories/acid", "categories/pigment"]],
  ["thread spools yarn cones", "landscape", /yarn|thread|spool|cone|bobbin/i, ["about/cones", "industries/yarn", "cases/yarn", "news/expo"]],
  ["denim fabric texture", "portrait", /denim|jeans/i, ["industries/denim", "categories/vat", "cases/denim"]],
  ["knitted fabric texture close up", "portrait", /knit|fabric|textile|wool/i, ["industries/knit", "categories/cationic", "cases/knit"]],
  ["woven cotton fabric texture", "portrait", /fabric|cotton|linen|weave|woven|textile/i, ["industries/woven", "categories/softeners", "categories/optical"]],
  ["textile printing", "portrait", /print|textile|fabric/i, ["industries/printing", "news/launch"]],
  ["ink in water color", "landscape", /ink|water|liquid|paint/i, ["categories/disperse", "categories/enzymes"]],
  ["industrial machinery textile", "landscape", /machine|industr|factory|loom/i, ["categories/machinery", "facility/trial"]],
  ["warehouse chemical drums", "landscape", /warehouse|drum|barrel|storage/i, ["facility/warehouse"]],
  ["modern office building exterior", "landscape", /building|office|architecture/i, ["facility/office"]],
];

const access = key();
const args = process.argv.slice(2);
const swap = args.filter((a) => !a.startsWith("--"));
const manifest = args.includes("--reset") ? {} : JSON.parse(readFileSync(MANIFEST, "utf8"));
const save = () => writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");

async function api(url) {
  const res = await fetch(url, { headers: { Authorization: `Client-ID ${access}`, "Accept-Version": "v1" }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(res.status === 403 ? "rate limit reached, run `npm run photos` again in an hour" : `Unsplash answered ${res.status}`);
  return res.json();
}

async function main() {
  if (!access) return console.log("photos: no UNSPLASH_ACCESS_KEY, keeping bundled images");
  const used = new Set(Object.values(manifest).map((p) => p.id));
  const picked = [];
  try {
    for (const [query, orientation, relevant, slots] of SEARCHES) {
      const wanted = slots.filter((s) => !manifest[s] || swap.includes(s));
      if (!wanted.length) continue;
      const q = new URLSearchParams({ query, orientation, per_page: "30", content_filter: "high" });
      const { results } = await api(`https://api.unsplash.com/search/photos?${q}`);
      // free photos whose description mentions the subject come first
      const pool = results.filter((r) => !r.premium && !r.plus);
      const score = (r) => (relevant.test(`${r.alt_description ?? ""} ${r.description ?? ""}`) ? 1 : 0);
      pool.sort((a, b) => score(b) - score(a));
      for (const slot of wanted) {
        // remember rejected photos so repeated swaps keep moving forward
        const skip = manifest[slot] ? [...(manifest[slot].skip ?? []), manifest[slot].id] : [];
        const photo = pool.find((r) => !used.has(r.id) && !skip.includes(r.id));
        if (!photo) continue;
        used.add(photo.id);
        manifest[slot] = {
          id: photo.id,
          url: photo.urls.raw,
          alt: photo.alt_description ?? "",
          author: photo.user.name,
          authorUrl: photo.user.links.html,
          page: photo.links.html,
          ...(skip.length && { skip }),
        };
        picked.push(photo.links.download_location);
      }
      save();
    }
    // tells Unsplash (and the photographer) that the photo is in use
    for (const url of picked) await api(url);
  } catch (error) {
    console.log(`photos: ${error.message}. Slots without a photo keep the bundled image.`);
  }
  save();
  console.log(`photos: ${Object.keys(manifest).length} Unsplash photos in use (${picked.length} new)`);
}

await main();
