import type { Metadata } from "next";
import { Work } from "@/components/sections/Work";
import { Index } from "@/components/sections/Index";
import { Ticker } from "@/components/sections/Ticker";
import { artists, stages } from "@/lib/mockData";

export const metadata: Metadata = {
  title: "Photos — THRULENSES670",
  description: "Concert and festival photography — EDC, fire and cold-light chapters, with the artists and stages behind them.",
};

export default function PhotosPage() {
  return (
    <main>
      <Work />
      <Ticker items={artists} />
      <Index />
      <Ticker items={stages.map((stage) => stage.name)} reverse duration={80} />
    </main>
  );
}
