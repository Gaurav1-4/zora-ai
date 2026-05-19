import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { buildMetadata } from "@/lib/seo/metadata";
import { ContactForm } from "@/features/contact/components/contact-form";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with ZORAI AI to start your next project.",
  canonical: "/contact",
});

export default function ContactPage() {
  return (
    <Section>
      <PageHeader
        title="Contact"
        description="Tell us about your project. We'll respond within 24 hours."
      />
      <div className="mx-auto max-w-xl">
        <ContactForm />
      </div>
    </Section>
  );
}
