import Image from "next/image";

import { cn } from "@/lib/utils";

type ImageSlotProps = {
  src?: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ImageSlot({
  src = "",
  alt,
  className,
  imageClassName,
  sizes = "100vw",
  priority = false,
}: ImageSlotProps) {
  return (
    <div
      className={cn("relative overflow-hidden bg-[#eef1ed]", className)}
      data-image-slot={!src ? "empty" : "filled"}
      aria-label={!src ? `${alt} - slot gambar belum diisi` : undefined}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      ) : null}
    </div>
  );
}
