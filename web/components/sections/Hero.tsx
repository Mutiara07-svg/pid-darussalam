"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const AUTO_SLIDE_INTERVAL_MS = 4000;

export default function Hero() {
  const slides = siteConfig.heroImages;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section aria-label="Banner utama" className="bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[2.2/1]">
        {slides.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt="Upacara Kemerdekaan Republik Indonesia di Perguruan Islam Darussalam"
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-1000 ease-in-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}

        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-black/10" />

        <div className="absolute inset-0 flex items-end sm:items-center">
          <div className="w-full px-5 pb-10 sm:px-8 sm:pb-0 md:px-10 lg:px-14">
            <p className="text-[12px] font-extrabold tracking-[0.18em] text-[var(--pid-yellow)] sm:text-[14px]">
              17 AGUSTUS
            </p>
            <h1 className="mt-2 max-w-[820px] text-[clamp(1.7rem,5.5vw,3.25rem)] leading-[1.08] font-black tracking-[-0.02em] text-white">
              Upacara Kemerdekaan Republik Indonesia
            </h1>
          </div>
        </div>

        {slides.length > 1 && (
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-6">
            {slides.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Tampilkan foto ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/75",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
