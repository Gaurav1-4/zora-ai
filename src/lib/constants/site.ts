export const SITE_NAME = "ZORAI AI";
export const SITE_DESCRIPTION =
  "Premium AI systems agency — automation, modern digital systems, and AI-first business growth.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/ai-lab", label: "AI Lab" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
  { href: "/founder", label: "Founder" },
  { href: "/contact", label: "Contact" },
] as const;
