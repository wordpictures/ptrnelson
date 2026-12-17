import type { MetaDescriptor } from "react-router";
import { site } from "~/content/site";
import { getFile } from "./media";
import type { MediaKey } from "~/content/types";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image: MediaKey;
};

/** Title, description, canonical, Open Graph and Twitter tags for one page. */
export function pageMeta({ title, description, path, image }: PageMeta): MetaDescriptor[] {
  const url = new URL(path, site.origin).toString();
  const imagePath = getFile(image);
  const imageUrl = imagePath ? new URL(imagePath, site.origin).toString() : undefined;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    ...(imageUrl
      ? [
          { property: "og:image", content: imageUrl },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(imageUrl ? [{ name: "twitter:image", content: imageUrl }] : []),
  ];
}
