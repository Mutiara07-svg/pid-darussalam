import type { SchoolUnit } from "@/types";

export const schoolUnits: SchoolUnit[] = [
  {
    name: "TK Cikunir",
    slug: "tk-cikunir",
    imageSrc: "",
    whatsappUrl:
      "https://api.whatsapp.com/send/?phone=6281293333775&text&type=phone_number&app_absent=0",
    instagramUrl: "https://www.instagram.com/ra_darussalam_cikunir/",
  },
  {
    name: "TK Pekayon",
    slug: "tk-pekayon",
    imageSrc: "",
    whatsappUrl:
      "https://api.whatsapp.com/send/?phone=6289675745374&text&type=phone_number&app_absent=0",
    instagramUrl: "https://www.instagram.com/tk.daryon/",
  },
  {
    name: "SD Cikunir",
    slug: "sd-cikunir",
    imageSrc: "",
    whatsappUrl: `https://api.whatsapp.com/send/?phone=6281290160176&text=${encodeURIComponent(
      "Assalamu'alaikum, saya ingin bertanya informasi pendaftaran SD Cikunir Darussalam.",
    )}&type=phone_number&app_absent=0`,
    instagramUrl: "https://www.instagram.com/sdidarussalamcikunir/",
    websiteUrl:
      "https://web-git-staging-sutoyomim7012-8105s-projects.vercel.app/",
  },
  {
    name: "SD Pekayon",
    slug: "sd-pekayon",
    imageSrc: "",
    whatsappUrl:
      "https://api.whatsapp.com/send/?phone=628159519459&text&type=phone_number&app_absent=0",
    instagramUrl: "https://www.instagram.com/darsalpekayon/",
  },
  {
    name: "SMP",
    slug: "smp",
    imageSrc: "",
    whatsappUrl:
      "https://api.whatsapp.com/send/?phone=6281317222464&text&type=phone_number&app_absent=0",
    instagramUrl: "https://www.instagram.com/smpi_darsal_bekasi/",
    websiteUrl: "https://www.smpidarussalambekasi.sch.id/",
  },
  {
    name: "SMA",
    slug: "sma",
    imageSrc: "",
    whatsappUrl:
      "https://api.whatsapp.com/send/?phone=6285693432997&text&type=phone_number&app_absent=0",
    instagramUrl: "https://www.instagram.com/smaislamdarussalambekasi/",
  },
];
