import { routeMeta } from '@/config/routes.config';
import { pageTitles } from '@/config/content.config';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { Profile } from '@/components/sections/about/Profile';
import { Skills } from '@/components/sections/about/Skills';
import { Education } from '@/components/sections/about/Education';
import { Strengths } from '@/components/sections/about/Strengths';
import { NextPageLink } from '@/components/sections/shared/NextPageLink';

export default function AboutPage() {
  const meta = routeMeta.about;
  useDocumentMeta(meta);

  return (
    <>
      <PageHeader
        meta={meta}
        title={pageTitles.about}
        titleClassName="max-w-[18ch]"
        aside={
          <div className="text-left lg:text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Based in</p>
            <p className="mt-1 text-[13px] text-secondary">Noida, India</p>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Focus</p>
              <p className="mt-1 text-[13px] text-secondary">React.js · TypeScript · responsive UI</p>
          </div>
        }
      />

      <Profile />
      <Skills />
      <Education />
      <Strengths />

      <NextPageLink
        index="02"
        label="Next"
        title="Where I've worked."
        to="/experience"
        meta="Experience"
      />
    </>
  );
}
