"use client";
import NextImage, { type ImageProps } from "next/image";
import { photoFor, sized } from "@/lib/photos";

/** next/image that swaps a bundled file for its Unsplash photo, served straight from Unsplash. */
export default function SiteImage({ src, alt, ...rest }: ImageProps & { src: string }) {
  const photo = photoFor(src);
  if (!photo) return <NextImage src={src} alt={alt} {...rest} />;
  return <NextImage src={photo.url} alt={alt} loader={({ src, width, quality }) => sized(src, width, quality)} {...rest} />;
}
