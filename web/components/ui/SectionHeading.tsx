import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: React.ReactNode;
  className?: string;
  inverse?: boolean;
};

export default function SectionHeading({
  children,
  className,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex min-w-0 items-start gap-4 sm:gap-6 md:gap-10", className)}>
      <h2
        className={cn(
          "min-w-0 shrink-0 text-[clamp(1.9rem,6.5vw,3.65rem)] font-black leading-[0.92] tracking-[-0.035em] sm:text-[clamp(2.1rem,4vw,3.65rem)]",
          inverse ? "text-white" : "text-black",
        )}
      >
        {children}
      </h2>
      <div
        className={cn(
          "mt-4 h-px min-w-0 flex-1 sm:mt-5 md:mt-7",
          inverse ? "bg-white/45" : "bg-[var(--pid-green-soft)]",
        )}
      />
    </div>
  );
}
