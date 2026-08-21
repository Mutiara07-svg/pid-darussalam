import ImageSlot from "@/components/ui/ImageSlot";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section aria-label="Banner utama" className="bg-white">
      <div className="mx-auto w-full max-w-[1720px] overflow-hidden">
        <ImageSlot
          src={siteConfig.heroImageSrc}
          alt="Banner utama Perguruan Islam Darussalam"
          className="aspect-[2.42/1] w-full bg-white"
          imageClassName="object-contain"
          sizes="100vw"
          priority
        />
      </div>
    </section>
  );
}
