import { ParticleField } from '@/components/layout/ParticleField';

/** Theme-aware atmospheric layer. Static, cheap and purely decorative. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="ambient-bg absolute inset-0" />
      <div className="grid-bg absolute inset-0 opacity-70" />
      <ParticleField />
      <div className="vignette absolute inset-0" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
