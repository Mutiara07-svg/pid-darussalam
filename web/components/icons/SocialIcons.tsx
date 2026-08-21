import type { SVGProps } from "react";

export type SocialIconProps = SVGProps<SVGSVGElement>;

function iconProps(props: SocialIconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function FacebookIcon(props: SocialIconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v6h4v-6h3.5l.5-4H13V9c0-.7.3-1 1-1Z" />
    </svg>
  );
}

export function InstagramIcon(props: SocialIconProps) {
  return (
    <svg {...iconProps(props)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon(props: SocialIconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M21 12s0-3.4-.4-5c-.2-1-1-1.8-2-2C17 4.6 12 4.6 12 4.6S7 4.6 5.4 5c-1 .2-1.8 1-2 2C3 8.6 3 12 3 12s0 3.4.4 5c.2 1 1 1.8 2 2 1.6.4 6.6.4 6.6.4s5 0 6.6-.4c1-.2 1.8-1 2-2 .4-1.6.4-5 .4-5Z" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function XSocialIcon(props: SocialIconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M5 4 19 20" />
      <path d="M19 4 5 20" />
    </svg>
  );
}

export function WhatsappIcon(props: SocialIconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M20.5 11.7a8.4 8.4 0 0 1-12.3 7.5L4 20l.9-4a8.4 8.4 0 1 1 15.6-4.3Z" />
      <path d="M9 8.2c.2-.5.4-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.7.8c-.2.2-.2.4-.1.6.4.8 1 1.5 1.7 2 .7.5 1.5.9 2.3 1.1.3.1.5 0 .6-.2l.9-1.1c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .8-.4 1.6-1.1 2.1-.6.5-1.4.7-2.2.6-1.4-.2-3-.8-4.6-1.9-1.4-1-2.6-2.2-3.5-3.7-.8-1.3-1.2-2.6-1.1-3.5 0-.6.2-1.1.4-1.5Z" strokeWidth="1.4" />
    </svg>
  );
}
