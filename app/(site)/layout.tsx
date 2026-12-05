import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/fx/Cursor";
import { ScrollProgress } from "@/components/fx/ScrollProgress";

/**
 * Shared shell for the concert site's pages (landing, photos, videos,
 * contact). Kept in a route group so /coliving keeps its own layout.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Header />
      {children}
      <Footer />
    </>
  );
}
