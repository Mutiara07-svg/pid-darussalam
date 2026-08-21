"use client";

import { useMemo, useState } from "react";

import ImageSlot from "@/components/ui/ImageSlot";
import Reveal from "@/components/ui/Reveal";
import { facilityUnits } from "@/data/facilities";

type FacilityUnitId = (typeof facilityUnits)[number]["id"];

export default function FacilitiesGallery() {
  const [activeUnit, setActiveUnit] = useState<FacilityUnitId>("cikunir");

  const activeData = useMemo(
    () => facilityUnits.find((unit) => unit.id === activeUnit) ?? facilityUnits[0],
    [activeUnit],
  );

  return (
    <div className="mt-9 min-w-0 lg:mt-12">
      <div className="flex w-full justify-start md:justify-end">
        <div
          className="grid w-full grid-cols-2 overflow-hidden rounded-[16px] border border-[var(--pid-green-soft)] bg-[var(--pid-green-soft)] p-0.5 sm:w-auto"
          role="tablist"
          aria-label="Pilih unit fasilitas"
        >
          {facilityUnits.map((unit) => {
            const selected = unit.id === activeUnit;
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveUnit(unit.id)}
                className={`min-w-0 rounded-[14px] px-3 py-3 text-[14px] font-semibold transition duration-200 active:scale-[0.98] sm:min-w-[150px] sm:px-5 sm:text-[16px] ${
                  selected
                    ? "bg-[var(--pid-green)] text-white shadow-sm"
                    : "text-white hover:bg-white/15 focus-visible:bg-white/15"
                }`}
              >
                {unit.label}
              </button>
            );
          })}
        </div>
      </div>

      <div key={activeData.id} className="mt-8 grid min-w-0 grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-8">
        {activeData.items.map((item, index) => (
          <Reveal key={item.id} delay={Math.min(index * 30, 150)}>
            <figure className="facility-item group min-w-0 overflow-hidden bg-[#eef1ed]">
              <ImageSlot
                src={item.imageSrc}
                alt={item.title}
                className="aspect-[1.46/1] w-full"
                imageClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
