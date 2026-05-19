"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminQuery } from "@/hooks/use-admin-query";
import type { Tables } from "@/types/database";

export function LeadsTable() {
  const { data, isLoading, error } = useAdminQuery<Tables<"leads">[]>(
    ["admin", "leads"],
    "/api/v1/admin/leads",
  );

  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  if (error) {
    return <p className="text-destructive">Failed to load leads.</p>;
  }

  const leads = data ?? [];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Company</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Source</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {leads.map((lead) => (
          <TableRow key={lead.id}>
            <TableCell>{lead.name}</TableCell>
            <TableCell>{lead.email}</TableCell>
            <TableCell>{lead.company ?? "—"}</TableCell>
            <TableCell>
              <Badge variant="secondary">{lead.status}</Badge>
            </TableCell>
            <TableCell>{lead.source}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
