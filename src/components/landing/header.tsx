
'use client';

import { Button } from '@/components/ui/button';
import { CheckCircle2, Download, Github, Linkedin, Mail, Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useEffect, useState } from 'react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { toast } = useToast();

  const handleResumeDownload = () => {
    toast({
      title: 'Resume download started',
      description: (
        <span className="flex items-start gap-2 mt-1">
          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <span>Sajan_Saji_Resume.pdf is downloading. Thanks for checking out my profile!</span>
        </span>
      ),
      duration: 4000,
      className: 'border-primary/30',
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full pointer-events-none transition-[padding] duration-300 ease-out',
        isScrolled ? 'px-4' : 'px-0'
      )}
    >
      <div
        className={cn(
          'pointer-events-auto mx-auto flex h-16 items-center border transition-all duration-300 ease-out backdrop-blur',
          isScrolled
            ? 'max-w-6xl translate-y-3 rounded-2xl border-border/60 bg-background/85 px-5 shadow-lg shadow-black/10 backdrop-blur-md supports-[backdrop-filter]:bg-background/75 dark:shadow-black/40'
            : 'max-w-full translate-y-0 rounded-none border-x-transparent border-t-transparent border-b-border/40 bg-background/95 px-4 shadow-none supports-[backdrop-filter]:bg-background/60'
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          <a href="/" className="font-headline text-2xl font-bold text-primary">
            Sajan Saji
          </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com/sajansaji" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://linkedin.com/in/sajansaji" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="mailto:sajansaji2002@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </Button>
          <ThemeToggle />
          <Button asChild>
            <a
              href="/Sajan_Saji_Resume.pdf"
              download="Sajan_Saji_Resume.pdf"
              onClick={handleResumeDownload}
            >
              <Download className="mr-2" />
              Resume
            </a>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2 md:hidden">
           <ThemeToggle />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="font-headline text-2xl font-bold text-primary">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-4">
                <Button asChild variant="secondary" size="lg">
                  <a
                    href="/Sajan_Saji_Resume.pdf"
                    download="Sajan_Saji_Resume.pdf"
                    onClick={() => {
                      setIsSheetOpen(false);
                      handleResumeDownload();
                    }}
                  >
                    <Download className="mr-2" />
                    Download Resume
                  </a>
                </Button>

                <Separator className="my-4" />
                
                <div className="flex justify-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <a href="https://github.com/sajansaji" target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => setIsSheetOpen(false)}>
                        <Github />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <a href="https://linkedin.com/in/sajansaji" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={() => setIsSheetOpen(false)}>
                        <Linkedin />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <a href="mailto:sajansaji2002@gmail.com" aria-label="Email" onClick={() => setIsSheetOpen(false)}>
                        <Mail />
                        </a>
                    </Button>
                </div>

              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      </div>
    </header>
  );
}

    
