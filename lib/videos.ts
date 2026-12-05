/**
 * Turns the hand-edited list in content/videos.ts into what the Videos page
 * needs. The page order is exactly the list order (first = featured).
 */
import { videoList } from "@/content/videos";

export type VideoEntry = {
  title: string;
  details?: string;
  youtube?: string;
  vimeo?: string;
  /** Slug of a film stored in public/assets/videos/aftermovies/. */
  file?: string;
  shape?: "vertical" | "landscape";
};

export type Video = {
  id: string;
  kind: "file" | "youtube" | "vimeo";
  title: string;
  /** Small line under the title (verified context only). */
  meta?: string;
  /** Display aspect ratio (w / h). */
  ratio: number;
  /** Format badge, e.g. "16:9". */
  label: string;
  // Local films
  /** Full-length cut with sound — loads only when the theater opens. */
  src?: string;
  /** Short silent loop autoplayed while scrolling. */
  preview?: string;
  /** Poster for the theater. */
  poster?: string;
  /** First frame of the preview, so poster → video swaps seamlessly. */
  still?: string;
  // Streamed films
  youtubeId?: string;
  vimeoId?: string;
  /** Thumbnail candidates, best first. */
  thumbs?: string[];
};

const VIDEO_DIR = "/assets/videos/aftermovies";

/** Measured display ratios of the stored films (scripts/make-previews.mjs). */
const FILE_RATIOS: Record<string, number> = {
  "thrulenses-reel": 1.7778,
  "halloween-2026": 0.5625,
  "aerotechno-fest": 0.5625,
  "urban-fest-2025": 1.7778,
  "fiesta-del-diablo": 1.7778,
  "genesis-aftermovie": 1.7778,
  mija: 0.5797,
  "maluna-fest": 0.5627,
  psicoddelic: 0.5625,
  lilith: 0.5625,
};

const VERTICAL = 9 / 16;
const LANDSCAPE = 16 / 9;

/** YouTube id from any link form: watch?v=, youtu.be/, shorts/, embed/, live/. */
export function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live|v)\/)([\w-]{11})/);
  return m?.[1] ?? (/^[\w-]{11}$/.test(url.trim()) ? url.trim() : undefined);
}

export function vimeoId(url: string) {
  return url.match(/vimeo\.com\/(?:video\/)?(\d+)/)?.[1] ?? (/^\d+$/.test(url.trim()) ? url.trim() : undefined);
}

const labelFor = (ratio: number) => (ratio < 1 ? "9:16" : ratio > 1.6 ? "16:9" : ratio > 1.4 ? "3:2" : "1:1");

function build(entry: VideoEntry, index: number): Video | null {
  const base = { title: entry.title.trim(), meta: entry.details?.trim() || undefined };
  const shaped = (fallback: number) =>
    entry.shape === "vertical" ? VERTICAL : entry.shape === "landscape" ? LANDSCAPE : fallback;

  if (entry.youtube) {
    const id = youtubeId(entry.youtube);
    if (!id) return null;
    const ratio = shaped(entry.youtube.includes("/shorts/") ? VERTICAL : LANDSCAPE);
    return {
      ...base,
      id: `yt-${id}-${index}`,
      kind: "youtube",
      youtubeId: id,
      ratio,
      label: labelFor(ratio),
      // oardefault is the vertical frame YouTube makes for Shorts.
      thumbs:
        ratio < 1
          ? [`https://i.ytimg.com/vi/${id}/oardefault.jpg`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`]
          : [`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    };
  }

  if (entry.vimeo) {
    const id = vimeoId(entry.vimeo);
    if (!id) return null;
    const ratio = shaped(LANDSCAPE);
    return { ...base, id: `vm-${id}-${index}`, kind: "vimeo", vimeoId: id, ratio, label: labelFor(ratio) };
  }

  if (entry.file) {
    const slug = entry.file.trim();
    const ratio = shaped(FILE_RATIOS[slug] ?? LANDSCAPE);
    return {
      ...base,
      id: `file-${slug}-${index}`,
      kind: "file",
      ratio,
      label: labelFor(ratio),
      src: `${VIDEO_DIR}/${slug}.mp4`,
      poster: `${VIDEO_DIR}/${slug}-poster.jpg`,
      preview: `${VIDEO_DIR}/${slug}-preview.mp4`,
      still: `${VIDEO_DIR}/${slug}-preview.jpg`,
    };
  }
  return null;
}

/** The Videos page, in order. Entries with a missing or unreadable link are skipped. */
export const videos: Video[] = videoList.flatMap((entry, i) => {
  const video = build(entry, i);
  if (!video && process.env.NODE_ENV !== "production") {
    console.warn(`[videos] Skipped entry ${i + 1} ("${entry.title}") — add a youtube, vimeo or file link.`);
  }
  return video ? [video] : [];
});
