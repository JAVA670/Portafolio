"use client";

import { useState } from "react";
import { SectionHead } from "@/components/fx/SectionHead";
import { ImageReveal } from "@/components/fx/ImageReveal";
import { FilmPreview } from "@/components/ui/FilmPreview";
import { VideoModal } from "@/components/sections/VideoModal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Sigil } from "@/components/chrome/Sigil";
import { ThornCorners } from "@/components/chrome/ThornCorners";
import { ChromeCorners } from "@/components/chrome/Ornaments";
import { contact, videos, type Video } from "@/lib/mockData";

/** Order is exactly content/videos.ts: the first film is featured, the rest follow. */
const [featured, ...rest] = videos;
const featuredVertical = featured.ratio < 1;

const metaLine = (video: Video) => video.meta ?? "";

/** Thorn-star record light + running number. */
function LiveTag({ index }: { index: number }) {
  return (
    <span className="cut-sm meta flex items-center gap-1.5 bg-void px-2.5 py-1 text-strobe">
      <Sigil className="h-2.5 w-2.5 animate-blink text-chrome" />
      {String(index).padStart(2, "0")}
    </span>
  );
}

/** Solid black title plate — hard edges instead of a soft scrim. */
function TitlePlate({ title, meta, size }: { title: string; meta: string; size: string }) {
  return (
    <span className="cut-sm block min-w-0 max-w-full bg-void px-3 pb-2 pt-2.5 md:px-4">
      <span className={`display line-clamp-2 block break-words ${size}`}>{title}</span>
      <span className="meta mt-1 block truncate text-strobe/80">{meta || " "}</span>
    </span>
  );
}

/**
 * One film on the wall. Tiles sit in justified rows: each grows in
 * proportion to its aspect ratio from a basis of ratio × row height, so
 * every film keeps its true shape, rows fill the width exactly and the
 * order is precisely the list order. Phones: two verticals or one
 * landscape per row.
 */
function FilmTile({
  video,
  index,
  onPlay,
}: {
  video: Video;
  index: number;
  onPlay: (video: Video) => void;
}) {
  const { t } = useLanguage();
  const narrow = video.ratio < 1;
  return (
    <button
      type="button"
      data-cursor="PLAY"
      onClick={() => onPlay(video)}
      className="group relative block min-w-0 grow-[var(--r)] basis-[calc(var(--r)*var(--h))] text-left"
      style={{ ["--r" as string]: video.ratio }}
      aria-label={`${t.films.sound}: ${video.title}`}
    >
      <ImageReveal className="w-full bg-ink" style={{ aspectRatio: video.ratio }} delay={(index % 3) * 0.06}>
        <FilmPreview
          video={video}
          className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </ImageReveal>

      <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-hairline transition-shadow duration-150 ease-linear group-hover:ring-strobe/70" aria-hidden />
      <ThornCorners />

      <span className="pointer-events-none absolute inset-0 flex flex-col justify-between p-2.5 md:p-3.5">
        <span className="flex items-start justify-between gap-2">
          <LiveTag index={index} />
          <span className="cut-sm meta bg-void px-2 py-1 text-strobe">{video.label}</span>
        </span>
        <span className="flex items-end justify-between gap-2">
          <TitlePlate
            title={video.title}
            meta={metaLine(video)}
            size={narrow ? "text-[clamp(18px,1.7vw,30px)]" : "text-[clamp(24px,2.6vw,46px)]"}
          />
          <span className="cut-sm flex h-9 shrink-0 items-center gap-2 bg-strobe px-3 font-mono text-[11px] uppercase tracking-[0.15em] text-void transition-colors duration-150 ease-linear group-hover:chrome-plate group-hover:text-void md:h-11">
            ▶{!narrow && <span className="hidden lg:inline">{t.films.play}</span>}
          </span>
        </span>
      </span>
    </button>
  );
}

