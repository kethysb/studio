import { journeys } from "@/lib/data.tsx";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function JourneysSection() {
  return (
    <section className="py-12 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Jornadas Completas
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
            Soluções integradas que guiam seu negócio do ponto A ao B com uma estratégia coesa e resultados comprovados.
            </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {journeys.map((journey) => (
            <Card key={journey.id} className="overflow-hidden transition-all hover:shadow-xl">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{journey.title}</CardTitle>
                <CardDescription>{journey.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Etapas da Jornada:</h4>
                  <ul className="space-y-2">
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
                  <h4 className="font-semibold mb-3">Exemplo Real:</h4>
                   <div className="flex items-center gap-4 rounded-lg border p-4">
                     <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md">
                        <Image src={journey.project.image.imageUrl} alt={journey.project.title} fill className="object-cover" data-ai-hint={journey.project.image.imageHint} />
                     </div>
                     <div>
                        <p className="font-bold">{journey.project.title}</p>
                        <p className="text-sm text-muted-foreground">{journey.project.result}</p>
                        <div className="mt-2 flex flex-wrap gap-1">
                            {journey.project.services.map(s => <Badge key={s.id} variant="outline">{s.name}</Badge>)}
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
