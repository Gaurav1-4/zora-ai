"use client";

import { useQuery } from "@tanstack/react-query";

type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

async function fetchAdminApi<T>(endpoint: string): Promise<T> {
  const res = await fetch(endpoint);
  const json = (await res.json()) as ApiResponse<T>;

  if (!res.ok || !json.success || !json.data) {
    throw new Error(json.error ?? "Request failed");
  }

  return json.data;
}

export function useAdminQuery<T>(queryKey: string[], endpoint: string) {
  return useQuery({
    queryKey,
    queryFn: () => fetchAdminApi<T>(endpoint),
  });
}
