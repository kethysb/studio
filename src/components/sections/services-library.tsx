import { services } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export function ServicesLibrary() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Nossas Especialidades
            </h2>
            <p className="mx-auto mt-4 text-muted-foreground md:text-lg">
            Cada serviço é uma peça fundamental na construção de uma presença de marca robusta e eficaz. Descubra como podemos ajudar.
            </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="group flex flex-col overflow-hidden border transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                 <div className="relative h-48 w-full overflow-hidden">
                     <Image 
                        src={service.image.imageUrl} 
                        alt={service.name} 
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={service.image.imageHint}
                    />
                 </div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{service.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow p-6 pt-0">
                <CardDescription className="flex-grow">{service.description}</CardDescription>
                <Button variant="link" className="p-0 h-auto mt-6 justify-start text-primary group-hover:underline">
                    Saiba mais <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1"/>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
