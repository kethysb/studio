import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'portfolio-1');

  return (
    <section className="relative h-screen w-full">
      <div className="absolute inset-0 bg-black/60 z-10" />
      {heroImage && (
         <Image
            src={heroImage.imageUrl}
            alt="Fundo inspirador da agência"
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
      )}
      <div className="relative z-20 flex h-full flex-col items-center justify-center text-center text-primary-foreground px-4">
        <h1 className="font-headline text-5xl font-bold md:text-7xl lg:text-8xl">
          SynergyFlow
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl">
          Estratégias que Conectam. Resultados que Impressionam.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="#portfolio">Veja como transformamos negócios na prática</Link>
        </Button>
      </div>
    </section>
  );
}
