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

export function InquiriesTable() {
  const { data, isLoading, error } = useAdminQuery<Tables<"inquiries">[]>(
    ["admin", "inquiries"],
    "/api/v1/admin/inquiries",
  );

  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  if (error) {
    return <p className="text-destructive">Failed to load inquiries.</p>;
  }

  const inquiries = data ?? [];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {inquiries.map((inquiry) => (
          <TableRow key={inquiry.id}>
            <TableCell>{inquiry.name}</TableCell>
            <TableCell>{inquiry.email}</TableCell>
            <TableCell>
              <Badge variant="outline">{inquiry.type}</Badge>
            </TableCell>
            <TableCell>
              <Badge variant="secondary">{inquiry.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
