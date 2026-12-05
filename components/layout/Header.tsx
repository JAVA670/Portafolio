"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { LensMark } from "@/components/brand/StudioLogo";
import { contact } from "@/lib/mockData";
import { LangToggle, NAV_LINKS, useIsActive } from "@/components/layout/nav";
import { ChromeWordmark } from "@/components/hero/ChromeWordmark";
import { ThornRule } from "@/components/chrome/ThornRule";

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = useIsActive();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ease-linear ${
          scrolled ? "bg-void/95" : "bg-transparent"
        }`}
      >
        <ThornRule
          className={`pointer-events-none absolute inset-x-0 -bottom-[7px] transition-opacity duration-200 ease-linear ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="shell grid h-16 grid-cols-12 items-center gap-x-3">
          <Link href="/" className="col-span-6 w-fit lg:col-span-3" aria-label="THRULENSES670 — home">
            <ChromeWordmark glint={false} className="w-[128px] md:w-[148px]" sizes="160px" />
          </Link>

          <nav className="col-span-6 hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link, i) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`snap-link font-mono text-[11px] uppercase tracking-[0.15em] ${
                    active ? "bg-strobe text-void" : "text-strobe"
                  }`}
                >
                  <span className={active ? "text-void/60" : "text-dim"}>0{i + 1}</span> {t.nav[link.key]}
                </Link>
              );
            })}
            <a
              href={contact.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="snap-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-strobe"
            >
              <LensMark className="h-3 w-3" strokeWidth={2.2} />
              {t.studio.nav} ↗
            </a>
          </nav>

          <div className="col-span-6 flex items-center justify-end gap-4 lg:col-span-3">
            <LangToggle className="hidden lg:flex" />
            <Link
              href="/contact"
              className="label-block label-block--chrome hidden transition-colors duration-150 ease-linear hover:bg-none hover:bg-strobe lg:inline-block"
            >
              {t.nav.book}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="font-mono text-[11px] uppercase tracking-[0.15em] text-strobe lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {t.nav.menu} <span className="text-dim">[+]</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
