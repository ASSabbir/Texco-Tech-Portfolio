import data from "@/data/photos.json";

export type Photo = { id: string; url: string; alt: string; author: string; authorUrl: string; page: string };
export const photos = data as Record<string, Photo>;

/** "/images/hero/lab.jpg" → the Unsplash photo for slot "hero/lab", if one was fetched. */
export const photoFor = (src: string) => photos[src.replace(/^\/images\//, "").replace(/\.jpg$/, "")];
export const sized = (url: string, width: number, quality = 75) => `${url}&auto=format&fit=max&w=${width}&q=${quality}`;
export const resolveImage = (src: string, width = 1200) => {
  const p = photoFor(src);
  return p ? sized(p.url, width) : src.replace("about/years.jpg", "about/years-small.jpg");
};
