"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeNewsletterAction } from "@/server/actions/leads.actions";

export function NewsletterForm() {
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await subscribeNewsletterAction(formData);
      if (result.success) {
        toast.success("Subscribed successfully!");
      } else {
        toast.error(result.error);
      }
    });
  }

  return (
    <form action={handleSubmit} className="flex gap-2">
      <Input
        name="email"
        type="email"
        placeholder="Enter your email"
        required
        className="max-w-sm"
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? "..." : "Subscribe"}
      </Button>
    </form>
  );
}
