import { Carousel } from "~/components/Carousel";
import { CodeBlock } from "~/components/CodeBlock";
import { Divider } from "~/components/Divider";
import { ResponsiveImage } from "~/components/ResponsiveImage";
import { RichText } from "~/components/RichText";
import { VimeoEmbed } from "~/components/VimeoEmbed";
import type { Block, Visibility } from "~/content/types";
import { getImage } from "~/lib/media";
import styles from "./CaseStudy.module.css";

const WIDE_SIZES = "(max-width: 1400px) 80vw, 1120px";

const visibilityClass = (only?: Visibility) =>
  only === "mobile" ? "only-mobile" : only === "not-mobile" ? "not-mobile" : undefined;

function BlockView({ block, lead }: { block: Block; lead: boolean }) {
  switch (block.type) {
    case "p":
      return (
        <p className={styles.copy}>
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className={styles.subheading}>{block.text}</h3>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className={`${styles.copy} ${styles.list}`}>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "image":
      // The section's lead image uses the large radius; inline images use the small one.
      return (
        <ResponsiveImage
          media={block.media}
          sizes={WIDE_SIZES}
          className={lead ? styles.leadImage : styles.inlineImage}
        />
      );
    case "illustration":
      return (
        <div className={styles.illustration}>
          <ResponsiveImage media={block.media} sizes="(max-width: 809px) 260px, 480px" alt="" />
        </div>
      );
    case "gallery":
      return (
        <Carousel
          variant={block.size === "thumb" ? "thumbs" : "gallery"}
          label={`${block.label} images`}
          slides={block.items.map((item) => ({
            key: item.media + (item.only ?? ""),
            className: visibilityClass(item.only),
            label: getImage(item.media)?.alt,
            content: (
              <ResponsiveImage
                media={item.media}
                sizes={block.size === "thumb" ? "369px" : "(max-width: 1400px) 80vw, 1102px"}
              />
            ),
          }))}
        />
      );
    case "vimeo":
      return <VimeoEmbed id={block.id} title={block.title} />;
    case "code":
      return <CodeBlock code={block.code} />;
    case "divider":
      return <Divider className={styles.innerDivider} />;
    case "quote":
      return (
        <blockquote className={styles.quote}>
          {block.lines.map((line) => (
            <p key={line.slice(0, 32)}>{line}</p>
          ))}
          <footer>
            <cite>{block.cite}</cite>
          </footer>
        </blockquote>
      );
  }
}

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className={styles.blocks}>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} lead={i === 0} />
      ))}
    </div>
  );
}
