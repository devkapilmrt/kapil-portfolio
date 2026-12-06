import { ParticleField } from '@/components/layout/ParticleField';

export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-background" />

      {/* Ambient color fields */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_18%_8%,rgba(139,92,246,0.16),transparent_60%),radial-gradient(ellipse_50%_45%_at_88%_18%,rgba(79,124,255,0.12),transparent_60%),radial-gradient(ellipse_60%_45%_at_50%_100%,rgba(168,85,247,0.08),transparent_65%)]" />

      <div className="aurora-blob left-[-12%] top-[-14%] h-[42vw] w-[42vw] max-h-[520px] max-w-[520px] animate-aurora bg-violet-600/20" />
      <div
        className="aurora-blob right-[-10%] top-[8%] h-[34vw] w-[34vw] max-h-[420px] max-w-[420px] animate-aurora bg-blue-600/15"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="aurora-blob bottom-[-18%] left-[28%] h-[40vw] w-[40vw] max-h-[480px] max-w-[480px] animate-aurora bg-fuchsia-600/10"
        style={{ animationDelay: '-12s' }}
      />

      {/* Animated grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      <ParticleField />

      {/* Vignette + texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#040407_100%)]" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