/** Closing panel: more cuts live on Instagram. */
function InstagramPanel() {
  const { t } = useLanguage();
  return (
    <div
      className="relative min-w-0 basis-full md:grow-[var(--r)] md:basis-[calc(var(--r)*var(--h))]"
      // A wide closing tile: it shares the last row and stretches to its height.
      style={{ ["--r" as string]: 2.5 }}
    >
      <a
        href={contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="OPEN"
        className="cut-lg group relative flex h-full min-h-[240px] flex-col justify-between gap-6 overflow-hidden bg-ink p-5 transition-colors duration-150 ease-linear hover:bg-steel md:p-8"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="meta flex items-center gap-2 text-strobe">
            <Sigil className="h-2.5 w-2.5 text-chrome" />
            {t.films.more}
          </span>
          <span className="meta text-strobe transition-colors duration-150 ease-linear group-hover:text-chrome">IG ↗</span>
        </span>
        <span>
          <span className="display chrome-text block text-[clamp(34px,4.6vw,78px)] normal-case">@{contact.instagram}</span>
          <span className="mt-3 flex items-end justify-between gap-4">
            <span className="max-w-[36ch] text-[14px] leading-[1.5] text-mute md:text-[15px]">{t.films.moreText}</span>
            <span className="cut-sm shrink-0 bg-strobe px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-void transition-colors duration-150 ease-linear group-hover:chrome-plate group-hover:text-void">
              {t.films.follow} ↗
            </span>
          </span>
        </span>
      </a>
      <ChromeCorners corners={["tr", "bl"]} className="w-[84px] md:w-[124px]" />
    </div>
  );
}

/**
 * 03 FILMS — every cut previews itself. Short silent loops autoplay as
 * they scroll into view (and pause when they leave); a click opens the
 * full film with sound in the theater.
 */
export function Films() {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState<Video | null>(null);

  return (
    <section id="films" className="relative">
      <SectionHead label={t.films.label} title={t.films.title} sub={t.films.sub} />

      {/* Featured */}
      <div className="shell mt-14 md:mt-20">
        <button
          type="button"
          data-cursor="PLAY"
          onClick={() => setPlaying(featured)}
          className={`group relative block text-left ${
            featuredVertical ? "mx-auto w-full max-w-[calc(82svh*0.5625)]" : "w-full"
          }`}
          aria-label={`${t.films.sound}: ${featured.title}`}
        >
          <ImageReveal className={`bg-ink ${featuredVertical ? "aspect-[9/16]" : "aspect-[4/5] sm:aspect-video"}`}>
            <FilmPreview
              video={featured}
              className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
          </ImageReveal>
          <ThornCorners always />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 md:p-7">
            <div className="flex items-start justify-between gap-3">
              <span className="label-block label-block--chrome">
                <Sigil className="mr-2 h-2.5 w-2.5 -translate-y-px animate-blink text-void" />
                {t.films.featured}
              </span>
              <span className="cut-sm meta bg-void px-2.5 py-1 text-strobe">{featured.label}</span>
            </div>
            <div className="flex items-end justify-between gap-4">
              <TitlePlate title={featured.title} meta={metaLine(featured)} size="text-[clamp(40px,6.4vw,110px)]" />
              <span className="cut-sm flex h-16 shrink-0 items-center gap-2.5 bg-strobe px-5 font-mono text-[12px] uppercase tracking-[0.15em] text-void transition-colors duration-150 ease-linear group-hover:chrome-plate group-hover:text-void md:h-20 md:px-7">
                ▶<span className="hidden sm:inline">{t.films.sound}</span>
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Wall of live previews — exact list order, every film at its true shape */}
      <div className="shell mt-3 flex flex-wrap gap-3 [--h:240px] md:[--h:290px] xl:[--h:330px]">
        {rest.map((video, i) => (
          <FilmTile key={video.id} video={video} index={i + 2} onPlay={setPlaying} />
        ))}
        <InstagramPanel />
      </div>

      <VideoModal video={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
