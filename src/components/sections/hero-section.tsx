import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-start overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
      {heroImage && (
         <Image
            src={heroImage.imageUrl}
            alt="Escritório moderno e sofisticado"
            fill
            className="object-cover animate-fade-in"
            priority
            data-ai-hint={heroImage.imageHint}
          />
      )}
      <div className="relative z-20 container mx-auto px-4 md:px-6">
        <div className="max-w-2xl text-left text-foreground">
            <h1 className="font-headline text-5xl font-bold md:text-7xl lg:text-8xl leading-tight animate-fade-in-up [animation-delay:0.2s] opacity-0">
            Estratégias que Elevam Marcas.
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground animate-fade-in-up [animation-delay:0.4s] opacity-0">
            Combinamos inteligência de dados e criatividade para construir marcas que não apenas competem, mas lideram o mercado.
            </p>
            <div className="animate-fade-in-up [animation-delay:0.6s] opacity-0">
                <Button asChild size="lg" className="mt-8 transition-transform duration-300 hover:scale-105">
                    <Link href="#portfolio">Explore nossos cases de sucesso <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" /></Link>
                </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
