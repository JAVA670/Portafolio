import { Preloader } from "@/components/fx/Preloader";
import { Hero } from "@/components/sections/Hero";

/** Landing: the hero with its three doors — Photos, Videos, Contact. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Hero />
      </main>
    </>
  );
}
