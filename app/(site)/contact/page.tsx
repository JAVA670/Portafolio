import type { Metadata } from "next";
import { Booking } from "@/components/sections/Booking";
import { StudioBand } from "@/components/sections/StudioBand";

export const metadata: Metadata = {
  title: "Contact — THRULENSES670",
  description: "Book concert and festival photography or film. Based in the USA, available worldwide.",
};

export default function ContactPage() {
  return (
    <main>
      <Booking />
      <StudioBand />
    </main>
  );
}
