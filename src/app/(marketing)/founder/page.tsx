import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CTASection } from "@/components/marketing/cta-section";
import { FadeIn } from "@/components/motion/fade-in";
import { buildMetadata } from "@/lib/seo/metadata";
import { getFounderContent } from "@/server/repositories/content.repository";

export const metadata = buildMetadata({
  title: "Founder",
  description: "Meet the founder and vision behind ZORAI AI.",
  canonical: "/founder",
});

export const revalidate = 3600;

export default async function FounderPage() {
  let content: Awaited<ReturnType<typeof getFounderContent>> = [];

  try {
    content = await getFounderContent();
  } catch {
    // fallback
  }

  const hero = content.find((c) => c.section_key === "hero");
  const story = content.find((c) => c.section_key === "story");

  const heroData = hero?.content as { headline?: string; subheadline?: string } | undefined;
  const storyData = story?.content as {
    sections?: { title: string; body: string }[];
  } | undefined;

  return (
    <>
      <Section>
        <FadeIn>
          <PageHeader
            title={heroData?.headline ?? "Building the future of AI-powered business"}
            description={
              heroData?.subheadline ??
              "ZORAI AI helps businesses grow with intelligent systems, automation, and premium digital experiences."
            }
          />
        </FadeIn>
        <div className="mt-12 space-y-12">
          {(storyData?.sections ?? [
            { title: "Our Mission", body: "We believe every business deserves access to world-class AI systems." },
            { title: "Our Approach", body: "Security-first, scalable, and designed for long-term growth." },
          ]).map((section) => (
            <FadeIn key={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">{section.body}</p>
            </FadeIn>
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  );
}
