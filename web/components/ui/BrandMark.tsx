import ImageSlot from "@/components/ui/ImageSlot";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
};

export default function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2 sm:gap-3", className)}>
      <ImageSlot
        src={siteConfig.logoIconSrc}
        alt="Logo Perguruan Islam Darussalam"
        className={cn(
          "shrink-0 rounded-full bg-transparent",
          compact ? "h-9 w-9 sm:h-11 sm:w-11 xl:h-13 xl:w-13" : "h-12 w-12 sm:h-16 sm:w-16 xl:h-19 xl:w-19",
        )}
        imageClassName="object-contain"
        sizes={compact ? "52px" : "76px"}
        priority
      />
      <div className="min-w-0 leading-[1.15]">
        <p
          className={cn(
            "text-balance font-extrabold tracking-tight text-[var(--pid-green)]",
            compact ? "text-[9px] sm:text-[11px] xl:text-[13px]" : "text-[11px] sm:text-[13px] xl:text-[16px]",
          )}
        >
          YAYASAN PEMBANGUNAN UMAT ISLAM DARUSSALAM
        </p>
        <p
          className={cn(
            "font-extrabold tracking-tight text-black",
            compact ? "text-[14px] sm:text-[17px] xl:text-[20px]" : "text-[17px] sm:text-[20px] xl:text-[25px]",
          )}
        >
          PERGURUAN ISLAM DARUSSALAM
        </p>
      </div>
    </div>
  );
}
