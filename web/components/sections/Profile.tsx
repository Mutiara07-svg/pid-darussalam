import Link from "next/link";

import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export default function Profile() {
  return (
    <section id="profil" className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-16 md:py-20 lg:py-24">
      <Reveal className="mx-auto max-w-[980px] text-center">
        <h1 className="text-balance text-[clamp(2rem,4vw,3.5rem)] font-black tracking-[-0.035em] text-black">
          Profil Perguruan Islam Darussalam
        </h1>
        <p className="prose-justify mx-auto mt-7 max-w-[900px] text-[15px] leading-[1.85] text-[#6f6f6f] sm:mt-8 sm:text-[17px] md:text-[18px]">
          {siteConfig.description}{" "}
          <Link
            href="/profil"
            className="profile-more-link whitespace-nowrap font-medium text-[#ef365c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef365c] focus-visible:ring-offset-2"
          >
            Baca Selengkapnya
          </Link>
        </p>
      </Reveal>
    </section>
  );
}
