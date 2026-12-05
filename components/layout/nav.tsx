"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Lang } from "@/lib/i18n";

/** The three sections of the site, each on its own page. */
export const NAV_LINKS = [
  { href: "/photos", key: "photos" },
  { href: "/videos", key: "videos" },
  { href: "/contact", key: "contact" },
] as const;

/** True when the current route is (or is inside) `href`. */
export function useIsActive() {
  const pathname = usePathname();
  return (href: string) => pathname === href || pathname.startsWith(`${href}/`);
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const option = (value: Lang) => (
    <button
      key={value}
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      className={`px-1.5 py-0.5 font-mono text-[11px] tracking-[0.15em] transition-colors duration-150 ease-linear ${
        lang === value ? "bg-strobe text-void" : "text-mute hover:bg-strobe hover:text-void"
      }`}
    >
      {value.toUpperCase()}
    </button>
  );
  return (
    <div className={`flex items-center gap-0.5 ${className}`} role="group" aria-label="Language">
      {option("en")}
      {option("es")}
    </div>
  );
}
