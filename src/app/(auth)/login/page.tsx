import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo/metadata";
import { LoginForm } from "@/features/auth/components/login-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = buildMetadata({
  title: "Login",
  description: "Sign in to your ZORAI AI account.",
  canonical: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <Suspense fallback={<Skeleton className="h-80 w-full" />}>
      <LoginForm />
    </Suspense>
  );
}
