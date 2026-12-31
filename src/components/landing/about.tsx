import ScrollWordHighlight from '@/components/motion/scroll-word-highlight';
import SplitTextReveal from '@/components/motion/split-text-reveal';
import ScrambleText from '@/components/motion/scramble-text';
// import { Badge } from '@/components/ui/badge';

// const multiSocPlatforms = ['Texas Instruments (TI)', 'Renesas', 'NXP'];
// const foundationalTopics = ['AAOS', 'AOSP', 'Camera Tuning & Calibration'];

export default function About() {
  return (
    <section id="about" className="container mx-auto py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 text-center">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary/75">
            <ScrambleText text="01 // ABOUT" />
          </p>
          <SplitTextReveal
            text="About Me"
            className="font-headline text-4xl md:text-5xl font-bold text-primary"
          />
        </div>
        <div className="space-y-5 text-lg md:text-xl leading-relaxed text-foreground/90 text-center">
          <ScrollWordHighlight text="I’m an embedded software engineer focused on embedded systems, computer vision, and edge AI. I build efficient, production-ready solutions on embedded Linux platforms, working across the full stack—from low-level system integration to real-time AI pipelines." />
          <ScrollWordHighlight text="I have hands-on experience with multi-SoC boards across Texas Instruments (TI), Renesas, and NXP platforms. I enjoy designing modular, maintainable architectures, optimizing performance on edge devices, and solving problems at the hardware–software boundary." />
        </div>

        {/*
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-border/60">
          <div className="flex flex-col items-center md:items-start gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
              Multi-SoC Platforms (Hands-On)
            </h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {multiSocPlatforms.map((platform) => (
                <Badge
                  key={platform}
                  variant="outline"
                  className="bg-primary/5 text-primary border-primary/20 text-sm px-3 py-1"
                >
                  {platform}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/60">
              Foundational Knowledge
            </h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {foundationalTopics.map((topic) => (
                <Badge
                  key={topic}
                  variant="outline"
                  className="bg-primary/5 text-primary border-primary/20 text-sm px-3 py-1"
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        */}
      </div>
    </section>
  );
}
