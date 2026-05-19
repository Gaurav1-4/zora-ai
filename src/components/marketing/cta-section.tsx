import { ButtonLink } from "@/components/shared/button-link";
import { Section } from "@/components/shared/section";
import { FadeIn } from "@/components/motion/fade-in";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Ready to modernize your business?",
  description = "Let's build intelligent systems that drive real growth.",
}: CTASectionProps) {
  return (
    <Section className="border-t border-border/40">
      <FadeIn className="rounded-2xl border border-border/40 bg-muted/20 p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          {description}
        </p>
        <ButtonLink size="lg" className="mt-8" href="/contact">
          Get in Touch
        </ButtonLink>
      </FadeIn>
    </Section>
  );
}
