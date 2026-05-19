import Link from "next/link";
import { SITE_NAME } from "@/lib/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-lg font-semibold">{SITE_NAME}</p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Premium AI systems agency — automation, modern digital systems, and
              AI-first business growth.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Platform</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link href="/projects" className="hover:text-foreground">Projects</Link></li>
              <li><Link href="/ai-lab" className="hover:text-foreground">AI Lab</Link></li>
              <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/founder" className="hover:text-foreground">Founder</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link href="/resources" className="hover:text-foreground">Resources</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
