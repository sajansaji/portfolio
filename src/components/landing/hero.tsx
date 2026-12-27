import Quote from '@/components/landing/quote';

export default function Hero() {
  return (
    <section id="hero" className="container mx-auto flex h-[calc(100vh-4rem)] min-h-[500px] flex-col items-center justify-center px-4 text-center">
      <div className="flex flex-col items-center">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-primary">
          Embedded Software Engineer
        </h1>
        <p className="font-headline mt-4 max-w-3xl text-lg md:text-xl text-foreground/80">
          I design and develop software for embedded systems and devices
        </p>
        <Quote />
      </div>
    </section>
  );
}
