'use client';

import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import DistortWordmark from '@/components/motion/distort-wordmark';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-border/50 bg-accent/[0.04] pt-10 dark:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-border/40 pb-8 md:flex-row md:pb-10">
          <p className="text-sm text-foreground/60">
            &copy; {year} Sajan Saji. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://github.com/sajansaji"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://linkedin.com/in/sajansaji"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:sajansaji2002@gmail.com" aria-label="Email">
                <Mail />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Memora-style cropped rising wordmark with cursor-trail distortion */}
      <DistortWordmark text="Sajan Saji" />
    </footer>
  );
}
