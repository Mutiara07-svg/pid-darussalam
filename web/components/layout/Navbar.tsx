"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import BrandMark from "@/components/ui/BrandMark";
import { navigationItems } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[74px] w-full max-w-[1660px] min-w-0 items-center justify-between gap-3 px-4 py-3 sm:min-h-[80px] sm:gap-5 sm:px-6 md:px-8 xl:min-h-[96px] xl:gap-8 xl:px-10 2xl:px-12">
        <Link
          href="/"
          className="min-w-0 shrink rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pid-green)] focus-visible:ring-offset-4"
          aria-label="Kembali ke halaman utama"
        >
          <BrandMark compact />
        </Link>

        <nav className="hidden min-w-0 xl:block" aria-label="Navigasi utama">
          <ul className="flex flex-nowrap items-center justify-end gap-x-[clamp(1.15rem,2.15vw,2.7rem)] whitespace-nowrap">
            {navigationItems.map((item) => (
              <li key={item.href} className="shrink-0">
                <a className="nav-link" href={pathname === "/" ? item.href : `/${item.href}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 text-black transition active:scale-95 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pid-green)] xl:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`grid overflow-hidden border-t border-black/5 bg-white transition-[grid-template-rows] duration-300 xl:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav className="px-4 py-4 sm:px-6 md:px-8" aria-label="Navigasi mobile">
            <ul className="grid gap-1 sm:grid-cols-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={pathname === "/" ? item.href : `/${item.href}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-[16px] font-bold text-black transition active:scale-[0.99] active:bg-[var(--pid-cream)] hover:bg-[var(--pid-cream)] hover:text-[var(--pid-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pid-green)] sm:text-[17px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
