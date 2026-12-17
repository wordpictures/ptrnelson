import type { MediaKey } from "~/content/types";
import { fallbackSrc, getImage, srcSet } from "~/lib/media";
import { MediaPlaceholder } from "./MediaPlaceholder";

type Props = {
  media: MediaKey;
  /** CSS `sizes` hint for srcset selection. */
  sizes: string;
  alt?: string;
  className?: string;
  /** Above-the-fold media: load eagerly with high priority. */
  priority?: boolean;
};

export function ResponsiveImage({ media, sizes, alt, className, priority = false }: Props) {
  const asset = getImage(media);
  if (!asset) return <MediaPlaceholder label={`Missing media: ${media}`} className={className} />;
  return (
    <img
      className={className}
      src={fallbackSrc(asset)}
      srcSet={srcSet(asset)}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={alt ?? asset.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
