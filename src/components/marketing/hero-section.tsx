import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { FadeIn } from "@/components/motion/fade-in";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-medium text-primary">AI Systems Agency</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            Build the future of your business with{" "}
            <span className="text-primary">intelligent systems</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            ZORAI AI delivers premium AI automation, modern digital platforms,
            and business modernization — engineered for scale, security, and
            growth.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink size="lg" href="/contact">
              Start a Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
            <ButtonLink size="lg" variant="outline" href="/projects">
              View Our Work
            </ButtonLink>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
