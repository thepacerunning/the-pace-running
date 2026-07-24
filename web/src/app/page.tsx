import { access } from "node:fs/promises";
import path from "node:path";

import { AboutSection } from "@/components/home/AboutSection";
import { AudioControl } from "@/components/home/AudioControl";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { GallerySection } from "@/components/home/GallerySection";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeNavbar } from "@/components/home/HomeNavbar";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { MeetingPointSection } from "@/components/home/MeetingPointSection";
import { PlansSection } from "@/components/home/PlansSection";
import { VideoRitualSection } from "@/components/home/VideoRitualSection";
import { galleryItems, heroImage } from "@/components/home/homeData";

async function filterExistingPublicFiles(paths: string[]) {
  const checks = await Promise.all(
    paths.map(async (filePath) => {
      try {
        await access(path.join(process.cwd(), "public", filePath.replace(/^\//, "")));
        return filePath;
      } catch {
        return null;
      }
    }),
  );

  return checks.filter((item): item is string => Boolean(item));
}

export default async function HomePage() {
  const [availableHeroImage, availableGalleryImages] = await Promise.all([
    filterExistingPublicFiles([heroImage]),
    filterExistingPublicFiles(galleryItems.map((item) => item.image).filter((image): image is string => Boolean(image))),
  ]);

  return (
    <main className="home-page relative min-h-screen overflow-x-hidden bg-[#050505] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(155,224,0,0.14),transparent_32%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-[18rem] hidden h-[32rem] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_58%)] blur-3xl md:block" />

      <HomeNavbar />

      <HeroSection image={availableHeroImage[0] ?? null} />
      <ManifestoSection />
      <AboutSection />
      <BenefitsSection />
      <VideoRitualSection />
      <ExperiencesSection />
      <PlansSection />
      <MeetingPointSection />
      <GallerySection images={availableGalleryImages} />
      <FaqSection />
      <FinalCtaSection />
      <HomeFooter />
      <AudioControl />
    </main>
  );
}
