import {
  FacebookIcon,
  InstagramIcon,
  XSocialIcon,
  YoutubeIcon,
} from "@/components/icons/SocialIcons";
import BrandMark from "@/components/ui/BrandMark";
import { siteConfig } from "@/data/site";
import { safeExternalHref } from "@/lib/links";

const socialItems = [
  { label: "Facebook", href: siteConfig.socialLinks.facebook, icon: FacebookIcon },
  { label: "X", href: siteConfig.socialLinks.x, icon: XSocialIcon },
  { label: "Instagram", href: siteConfig.socialLinks.instagram, icon: InstagramIcon },
  { label: "YouTube", href: siteConfig.socialLinks.youtube, icon: YoutubeIcon },
];

export default function Footer() {
  return (
    <footer id="hubungi-kami" className="scroll-mt-24 bg-white">
      <div className="mx-auto grid w-full max-w-[1540px] min-w-0 gap-10 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.15fr_1fr_.8fr] lg:items-center lg:px-10 xl:px-14 xl:py-20 2xl:px-16">
        <BrandMark className="mx-auto self-center md:mx-0" />

        <div className="grid min-w-0 gap-7 text-center text-[15px] leading-7 text-black sm:text-[16px]">
          <address className="not-italic">
            <p className="mb-2 font-extrabold">PID Cikunir</p>
            {siteConfig.addresses.cikunir.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>

          <address className="not-italic">
            <p className="mb-2 font-extrabold">PID Pekayon</p>
            {siteConfig.addresses.pekayon.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
        </div>

        <div className="flex min-w-0 flex-wrap items-center justify-center gap-2 sm:gap-4 md:col-span-2 lg:col-span-1 lg:justify-end">
          {socialItems.map(({ label, href, icon: Icon }) => {
            const isConfigured = Boolean(href.trim());
            return (
              <a
                key={label}
                href={safeExternalHref(href, "#hubungi-kami")}
                target={isConfigured ? "_blank" : undefined}
                rel={isConfigured ? "noreferrer" : undefined}
                aria-label={label}
                title={isConfigured ? label : `${label} - tautan belum diisi`}
                className="social-link"
              >
                <Icon className="h-6 w-6" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
