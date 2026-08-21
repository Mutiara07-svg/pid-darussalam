import Link from "next/link";

import ImageSlot from "@/components/ui/ImageSlot";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { newsItems } from "@/data/news";

export default function News() {
  return (
    <section id="berita" className="scroll-mt-24 bg-[var(--pid-cream)] px-5 py-14 sm:px-8 sm:py-16 md:py-20 lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
      <div className="mx-auto w-full max-w-[1540px] min-w-0">
        <Reveal>
          <SectionHeading>Berita</SectionHeading>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-10">
          {newsItems.map((item, index) => (
            <Reveal key={item.slug} delay={index * 65}>
              <Link
                href={`/berita/${item.slug}`}
                className="news-card group block h-full min-w-0 bg-white p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pid-green)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--pid-cream)] sm:p-5 lg:p-6"
              >
                <ImageSlot
                  src={item.imageSrc}
                  alt={item.title}
                  className="aspect-square w-full"
                  imageClassName="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <h3 className="mt-5 break-words text-[17px] font-extrabold leading-snug text-black transition-colors duration-200 group-hover:text-[var(--pid-green)] sm:mt-6 sm:text-[19px] lg:text-[20px]">
                  {item.title}
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140} className="mt-10 flex justify-center sm:mt-12">
          <Link href="/berita" className="primary-button">
            Lihat Berita Lainnya
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
