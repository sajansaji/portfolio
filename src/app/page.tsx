import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import About from '@/components/landing/about';
import Projects from '@/components/landing/projects';
import TechnicalProjects from '@/components/landing/technical-projects';
import Certifications from '@/components/landing/certifications';
import Footer from '@/components/landing/footer';
import ScrollProgress from '@/components/motion/scroll-progress';
import CursorGlow from '@/components/motion/cursor-glow';
import TraceDivider from '@/components/motion/trace-divider';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-clip">
      <ScrollProgress />
      <CursorGlow />
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <TraceDivider />
        <Projects />
        <TraceDivider />
        <TechnicalProjects />
        <TraceDivider />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}
