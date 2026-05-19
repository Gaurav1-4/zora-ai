import { buildMetadata } from "@/lib/seo/metadata";
import { SignupForm } from "@/features/auth/components/signup-form";

export const metadata = buildMetadata({
  title: "Sign Up",
  description: "Create your ZORAI AI account.",
  canonical: "/signup",
  noIndex: true,
});

export default function SignupPage() {
  return <SignupForm />;
}
