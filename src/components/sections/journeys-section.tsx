import { journeys } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function JourneysSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Soluções Estratégicas Integradas
            </h2>
            <p className="mx-auto mt-4 text-muted-foreground md:text-lg">
            Nossas jornadas são desenhadas para entregar resultados coesos, guiando seu negócio através de um plano estratégico que abrange múltiplos serviços para um impacto máximo.
            </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {journeys.map((journey) => (
            <Card key={journey.id} className="overflow-hidden bg-card">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{journey.title}</CardTitle>
                <CardDescription>{journey.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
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
                <div>
                  <h4 className="font-semibold mb-3">Case de Aplicação:</h4>
                   <div className="flex items-center gap-4 rounded-lg border bg-background p-4">
                     <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md">
                        <Image src={journey.project.image.imageUrl} alt={journey.project.title} fill className="object-cover" data-ai-hint={journey.project.image.imageHint} />
                     </div>
                     <div>
                        <p className="font-bold">{journey.project.title}</p>
                        <p className="text-sm text-muted-foreground">{journey.project.result}</p>
                        <div className="mt-2 flex flex-wrap gap-1">
                            {journey.project.services.map(s => <Badge key={s.id} variant="secondary">{s.name}</Badge>)}
                        </div>
                     </div>
                   </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
