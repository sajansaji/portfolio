import ProjectCard, { type ProjectCardData } from '@/components/landing/project-card';
import ScrollReveal from '@/components/motion/scroll-reveal';
import SplitTextReveal from '@/components/motion/split-text-reveal';
import ScrambleText from '@/components/motion/scramble-text';

const projectsData: ProjectCardData[] = [
  {
    id: 'project-5',
    title: 'Advanced Driver Assistance System (ADAS)',
    description:
      'Developed a real-time ADAS object detection system on an embedded platform that processes video frames to detect obstacles, pedestrians, and vehicles. Generates driver warnings and logs event-based video data, currently operating as a Level 0 warning-only system.',
    tags: ['OpenCV', 'Python', 'GStreamer', 'Embedded Linux', 'SOME/IP (vsomeip)', 'AI', 'Object Detection'],
    imageId: 'project-5',
  },
  {
    id: 'project-aebs',
    title: 'On-Site AEBS Verification & Validation (V&V)',
    description:
      'Executed client-site verification and validation (V&V) for Advanced Emergency Braking Systems (AEBS) per AIS-162 standards, including camera and radar calibration and end-to-end functional testing.',
    tags: ['AEBS', 'AIS-162', 'V&V', 'Camera Calibration', 'Radar Calibration', 'ADAS'],
    imageId: 'project-aebs',
  },
  {
    id: 'project-1',
    title: 'Driver Monitoring System',
    description:
      'Developed a real-time Driver Monitoring System on an embedded Linux platform using image classification. Performs continuous AI inference to detect critical driver states, logs events via SOME/IP (vsomeip), and sends triggered video clips with detailed logs to a connected server on the same network.',
    tags: ['Python', 'C++', 'GStreamer', 'TI Edge AI SDK', 'Embedded Linux', 'Yocto', 'Image Classification', 'SOME/IP (vsomeip)'],
    imageId: 'project-1',
  },
  {
    id: 'project-2',
    title: 'SOME/IP (vsomeip) Inter-Processor Communication',
    description:
      'Implemented reliable inter-processor communication between embedded Linux and Android systems using SOME/IP (vsomeip) to transmit AI inference results in real time.',
    tags: ['C++', 'SOME/IP (vsomeip)', 'Linux IPC', 'Embedded Networking'],
    imageId: 'project-2',
  },
  {
    id: 'project-3',
    title: 'Custom Yocto Image & SDK Integration',
    description:
      'Created and maintained custom Yocto images for production deployment, integrating AI runtimes, systemd services, and network configurations while optimizing boot performance.',
    tags: ['Yocto', 'BitBake', 'systemd', 'Embedded Linux', 'Shell Scripting'],
    imageId: 'project-3',
  },
  {
    id: 'project-4',
    title: 'Edge AI Model Compilation & Optimization',
    description:
      'Compiled and optimized custom ONNX models for edge deployment using TI’s TIDL toolchain, achieving efficient inference on resource-constrained hardware.',
    tags: ['Edge AI Studio', 'ONNX', 'TIDL'],
    imageId: 'project-4',
  },
];

export default function Projects() {
  return (
    <section id="experience" className="container mx-auto py-16 md:py-24 px-4">
      <div className="text-center mb-12">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary/75">
          <ScrambleText text="02 // EXPERIENCE" />
        </p>
        <SplitTextReveal
          text="Professional Experience"
          className="font-headline text-4xl md:text-5xl font-bold text-primary"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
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
