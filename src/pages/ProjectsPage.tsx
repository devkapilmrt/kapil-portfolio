import { routeMeta } from '@/config/routes.config';
import { pageTitles, projectsPageContent } from '@/config/content.config';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { CaseStudy } from '@/components/sections/projects/CaseStudy';
import { NextPageLink } from '@/components/sections/shared/NextPageLink';

export default function ProjectsPage() {
  const meta = routeMeta.projects;
  useDocumentMeta(meta);

  return (
    <>
      <PageHeader
        meta={meta}
        title={pageTitles.projects}
        description={projectsPageContent.intro}
        aside={
          <div className="text-left lg:text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Scope</p>
            <p className="mt-1 text-[13px] text-secondary">Personal / standalone</p>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Projects</p>
            <p className="mt-1 text-[13px] text-secondary">01 documented</p>
          </div>
        }
      />

      <CaseStudy />

      <NextPageLink
        index="04"
        label="Next"
        title="Let's talk."
        to="/contact"
        meta="Contact"
      />
    </>
  );
}
