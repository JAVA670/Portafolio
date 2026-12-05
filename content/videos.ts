/*
 * ════════════════════════════════════════════════════════════════════════
 *  YOUR VIDEOS PAGE — edit this list to control what shows and in what order
 * ════════════════════════════════════════════════════════════════════════
 *
 *  The page shows the videos exactly in this order, top to bottom.
 *  The FIRST video is the big "featured" one at the top of the page.
 *
 *  HOW TO EDIT (on github.com, no software needed):
 *    1. Open this file on GitHub and click the pencil icon (Edit).
 *    2. Make your change (see below).
 *    3. Click "Commit changes". The website updates in about 2 minutes.
 *
 *  REORDER:  cut a whole { … }, block (from "{" to "},") and paste it
 *            where you want it.
 *  ADD:      copy a block, paste it where you want it, and change the
 *            title and the link. Paste the YouTube link exactly as you
 *            copy it from YouTube (Shorts links work too).
 *  REMOVE:   delete the whole block.
 *
 *  Each block:
 *    title:    the big name on the video (any text, keep it inside "quotes")
 *    details:  optional small line under the title, e.g. "EDC ORLANDO — 2026"
 *    youtube:  the YouTube link            ← use ONE of youtube / vimeo / file
 *    vimeo:    the Vimeo link
 *    file:     a video already stored on the site (the older films)
 *    shape:    optional — "vertical" or "landscape". YouTube Shorts are
 *              vertical automatically, other links landscape.
 *
 *  Keep the commas: every block ends with "},".
 * ════════════════════════════════════════════════════════════════════════
 */

import type { VideoEntry } from "@/lib/videos";

export const videoList: VideoEntry[] = [
  {
    title: "THRULENSES670",
    details: "FEATURED CUT",
    file: "thrulenses-reel",
  },
  {
    title: "LIVE HOW YOU WANT × EDC ORLANDO",
    youtube: "https://www.youtube.com/shorts/zxGoXZ-afls",
  },
  {
    title: "LOOP",
    details: "TECHNO NIGHT RECAP — FORT MYERS",
    youtube: "https://www.youtube.com/shorts/WCQf44qa8PI",
  },
  {
    title: "HALLOWEEN",
    details: "2026",
    file: "halloween-2026",
  },
  {
    title: "AEROTECHNO FESTIVAL",
    details: "MEDELLÍN",
    file: "aerotechno-fest",
  },
  {
    title: "URBAN FEST",
    details: "MEDELLÍN — 2025",
    file: "urban-fest-2025",
  },
  {
    title: "FIESTA DEL DIABLO",
    file: "fiesta-del-diablo",
  },
  {
    title: "GENESIS",
    details: "AFTERMOVIE",
    file: "genesis-aftermovie",
  },
  {
    title: "MIJA",
    file: "mija",
  },
  {
    title: "MALUNA FEST",
    file: "maluna-fest",
  },
  {
    title: "PSICODDELIC",
    details: "VHS CUT",
    file: "psicoddelic",
  },
  {
    title: "LILITH",
    file: "lilith",
  },
];
