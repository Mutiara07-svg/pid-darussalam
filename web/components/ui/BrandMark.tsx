import ImageSlot from "@/components/ui/ImageSlot";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
};

export default function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <ImageSlot
        src={siteConfig.logoSrc}
        alt="Logo Perguruan Islam Darussalam"
        className={cn(
          "bg-transparent",
          compact
            ? "h-[clamp(42px,13vw,58px)] w-[clamp(165px,55vw,230px)]"
            : "h-[clamp(66px,17vw,92px)] w-[clamp(255px,70vw,390px)] max-w-full",
        )}
        imageClassName="object-contain object-left"
        sizes={compact ? "230px" : "390px"}
        priority
      />
    </div>
  );
}
