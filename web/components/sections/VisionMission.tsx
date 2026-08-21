import Reveal from "@/components/ui/Reveal";

import { missions, visionLines } from "@/data/visionMission";

export default function VisionMission() {
  return (
    <section aria-label="Visi dan Misi" className="grid min-w-0 lg:grid-cols-[minmax(0,36%)_minmax(0,64%)]">
      <div className="vision-panel min-w-0 bg-[var(--pid-yellow)] px-6 py-12 sm:px-8 sm:py-14 md:px-12 md:py-16 lg:min-h-[570px] lg:px-10 lg:py-16 xl:min-h-[610px] xl:px-16 xl:py-[72px] 2xl:px-24">
        <Reveal>
          <h2 className="text-[clamp(2rem,8cqw,3.25rem)] font-black tracking-[-0.04em] text-black">
            Visi
          </h2>
          <p className="vision-statement mt-7 max-w-full font-black text-black">
            {visionLines.map((line) => (
              <span key={line} className="block min-w-0">
                {line}
              </span>
            ))}
          </p>
        </Reveal>
      </div>

      <div className="min-w-0 bg-[var(--pid-green-soft)] px-6 py-12 sm:px-8 sm:py-14 md:px-12 md:py-16 lg:min-h-[570px] lg:px-12 lg:py-16 xl:min-h-[610px] xl:px-16 xl:py-[72px] 2xl:px-24">
        <Reveal delay={70}>
          <h2 className="text-[clamp(2rem,3.2vw,3.25rem)] font-black tracking-[-0.04em] text-black">
            Misi
          </h2>
          <ul className="mt-8 grid min-w-0 max-w-[1040px] gap-4 sm:gap-5">
            {missions.map((mission) => (
              <li
                key={mission}
                className="grid min-w-0 grid-cols-[16px_minmax(0,1fr)] items-start gap-4 text-[15px] leading-[1.62] text-black sm:grid-cols-[18px_minmax(0,1fr)] sm:gap-5 sm:text-[17px] md:text-[18px] xl:text-[19px]"
              >
                <span className="mt-[0.5em] h-4 w-4 rounded-full bg-[var(--pid-yellow)] sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                <span className="prose-justify min-w-0">{mission}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
