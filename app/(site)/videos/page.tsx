import type { Metadata } from "next";
import { Films } from "@/components/sections/Films";

export const metadata: Metadata = {
  title: "Videos — THRULENSES670",
  description: "Aftermovies, recaps and live sets — every film previews itself; open one to watch it with sound.",
};

export default function VideosPage() {
  return (
    <main>
      <Films />
    </main>
  );
}
