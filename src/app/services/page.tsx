
"use client";

import { useRef } from "react";
import { journeys } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = current.offsetWidth;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="h-screen w-full flex flex-col justify-center bg-secondary overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              Soluções Estratégicas Integradas
              </h2>
              <p className="mx-auto mt-4 text-muted-foreground md:text-lg">
              Nossas jornadas são desenhadas para entregar resultados coesos. Navegue e descubra o plano estratégico ideal para o seu negócio.
              </p>
          </div>

          <div 
            ref={scrollContainerRef}
            className="flex items-stretch overflow-x-auto snap-x snap-mandatory py-4"
            style={{ scrollbarWidth: 'none', '-ms-overflow-style': 'none' }}
            >
              {journeys.map((journey) => (
                <div key={journey.id} className="flex-shrink-0 w-full snap-center px-4">
                  <Card className="h-full bg-card overflow-hidden transition-all duration-500 ease-out hover:shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                        <div className="p-8 flex flex-col justify-between">
                            <div>
                                <CardHeader className="p-0">
                                <CardTitle className="font-headline text-3xl">{journey.title}</CardTitle>
                                <CardDescription className="mt-2">{journey.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6 mt-8 p-0">
                                <div>
                                    <h4 className="font-semibold mb-3">Fases da Jornada:</h4>
                                    <ul className="space-y-3">
                                    {journey.steps.map((step) => (
                                        <li key={step.service.id} className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-primary mt-1 shrink-0" />
                                        <div>
                                            <p className="font-semibold">{step.service.name}</p>
                                            <p className="text-sm text-muted-foreground">{step.description}</p>
                                        </div>
                                        </li>
                                    ))}
                                    </ul>
                                </div>
                                </CardContent>
                            </div>
                        </div>
                        <div className="bg-background p-8 flex flex-col justify-center">
                             <h4 className="font-semibold mb-3 text-center">Case de Aplicação:</h4>
                            <div className="flex flex-col items-center text-center gap-4 rounded-lg p-4">
                                <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border-4 border-primary">
                                <Image src={journey.project.image.imageUrl} alt={journey.project.title} fill className="object-cover" data-ai-hint={journey.project.image.imageHint} />
                                </div>
                                <div>
                                <p className="font-bold text-lg">{journey.project.title}</p>
                                <p className="text-sm text-muted-foreground mt-2">{journey.project.result}</p>
                                <div className="mt-3 flex flex-wrap gap-1 justify-center">
                                    {journey.project.services.map(s => <Badge key={s.id} variant="secondary">{s.name}</Badge>)}
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                  </Card>
                </div>
              ))}
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-0 pointer-events-none">
                <Button onClick={() => scroll('left')} variant="ghost" size="icon" className="pointer-events-auto rounded-full bg-background/50 backdrop-blur-sm hover:bg-primary text-primary-foreground h-12 w-12 -ml-6">
                    <ArrowLeft className="h-6 w-6"/>
                </Button>
                <Button onClick={() => scroll('right')} variant="ghost" size="icon" className="pointer-events-auto rounded-full bg-background/50 backdrop-blur-sm hover:bg-primary text-primary-foreground h-12 w-12 -mr-6">
                    <ArrowRight className="h-6 w-6"/>
                </Button>
            </div>
      </div>
    </div>
  );
}
