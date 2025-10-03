import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
      {heroImage && (
         <Image
            src={heroImage.imageUrl}
            alt="Nossa equipe em um momento de descontração e criatividade"
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
      )}
      <div className="relative z-20 flex h-full flex-col items-center justify-center text-center text-white px-4">
        <h1 className="font-headline text-5xl font-bold md:text-7xl lg:text-8xl leading-tight">
          Marketing com alma.
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl font-light">
          Criamos estratégias que conectam e histórias que vendem. Porque marketing bom é marketing feito por humanos, para humanos.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-base font-semibold">
          <Link href="#portfolio">Conheça nosso trabalho <ArrowRight className="ml-2" /></Link>
        </Button>
      </div>
    </section>
  );
}
