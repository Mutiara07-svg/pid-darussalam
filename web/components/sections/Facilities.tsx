import FacilitiesGallery from "@/components/sections/FacilitiesGallery";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Facilities() {
  return (
    <section id="sarana-prasarana" className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-16 md:py-20 lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
      <div className="mx-auto w-full max-w-[1660px] min-w-0">
        <Reveal>
          <SectionHeading>
            <span>Sarana &amp;</span>
            <br />
            <span>Prasarana</span>
          </SectionHeading>
        </Reveal>
        <FacilitiesGallery />
      </div>
    </section>
  );
}
