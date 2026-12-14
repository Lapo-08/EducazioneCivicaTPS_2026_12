import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { Hero } from "@/components/home/Hero";
import { OriginsSection } from "@/components/home/OriginsSection";
import { BirthSection } from "@/components/home/BirthSection";
import { ExpertSection } from "@/components/home/ExpertSection";
import { MachineLearningSection } from "@/components/home/MachineLearningSection";
import { DeepLearningSection } from "@/components/home/DeepLearningSection";
import { TransformerSection } from "@/components/home/TransformerSection";
import { GenerativeSection } from "@/components/home/GenerativeSection";
import { ModernSection } from "@/components/home/ModernSection";
import { FutureSection } from "@/components/home/FutureSection";
import { OverviewSection } from "@/components/home/OverviewSection";

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
};

/** Scroll storytelling, in chronological order. Sections create their ScrollTriggers top to bottom. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <OriginsSection />
      <BirthSection />
      <ExpertSection />
      <MachineLearningSection />
      <DeepLearningSection />
      <TransformerSection />
      <GenerativeSection />
      <ModernSection />
      <FutureSection />
      <OverviewSection />
    </>
  );
}
