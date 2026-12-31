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
import { ExternalLink, Lock } from 'lucide-react';
import { getImageById } from '@/lib/placeholder-images';
import { ParallaxImageFrame } from '@/components/motion/parallax-image-frame';
import SpotlightSurface from '@/components/motion/spotlight-surface';
import ScrambleText from '@/components/motion/scramble-text';

export type ProjectCardData = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageId: string;
  link?: string;
  linkText?: string;
  statusBadge?: string;
};

type ProjectCardProps = {
  project: ProjectCardData;
  index?: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const image = getImageById(project.imageId);
  const indexLabel =
    typeof index === 'number' ? String(index + 1).padStart(2, '0') : null;

  return (
    <SpotlightSurface className="group rounded-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <Card className="flex h-full flex-col overflow-hidden border-primary/10">
      <div className="relative h-52 w-full bg-accent/5 overflow-hidden">
        <ParallaxImageFrame className="h-full w-full" offset={16}>
          {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          )}
        </ParallaxImageFrame>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent dark:from-background/80" />
      </div>
      <div className="relative z-10 -mt-8 flex flex-grow flex-col rounded-t-3xl bg-card p-6">
        <CardHeader className="p-0 mb-4">
          {indexLabel && (
            <span className="mb-1.5 inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-primary/70">
              <ScrambleText text={`// ${indexLabel}`} />
            </span>
          )}
          <CardTitle className="font-headline text-2xl leading-snug">
            {project.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 flex-grow mb-4">
          <CardDescription className="text-foreground/80 leading-relaxed">
            {project.description}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-0 mt-auto flex flex-col items-start gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="bg-primary/5 text-primary border-primary/20"
              >
                {tag}
              </Badge>
            ))}
          </div>
          {project.statusBadge && (
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              {project.statusBadge}
            </span>
          )}
          {project.link && (
            <Button variant="outline" size="sm" asChild className="group/btn mt-1">
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                {project.linkText ?? 'Learn More'}
              </a>
            </Button>
          )}
        </CardFooter>
      </div>
    </Card>
    </SpotlightSurface>
  );
}
