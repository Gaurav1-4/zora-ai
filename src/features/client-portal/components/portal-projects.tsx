"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useAdminQuery } from "@/hooks/use-admin-query";
import type { Tables } from "@/types/database";

export function PortalProjects({ accountId }: { accountId: string }) {
  const { data, isLoading, error } = useAdminQuery<Tables<"portal_projects">[]>(
    ["portal", accountId, "projects"],
    `/api/v1/portal/${accountId}/projects`,
  );

  if (isLoading) {
    return <Skeleton className="h-48 w-full" />;
  }

  if (error) {
    return <p className="text-destructive">Failed to load portal projects.</p>;
  }

  const projects = data ?? [];

  if (projects.length === 0) {
    return (
      <p className="text-muted-foreground">No projects assigned yet.</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {projects.map((project) => (
        <Card key={project.id}>
          <CardHeader>
            <CardTitle className="text-lg">{project.title}</CardTitle>
            <CardDescription>
              <Badge variant="secondary">{project.status}</Badge>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Track deliverables and milestones in your client portal.
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
