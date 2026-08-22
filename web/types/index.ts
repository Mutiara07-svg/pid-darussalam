export type NavigationItem = {
  label: string;
  href: string;
};

export type SchoolUnit = {
  name: string;
  slug: string;
  imageSrc: string;
  whatsappUrl: string;
  instagramUrl: string;
  websiteUrl?: string;
};

export type FacilityItem = {
  id: string;
  title: string;
  imageSrc: string;
};

export type FacilityUnit = {
  id: "cikunir" | "pekayon";
  label: string;
  items: FacilityItem[];
};

export type NewsItem = {
  title: string;
  slug: string;
  imageSrc: string;
};

export type RegistrationStep = {
  number: number;
  text: string;
};
