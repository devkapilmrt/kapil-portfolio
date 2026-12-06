import { routeMeta } from '@/config/routes.config';
import { pageTitles } from '@/config/content.config';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { Timeline } from '@/components/sections/experience/Timeline';
import { Enterprise } from '@/components/sections/experience/Enterprise';
import { RoleDetail } from '@/components/sections/experience/RoleDetail';
import { NextPageLink } from '@/components/sections/shared/NextPageLink';

export default function ExperiencePage() {
  const meta = routeMeta.experience;
  useDocumentMeta(meta);

  return (
    <>
      <PageHeader
        meta={meta}
        title={pageTitles.experience}
        aside={
          <div className="text-left lg:text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Roles</p>
            <p className="mt-1 text-[13px] text-secondary">02 roles · 2025 — Present</p>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Base</p>
            <p className="mt-1 text-[13px] text-secondary">Noida, India</p>
          </div>
        }
      />

      <Timeline />
      <Enterprise />
      <RoleDetail />

      <NextPageLink
        index="03"
        label="Next"
        title="Work outside the enterprise."
        to="/projects"
        meta="Projects"
      />
    </>
  );
}
