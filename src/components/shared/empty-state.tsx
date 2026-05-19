import { FileQuestion } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border/60 py-16 text-center">
      <FileQuestion className="h-10 w-10 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-medium">{title}</h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      )}
      {actionLabel && actionHref && (
        <ButtonLink className="mt-6" href={actionHref}>
          {actionLabel}
        </ButtonLink>
      )}
    </div>
  );
}
