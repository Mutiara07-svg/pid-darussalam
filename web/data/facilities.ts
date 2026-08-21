import type { FacilityUnit } from "@/types";

export const facilityUnits: FacilityUnit[] = [
  {
    id: "cikunir",
    label: "Unit Cikunir",
    items: [
      {
        id: "cikunir-kelas-1",
        title: "Ruang Kelas 1",
        imageSrc: "/images/facilities/cikunir/Kelas-1.jpg",
      },
      {
        id: "cikunir-lab-komputer",
        title: "Laboratorium Komputer",
        imageSrc: "/images/facilities/cikunir/Lab Comp.jpg",
      },
      {
        id: "cikunir-koperasi",
        title: "Koperasi",
        imageSrc: "/images/facilities/cikunir/Koperasi.jpg",
      },
      {
        id: "cikunir-kelas-3",
        title: "Ruang Kelas 3",
        imageSrc: "/images/facilities/cikunir/Kelas-3.jpg",
      },
      {
        id: "cikunir-masjid",
        title: "Masjid",
        imageSrc: "/images/facilities/cikunir/Masjid.jpg",
      },
      {
        id: "cikunir-kelas-2",
        title: "Ruang Kelas 2",
        imageSrc: "/images/facilities/cikunir/Kelas-2.jpg",
      },
      {
        id: "cikunir-perpustakaan",
        title: "Perpustakaan",
        imageSrc: "/images/facilities/cikunir/Perpus.jpg",
      },
      {
        id: "cikunir-kantor",
        title: "Kantor",
        imageSrc: "/images/facilities/cikunir/Kantor.jpg",
      },
      {
        id: "cikunir-uks",
        title: "UKS",
        imageSrc: "/images/facilities/cikunir/UKS.jpg",
      },
      {
        id: "cikunir-lapangan-1",
        title: "Lapangan 1",
        imageSrc: "/images/facilities/cikunir/Lapangan-1.jpg",
      },
      {
        id: "cikunir-lapangan-2",
        title: "Lapangan 2",
        imageSrc: "/images/facilities/cikunir/Lapangan-2.jpg",
      },
      {
        id: "cikunir-kolam-renang",
        title: "Kolam Renang",
        imageSrc: "/images/facilities/cikunir/Kolam Renang.jpg",
      },
    ],
  },
  {
    id: "pekayon",
    label: "Unit Pekayon",
    items: Array.from({ length: 12 }, (_, index) => ({
      id: `pekayon-${index + 1}`,
      title: `Fasilitas Pekayon ${index + 1}`,
      imageSrc: "",
    })),
  },
];
