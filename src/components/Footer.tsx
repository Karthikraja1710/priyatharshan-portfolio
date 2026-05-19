import { resumeData } from '@/src/data/resumeData';

export function Footer() {
  return (
    <footer className="py-12 border-t text-center">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {resumeData.name}. All rights reserved.
        </div>
        <div className="font-display font-bold tracking-tighter text-xl">
           ARP<span className="text-brand-primary">.</span>
        </div>
        <div className="flex gap-6 text-sm font-medium text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Hire Me</a>
        </div>
      </div>
    </footer>
  );
}
