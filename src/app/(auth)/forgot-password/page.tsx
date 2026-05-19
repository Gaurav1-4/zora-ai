import { buildMetadata } from "@/lib/seo/metadata";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export const metadata = buildMetadata({
  title: "Forgot Password",
  description: "Reset your ZORAI AI account password.",
  canonical: "/forgot-password",
  noIndex: true,
});

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
