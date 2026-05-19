import Link from "next/link";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants/site";
import { ButtonLink } from "@/components/shared/button-link";
import { MobileNav } from "@/components/layout/mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {SITE_NAME}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink variant="ghost" size="sm" href="/login">
            Login
          </ButtonLink>
          <ButtonLink size="sm" href="/contact">
            Get Started
          </ButtonLink>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
