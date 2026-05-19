import Link from "next/link";
import { logoutAction } from "@/server/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/portal", label: "Client Portal" },
  { href: "/admin", label: "Admin" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/blog", label: "Blog CMS" },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 border-r border-border/40 bg-muted/10 p-6 md:block">
        <Link href="/" className="text-lg font-semibold">
          ZORAI AI
        </Link>
        <Separator className="my-6" />
        <nav className="flex flex-col gap-2">
          {DASHBOARD_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction} className="mt-8">
          <Button variant="outline" size="sm" type="submit">
            Sign out
          </Button>
        </form>
      </aside>
      <div className="flex-1">
        <header className="flex h-16 items-center border-b border-border/40 px-6 md:hidden">
          <Link href="/dashboard" className="font-semibold">
            Dashboard
          </Link>
        </header>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
