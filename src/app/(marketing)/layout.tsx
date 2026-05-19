import { MarketingLayout } from "@/components/layout/marketing-layout";

export default function MarketingRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MarketingLayout>{children}</MarketingLayout>;
}
