import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StaggerChildren, StaggerItem } from "@/components/motion/fade-in";

type ContentCardProps = {
  title: string;
  description: string;
  href: string;
  tags?: string[];
  badge?: string;
};

export function ContentCard({
  title,
  description,
  href,
  tags,
  badge,
}: ContentCardProps) {
  return (
    <Link href={href}>
      <Card className="h-full transition-colors hover:border-primary/50">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg">{title}</CardTitle>
            {badge && <Badge variant="secondary">{badge}</Badge>}
          </div>
          <CardDescription className="line-clamp-3">{description}</CardDescription>
        </CardHeader>
        {tags && tags.length > 0 && (
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </Link>
  );
}

export function ContentGrid({ children }: { children: React.ReactNode }) {
  return (
    <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </StaggerChildren>
  );
}

export function ContentGridItem({ children }: { children: React.ReactNode }) {
  return <StaggerItem>{children}</StaggerItem>;
}
