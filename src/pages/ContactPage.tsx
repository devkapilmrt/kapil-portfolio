import { routeMeta } from '@/config/routes.config';
import { pageTitles } from '@/config/content.config';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { ContactSection } from '@/components/sections/contact/ContactSection';
import { NextPageLink } from '@/components/sections/shared/NextPageLink';

export default function ContactPage() {
  const meta = routeMeta.contact;
  useDocumentMeta(meta);

  return (
    <>
      <PageHeader
        meta={meta}
        title={pageTitles.contact}
        aside={
          <div className="text-left lg:text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Fastest</p>
            <p className="mt-1 text-[13px] text-secondary">Email</p>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Based in</p>
            <p className="mt-1 text-[13px] text-secondary">Noida, India · IST</p>
          </div>
        }
      />

      <ContactSection />

      <NextPageLink
        index="00"
        label="Back to"
        title="Software engineer, React.js."
        to="/"
        meta="Home"
      />
    </>
  );
}
