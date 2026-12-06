import { routeMeta } from '@/config/routes.config';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Hero } from '@/components/sections/home/Hero';
import { AboutPreview } from '@/components/sections/home/AboutPreview';
import { FeaturedWork } from '@/components/sections/home/FeaturedWork';
import { ExperiencePreview } from '@/components/sections/home/ExperiencePreview';
import { ToolkitPreview } from '@/components/sections/home/ToolkitPreview';
import { ContactCta } from '@/components/sections/home/ContactCta';

export default function HomePage() {
  const meta = routeMeta.home;
  useDocumentMeta(meta);

  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedWork />
      <ExperiencePreview />
      <ToolkitPreview />
      <ContactCta />
    </>
  );
}
