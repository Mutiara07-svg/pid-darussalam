import type { NavigationItem } from "@/types";

export const siteConfig = {
  name: "Perguruan Islam Darussalam",
  shortName: "PID",
  description:
    "Perguruan Islam Darussalam memiliki komitmen untuk menghasilkan generasi muda yang berakhlak mulia, berprestasi, serta siap bersaing di tingkat nasional maupun global. Didirikan dengan visi untuk menyediakan pendidikan berkualitas berbasis Islam, Perguruan Islam Darussalam mengusung kurikulum yang menggabungkan ilmu pengetahuan umum dengan nilai-nilai Islam. Dengan didukung oleh fasilitas yang lengkap, tenaga pengajar yang profesional, dan metode pembelajaran yang inovatif, Perguruan Islam Darussalam terus berupaya dalam mewujudkan tujuan pendidikan yang holistik.",

  // Path sudah disesuaikan dengan nama file yang kamu tunjukkan.
  // Tinggal upload file tersebut ke folder public yang tercantum di README.
  logoIconSrc: "/images/branding/logo-pid-icon.png",
  heroImages: [
    "/images/hero/upacara-kemerdekaan-1.jpg",
    "/images/hero/upacara-kemerdekaan-2.jpg",
    "/images/hero/upacara-kemerdekaan-3.jpg",
    "/images/hero/upacara-kemerdekaan-4.jpg",
    "/images/hero/upacara-kemerdekaan-5.jpg",
  ],

  addresses: {
    cikunir: [
      "Jl. Cikunir Raya No.2A, Kel. Jaka Mulya, Kec. Bekasi Selatan, Kota Bekasi (17146)",
    ],
    pekayon: [
      "Jl. Mahoni Blok C, Kel. Pekayon Jaya, Kec. Bekasi Selatan, Kota Bekasi (17148)",
    ],
  },

  // Isi sendiri ketika tautan resminya sudah siap.
  socialLinks: {
    facebook: "https://www.facebook.com/DarussalamPID/",
    x: "",
    instagram: "https://www.instagram.com/ra_darussalam_cikunir/",
    youtube: "https://www.youtube.com/@perguruanislamdarussalam7420",
  },
};

export const navigationItems: NavigationItem[] = [
  { label: "Profil", href: "#profil" },
  { label: "Unit Sekolah", href: "#unit-sekolah" },
  { label: "Sarana & Prasarana", href: "#sarana-prasarana" },
  { label: "Berita", href: "#berita" },
  { label: "Hubungi Kami", href: "#hubungi-kami" },
  { label: "Registrasi", href: "#registrasi" },
];
