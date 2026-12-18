import styles from "./VimeoEmbed.module.css";

/** Lazy, privacy-friendly (dnt=1) 16:9 Vimeo player. Never autoplays. */
export function VimeoEmbed({ id, title }: { id: string; title: string }) {
  const src = `https://player.vimeo.com/video/${id}?dnt=1&title=0&byline=0&portrait=0`;
  return (
    <div className={styles.frame}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="fullscreen; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
