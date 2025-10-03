"use client";

import { useState, useRef, MouseEvent, useEffect } from "react";
import { projects, Project } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Target, TrendingUp, Search } from "lucide-react";
import { cn } from "@/lib/utils";

function PortfolioCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    const rotateY = (x / width) * 15;
    const rotateX = (-y / height) * 15;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
  };

  const rotation = useRef(`rotate(${Math.random() * 4 - 2}deg)`);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("group relative w-full overflow-hidden rounded-lg transition-transform duration-300 ease-out animate-breathing", project.size)}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform', transform: rotation.current }}
    >
      <button
        onClick={() => onOpen(project)}
        className="block w-full h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-lg"
      >
        <Image
          src={project.image.imageUrl}
          alt={project.title}
          width={600}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint={project.image.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-left" style={{ transform: 'translateZ(50px)' }}>
          <h3 className="font-headline text-2xl font-bold text-white transition-colors duration-300 group-hover:text-accent">{project.title}</h3>
          <p className="text-sm text-white/90 mt-1">{project.client}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.services.map((service) => (
              <Badge key={service.id} variant="secondary" className="backdrop-blur-sm bg-white/20 text-white border-0">
                {service.name}
              </Badge>
            ))}
          </div>
        </div>
      </button>
    </div>
  );
}

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-background relative overflow-hidden" ref={spotlightRef}>
       <div 
        className="pointer-events-none fixed inset-0 z-30 transition duration-300" 
        style={{
            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 53, 87, 0.05), transparent 80%)`
        }}
      ></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              Cases de Sucesso
            </h2>
            <p className="mx-auto mt-4 text-muted-foreground md:text-lg">
                Explore como nossas estratégias personalizadas geraram resultados excepcionais para clientes em diversos setores.
            </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div key={project.id} className={cn("animate-fade-in-up opacity-0 flex items-center justify-center", project.size === 'w-full' ? 'lg:col-span-3' : project.size === 'w-2/3' ? 'lg:col-span-2' : 'lg:col-span-1')} style={{animationDelay: `${i * 0.2}s`}}>
              <PortfolioCard project={project} onOpen={setSelectedProject} />
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="outline" className="transition-transform duration-300 hover:scale-105">
            <Link href="/services">Conheça todos os nossos serviços <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
          {selectedProject && (
            <>
                <div className="relative mb-4 h-80 w-full">
                    <Image
                        src={selectedProject.image.imageUrl}
                        alt={selectedProject.title}
                        fill
                        className="object-cover"
                        data-ai-hint={selectedProject.image.imageHint}
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                     <div className="absolute bottom-6 left-6">
                        <DialogTitle className="font-headline text-4xl text-white">{selectedProject.title}</DialogTitle>
                        <p className="text-lg text-white/90">{selectedProject.client}</p>
                     </div>
                </div>
             
              <div className="grid gap-8 p-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1 space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-secondary p-3 rounded-full mt-1"><Target className="h-6 w-6 text-primary" /></div>
                        <div>
                            <h4 className="font-headline text-xl font-semibold">O Desafio</h4>
                            <p className="text-muted-foreground mt-1">{selectedProject.challenge}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="bg-secondary p-3 rounded-full mt-1"><BrainCircuit className="h-6 w-6 text-primary" /></div>
                        <div>
                            <h4 className="font-headline text-xl font-semibold">A Solução</h4>
                            <p className="text-muted-foreground mt-1">{selectedProject.solution}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="bg-secondary p-3 rounded-full mt-1"><TrendingUp className="h-6 w-6 text-primary" /></div>
                        <div>
                            <h4 className="font-headline text-xl font-semibold">Resultados</h4>
                            <p className="text-muted-foreground mt-1">{selectedProject.result}</p>
                        </div>
                    </div>
                  </div>
                  <div className="md:w-1/3 bg-secondary p-6 rounded-lg space-y-4">
                      <h4 className="font-headline text-lg font-semibold">Serviços Aplicados</h4>
                       <div className="flex flex-col gap-2">
                          {selectedProject.services.map((service) => (
                              <Badge key={service.id} variant="outline" className="text-sm py-1 justify-center bg-background">
                              {service.name}
                              </Badge>
                          ))}
                      </div>
                      <div className="border-t border-border pt-4">
                        <h4 className="font-headline text-lg font-semibold mb-2">Principal Insight</h4>
                        <p className="text-sm text-muted-foreground italic">&quot;{selectedProject.reasoning}&quot;</p>
                      </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
