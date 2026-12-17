import manifest from "~/content/media-manifest.json";
import type { MediaKey } from "~/content/types";

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  widths: number[];
  alt: string;
};

type Entry = {
  kind: string;
  src?: string;
  width?: number;
  height?: number;
  widths?: number[];
  alt?: string;
  placeholder?: boolean;
};

const entries = manifest as Record<MediaKey, Entry>;

/** Returns the responsive image asset for a key, or null if it fell back to a placeholder. */
export function getImage(key: MediaKey): ImageAsset | null {
  const e = entries[key];
  if (!e || e.placeholder || !e.src || !e.widths) return null;
  return { src: e.src, width: e.width!, height: e.height!, widths: e.widths, alt: e.alt ?? "" };
}

export function srcSet(asset: ImageAsset) {
  return asset.widths.map((w) => `${asset.src}-${w}.webp ${w}w`).join(", ");
}

/** Smallest width that covers `target` CSS px, used as the fallback `src`. */
export function fallbackSrc(asset: ImageAsset, target = 1120) {
  const w = asset.widths.find((x) => x >= target) ?? asset.widths[asset.widths.length - 1];
  return `${asset.src}-${w}.webp`;
}

export function getFile(key: MediaKey): string | null {
  const e = entries[key];
  return e && !e.placeholder && e.src ? e.src : null;
}

export function absoluteUrl(path: string, origin: string) {
  return new URL(path, origin).toString();
}
