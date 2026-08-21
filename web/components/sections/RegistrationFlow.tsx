import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { registrationSteps } from "@/data/registration";

export default function RegistrationFlow() {
  return (
    <section id="registrasi" className="scroll-mt-24 bg-[var(--pid-green)] px-5 py-14 text-white sm:px-8 sm:py-16 md:py-20 lg:px-10 lg:py-20 xl:px-14 2xl:px-16">
      <div className="mx-auto w-full max-w-[1660px] min-w-0">
        <Reveal>
          <SectionHeading inverse>
            <span>Alur</span>
            <br />
            <span>Pendaftaran</span>
          </SectionHeading>
        </Reveal>

        <div className="relative mt-12 hidden grid-cols-5 gap-5 lg:grid lg:mt-14 xl:gap-7">
          <div className="absolute left-[10%] right-[10%] top-[62px] border-t-2 border-dashed border-white/22" aria-hidden="true" />
          {registrationSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 55} className="relative z-10 text-center">
              <p className="text-[clamp(2.3rem,3.4vw,3.2rem)] font-black leading-none text-[var(--pid-yellow)]">{step.number}</p>
              <span className="mx-auto mt-5 block h-6 w-6 rounded-full bg-[var(--pid-yellow)] ring-4 ring-[var(--pid-green)]" aria-hidden="true" />
              <p className="mx-auto mt-5 max-w-[280px] text-[15px] font-medium leading-[1.4] text-white xl:text-[17px] 2xl:text-[18px]">{step.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-0 lg:hidden">
          {registrationSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 45}>
              <div className="grid min-w-0 grid-cols-[40px_minmax(0,1fr)] gap-4 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-5">
                <div className="flex flex-col items-center">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pid-yellow)] text-sm font-black text-[var(--pid-green)] sm:h-10 sm:w-10">{step.number}</span>
                  {index < registrationSteps.length - 1 ? <span className="my-2 h-full min-h-[54px] border-l-2 border-dashed border-white/30" aria-hidden="true" /> : null}
                </div>
                <p className="prose-justify min-w-0 pb-8 pt-1 text-[15px] font-medium leading-6 sm:text-[16px]">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
