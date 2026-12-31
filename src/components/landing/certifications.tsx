import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import ScrollReveal from '@/components/motion/scroll-reveal';
import SpotlightSurface from '@/components/motion/spotlight-surface';
import SplitTextReveal from '@/components/motion/split-text-reveal';
import ScrambleText from '@/components/motion/scramble-text';

const certificationsData = [
  {
    id: 'anthropic-ccdv-f',
    title: 'Claude Certified Developer – Foundations',
    code: 'CCDV-F',
    issuer: 'Anthropic',
    description:
      'Designed for developers building, integrating, and shipping production applications and agents on Claude using the Claude API, Claude Code, custom tools, and MCP servers.',
    tags: ['Claude API', 'Claude Code', 'MCP', 'AI Agents', 'Tool Use'],
    badgeImage: '/images/ccdv-f-badge.png',
    badgeAlt: 'Claude Certified Developer – Foundations (CCDV-F) digital badge issued by Anthropic',
    credentialUrl:
      'https://www.credly.com/badges/19d8e1aa-5b60-4bcc-b333-055fdcac11a1/public_url',
  },
];

export default function Certifications() {
  const isSingle = certificationsData.length === 1;

  return (
    <section id="certifications" className="container mx-auto py-16 md:py-24 px-4">
      <div className="text-center mb-12">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary/75">
          <ScrambleText text="04 // CERTIFICATIONS" />
        </p>
        <SplitTextReveal
          text="Certifications"
          className="font-headline text-4xl md:text-5xl font-bold text-primary"
        />
      </div>

      <div
        className={
          isSingle
            ? 'max-w-3xl mx-auto'
            : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        }
      >
        {certificationsData.map((cert, index) => (
          <ScrollReveal key={cert.id} variant="scale" delay={index * 90}>
          <SpotlightSurface className="group rounded-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
          <Card
            className={`overflow-hidden border-primary/15 ${
              isSingle ? 'flex flex-col md:flex-row items-center' : 'flex flex-col'
            }`}
          >
            <div
              className={`relative flex items-center justify-center bg-accent/5 p-8 shrink-0 ${
                isSingle ? 'w-full md:w-64 md:self-stretch' : 'w-full h-52'
              }`}
            >
              <div className="relative h-40 w-40 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={cert.badgeImage}
                  alt={cert.badgeAlt}
                  fill
                  sizes="160px"
                  className="object-contain drop-shadow-md"
                />
              </div>
            </div>

            <div className="flex flex-col flex-grow p-6 md:p-8 text-center md:text-left">
              <CardHeader className="p-0 mb-3">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/70">
                    <BadgeCheck className="h-4 w-4 text-primary" />
                    Issued by {cert.issuer}
                  </span>
                  <Badge
                    variant="secondary"
                    className="font-mono text-xs tracking-wide"
                  >
                    {cert.code}
                  </Badge>
                </div>
                <CardTitle className="font-headline text-2xl leading-snug">
                  {cert.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 flex-grow mb-5">
                <CardDescription className="text-foreground/80 leading-relaxed">
                  {cert.description}
                </CardDescription>
              </CardContent>

              <CardFooter className="p-0 mt-auto flex flex-col items-center md:items-start gap-4">
                <div className="flex flex-wrap justify-center md:justify-start gap-2">
                  {cert.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="bg-primary/5 text-primary border-primary/20"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button variant="outline" size="sm" asChild className="group/btn mt-1">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    Verify on Credly
                  </a>
                </Button>
              </CardFooter>
            </div>
          </Card>
          </SpotlightSurface>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
