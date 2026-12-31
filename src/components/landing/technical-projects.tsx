import ProjectCard, { type ProjectCardData } from '@/components/landing/project-card';
import ScrollReveal from '@/components/motion/scroll-reveal';
import SplitTextReveal from '@/components/motion/split-text-reveal';
import ScrambleText from '@/components/motion/scramble-text';

const technicalProjectsData: ProjectCardData[] = [
  {
    id: 'tech-1',
    title: 'Embedded OS Flashing CLI Tool',
    description:
      'Developed a Bash-based CLI utility to automate the flashing of custom Yocto Linux images (.wic, .wic.xz) onto embedded memory devices, reducing deployment time and minimizing manual flashing errors during hardware validation cycles.',
    tags: ['Bash', 'Yocto', 'Linux', 'Automation', 'Embedded'],
    imageId: 'project-6',
  },
  {
    id: 'tech-2',
    title: 'PyDelog – Python Logging Utility',
    description:
      'Published a lightweight Python logging package on PyPI to simplify structured logging workflows, featuring a modular design with configurable output formats and log levels.',
    tags: ['Python', 'PyPI', 'Logging', 'Open Source'],
    imageId: 'project-7',
    link: 'https://pypi.org/project/pydelog',
    linkText: 'View on PyPI',
  },
  {
    id: 'tech-3',
    title: 'AI Text Summarizer',
    description:
      'Built a BART-Large-CNN-based summarization tool with multilingual translation support, developed using Python, React (Vite), and Tailwind CSS.',
    tags: ['Python', 'React', 'Tailwind CSS', 'BART', 'NLP'],
    imageId: 'project-8',
    statusBadge: 'Production System • NDA',
  },
  {
    id: 'tech-4',
    title: 'Visitor Management System (OCR)',
    description:
      'Automated visitor entry using OCR text extraction, built with React and PyTesseract for computer vision processing.',
    tags: ['React', 'Python', 'OCR', 'PyTesseract', 'Computer Vision'],
    imageId: 'project-9',
    statusBadge: 'Production System • NDA',
  },
  {
    id: 'tech-5',
    title: 'Linux Wallpaper Automator',
    description:
      'Developed a custom shell script for automatic wallpaper updates on Ubuntu Linux, scheduled with cron jobs to run at regular intervals.',
    tags: ['Shell Scripting', 'Ubuntu', 'Linux', 'Cron', 'Automation'],
    imageId: 'project-10',
  },
];

export default function TechnicalProjects() {
  return (
    <section id="projects" className="container mx-auto py-16 md:py-24 px-4">
      <div className="text-center mb-12">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary/75">
          <ScrambleText text="03 // PROJECTS" />
        </p>
        <SplitTextReveal
          text="Technical Projects & Tools"
          className="font-headline text-4xl md:text-5xl font-bold text-primary"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {technicalProjectsData.map((project, index) => (
          <ScrollReveal
            key={project.id}
            variant="scale"
            delay={(index % 3) * 90}
            className="h-full"
          >
            <ProjectCard project={project} index={index} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
