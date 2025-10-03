"use client";

import { useState } from "react";
import { projects, Project } from "@/lib/data.tsx";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function PortfolioCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <button
      onClick={() => onOpen(project)}
      className="group relative block w-full overflow-hidden rounded-lg transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
    >
      <Image
        src={project.image.imageUrl}
        alt={project.title}
        width={600}
        height={400}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        data-ai-hint={project.image.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6 text-left">
        <h3 className="font-headline text-2xl font-bold text-white">{project.title}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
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
    <section id="portfolio" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
                Nosso Trabalho
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
                Explore alguns dos desafios que transformamos em histórias de sucesso.
            </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <PortfolioCard key={project.id} project={project} onOpen={setSelectedProject} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/services">Ver todos os serviços e jornadas <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="relative mb-4 h-64 w-full rounded-lg overflow-hidden">
                    <Image
                        src={selectedProject.image.imageUrl}
                        alt={selectedProject.title}
                        fill
                        className="object-cover"
                        data-ai-hint={selectedProject.image.imageHint}
                    />
                </div>
                <DialogTitle className="font-headline text-3xl">{selectedProject.title}</DialogTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                    {selectedProject.services.map((service) => (
                        <Badge key={service.id} variant="outline">
                        {service.name}
                        </Badge>
                    ))}
                </div>
              </DialogHeader>
              <div className="grid gap-6 mt-4">
                <div>
                    <h4 className="font-headline text-lg font-semibold">O Desafio</h4>
                    <p className="text-muted-foreground">{selectedProject.challenge}</p>
                </div>
                <div>
                    <h4 className="font-headline text-lg font-semibold">A Solução</h4>
                    <p className="text-muted-foreground">{selectedProject.solution}</p>
                </div>
                <div>
                    <h4 className="font-headline text-lg font-semibold">O Resultado</h4>
                    <p className="text-muted-foreground">{selectedProject.result}</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                    <h4 className="font-headline text-lg font-semibold">Nossa Estratégia</h4>
                    <p className="text-muted-foreground">{selectedProject.reasoning}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
