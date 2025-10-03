"use client";

import { useState } from "react";
import { projects, Project } from "@/lib/data.tsx";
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
import { ArrowRight, BrainCircuit, Target, TrendingUp } from "lucide-react";

function PortfolioCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <button
      onClick={() => onOpen(project)}
      className="group relative block w-full overflow-hidden rounded-xl transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <Image
        src={project.image.imageUrl}
        alt={project.title}
        width={600}
        height={400}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        data-ai-hint={project.image.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6 text-left">
        <h3 className="font-headline text-2xl font-bold text-white">{project.title}</h3>
        <p className="text-sm text-white/80 mt-1">{project.client}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <Badge key={service.id} variant="secondary" className="backdrop-blur-sm bg-white/20 text-white border-0">
              {service.name}
            </Badge>
          ))}
        </div>
      </div>
    </button>
  );
}

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-16 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
                Nosso trampo na prática.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Menos conversa, mais resultado. Aqui estão algumas histórias que ajudamos a construir.
            </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <PortfolioCard key={project.id} project={project} onOpen={setSelectedProject} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/services">Ver todos os serviços e jornadas <ArrowRight className="ml-2 h-4 w-4" /></Link>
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
                            <h4 className="font-headline text-xl font-semibold">O Resultado</h4>
                            <p className="text-muted-foreground mt-1">{selectedProject.result}</p>
                        </div>
                    </div>
                  </div>
                  <div className="md:w-1/3 bg-secondary p-6 rounded-lg space-y-4">
                      <h4 className="font-headline text-lg font-semibold">Serviços Utilizados</h4>
                       <div className="flex flex-col gap-2">
                          {selectedProject.services.map((service) => (
                              <Badge key={service.id} variant="outline" className="text-sm py-1 justify-center bg-background">
                              {service.name}
                              </Badge>
                          ))}
                      </div>
                      <div className="border-t border-border pt-4">
                        <h4 className="font-headline text-lg font-semibold mb-2">Nosso Aprendizado</h4>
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
