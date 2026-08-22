import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { InstagramIcon, WhatsappIcon } from "@/components/icons/SocialIcons";
import ImageSlot from "@/components/ui/ImageSlot";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { schoolUnits } from "@/data/schoolUnits";
import { safeExternalHref } from "@/lib/links";

export default function SchoolUnits() {
  return (
    <section id="unit-sekolah" className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-16 md:py-20 lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
      <div className="mx-auto w-full max-w-[1540px] min-w-0">
        <Reveal>
          <SectionHeading className="items-start">
            <span>Unit</span>
            <br />
            <span>Sekolah</span>
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-5 sm:mt-12 sm:gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-7">
          {schoolUnits.map((unit, index) => (
            <Reveal key={unit.slug} delay={Math.min(index * 45, 180)}>
              <article className="school-unit-card group relative min-w-0 overflow-hidden bg-[var(--pid-green)]">
                <ImageSlot
                  src={unit.imageSrc}
                  alt={`Foto ${unit.name}`}
                  className="absolute inset-0 h-full w-full bg-[var(--pid-green)]"
                  imageClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(39,122,82,.95),rgba(39,122,82,.72))] transition-colors duration-300 group-hover:bg-[linear-gradient(90deg,rgba(31,105,69,.96),rgba(39,122,82,.62))]" />

                <div className="relative z-10 flex min-h-[150px] min-w-0 flex-col items-start justify-center gap-5 px-5 py-6 sm:min-h-[160px] sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:min-h-[165px] xl:px-8">
                  <h3 className="min-w-0 text-[clamp(1.9rem,7vw,2.8rem)] font-black leading-[0.98] tracking-[-0.04em] text-white sm:max-w-[44%] sm:text-[clamp(2rem,4.2vw,2.8rem)] lg:text-[clamp(2rem,2.6vw,2.75rem)]">
                    {unit.name}
                  </h3>

                  <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:shrink-0 sm:flex-nowrap sm:gap-3 xl:gap-4">
                    <a
                      href={safeExternalHref(unit.whatsappUrl, "#unit-sekolah")}
                      target={unit.whatsappUrl ? "_blank" : undefined}
                      rel={unit.whatsappUrl ? "noreferrer" : undefined}
                      className="unit-icon-button"
                      aria-label={`WhatsApp ${unit.name}`}
                      title={unit.whatsappUrl ? `WhatsApp ${unit.name}` : "Tautan WhatsApp belum diisi"}
                    >
                      <WhatsappIcon className="h-6 w-6" />
                    </a>
                    <a
                      href={safeExternalHref(unit.instagramUrl, "#unit-sekolah")}
                      target={unit.instagramUrl ? "_blank" : undefined}
                      rel={unit.instagramUrl ? "noreferrer" : undefined}
                      className="unit-icon-button"
                      aria-label={`Instagram ${unit.name}`}
                      title={unit.instagramUrl ? `Instagram ${unit.name}` : "Tautan Instagram belum diisi"}
                    >
                      <InstagramIcon className="h-6 w-6" />
                    </a>
                    {unit.websiteUrl ? (
                      <a
                        href={unit.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="unit-icon-button unit-arrow-button"
                        aria-label={`Buka situs ${unit.name}`}
                      >
                        <ArrowRight />
                      </a>
                    ) : (
                      <Link
                        href={`/unit-sekolah/${unit.slug}`}
                        className="unit-icon-button unit-arrow-button"
                        aria-label={`Buka halaman ${unit.name}`}
                      >
                        <ArrowRight />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
