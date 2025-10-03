import { services } from "@/lib/data.tsx";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "../ui/button";

export function ServicesLibrary() {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Nossos Serviços
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-xl">
            Ferramentas poderosas para impulsionar cada faceta do seu negócio. Explore nossos serviços individuais.
            </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="flex flex-col overflow-hidden transition-all hover:shadow-xl">
                 <div className="relative h-48 w-full">
                     <Image 
                        src={service.image.imageUrl} 
                        alt={service.name} 
                        fill
                        className="object-cover"
                        data-ai-hint={service.image.imageHint}
                    />
                 </div>
              <CardHeader>
                <CardTitle>{service.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <CardDescription className="flex-grow">{service.description}</CardDescription>
                <Button variant="link" className="p-0 h-auto mt-4 justify-start">
                    Quero só esse serviço
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
